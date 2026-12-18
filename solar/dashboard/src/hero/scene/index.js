// Cena 3D do herói "Casa Viva": cria o renderer, o céu, a luz, a câmera, o pós-processamento e o laço, e monta
// os módulos de conteúdo (casa, base, painéis, jardim, nuvens, chuva, energia...).
//
// A cena só enxerga o HeroState (mais o tempo do laço): nada de Date.now / Math.random aqui dentro.
// Os módulos de conteúdo são importados de forma preguiçosa e defensiva: se um arquivo estiver quebrado ou um
// builder lançar, o erro vai para o console e a cena segue sem ele. Sem a casa de verdade (ou com `proxy: true`)
// entra uma casa substituta de caixas com o mesmo volume, para o resto continuar funcionando.
import * as THREE from "three";
import {
  LED_HDR,
  LED_WARM,
  clamp01,
  createSharedUniforms,
  easeInOutCubic,
  hashSeed,
  lerp,
  makePalette,
  mulberry32,
  resolveTier,
  wrapDeg,
} from "./materials.js";
import { createCameraRig } from "./camera.js";
import { createEnv, createLighting, updateEnv } from "./lighting.js";
import { createLoop } from "./loop.js";
import { createPost } from "./post.js";
import { createSky } from "./sky.js";
import { buildTerrain } from "./terrain.js";

const DEG = Math.PI / 180;
const STATE_TWEEN_S = 1.2;

// Módulos de conteúdo, na ordem em que entram (depois de casa, base e painéis).
const CONTENT = [
  { name: "garden", fn: "buildGarden", load: () => import("./garden.js") },
  { name: "horizon", fn: "buildHorizon", load: () => import("./horizon.js") },
  { name: "clouds", fn: "buildClouds", load: () => import("./clouds.js") },
  { name: "rain", fn: "buildRain", load: () => import("./rain.js") },
  { name: "glow", fn: "buildGlow", load: () => import("./glow.js") },
  { name: "flow", fn: "buildFlow", load: () => import("./flow.js") },
  { name: "inverter", fn: "buildInverter", load: () => import("./inverter.js") },
  { name: "vehicles", fn: "buildVehicles", load: () => import("./vehicles.js") },
  { name: "coins", fn: "buildCoins", load: () => import("./coins.js") },
  { name: "monthwalk", fn: "buildMonthWalk", load: () => import("./monthwalk.js") },
];

/** Casa mínima usada quando houseConfig.js não carrega ou devolve algo sem os campos do V2. */
const FALLBACK_HOUSE = {
  orientationDeg: 90,
  lot: { width: 10, depth: 20 },
  tall: { width: 4.3, height: 5.6, depth: 6, slabOverhang: 0.9 },
  low: { width: 5.2, height: 3.7, depth: 12 },
  carport: { width: 4.4, height: 2.7, depth: 5 },
  window: { cols: 2, rows: 4, width: 1.8, height: 3.6 },
  panels: { rows: 2, cols: 3, panel: [1.13, 2.28], portrait: true, tiltDeg: 6 },
  camera: { azimuthDeg: -34, elevationDeg: 25, fov: 22 },
  colors: {},
  palette: {},
};

/** Estado neutro até o shell mandar o primeiro (dia claro, sem dados). */
function defaultState() {
  return {
    nowMs: 0,
    live: true,
    date: "",
    minute: 720,
    sun: { az: 60, el: 50 },
    moon: { phase: 0.25 },
    daylight: { sunriseMin: 300, sunsetMin: 1070 },
    status: "no_data",
    demo: false,
    share: 0,
    pacW: 0,
    capacityW: 3000,
    reaisToday: 0,
    reaisTypical: null,
    reaisPace: null,
    month: [],
    sky: { known: false, cover: 0.15, rain: 0, storm: false, fog: 0, sunLevel: 3 },
    sampleAgeMin: null,
    intro: 0,
  };
}

const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const numOr = (v, d) => (isNum(v) ? v : d);

function lerpNullable(a, b, k) {
  if (b == null) return null;
  if (a == null) return b;
  return a + (b - a) * k;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {object} [opts]
 * @param {object} [opts.house]   SETTINGS.house (mesclado sobre DEFAULT_HOUSE por normalizeHouse)
 * @param {'low'|'mid'|'high'} [opts.tier]
 * @param {'light'|'dark'} [opts.theme]
 * @param {'full'|'reduced'|'frozen'} [opts.motion]
 * @param {number} [opts.seed]
 * @param {number} [opts.dpr]
 * Extras fora do contrato (todos opcionais): tierCfg (ex.: TIERS[tier] de quality.js), time (uTime inicial, para
 * hero_freeze + hero_t), proxy (força a casa substituta), fit ({ padX, padY, top, bottom, portraitTop, portraitBottom, portraitRock } em fração do quadro),
 * onGovernor ({ step, tier, dpr, bloom }) chamado quando o governador reduz a qualidade.
 */
export function createHeroScene(canvas, opts = {}) {
  const tier = opts.tier === "low" || opts.tier === "high" ? opts.tier : "mid";
  let tierCfg = resolveTier(tier, opts.tierCfg);
  let runtimeTier = tier;
  let motion = opts.motion === "reduced" || opts.motion === "frozen" ? opts.motion : "full";
  let theme = opts.theme === "dark" ? "dark" : "light";
  const seed = (isNum(opts.seed) ? opts.seed : 20261217) >>> 0;

  // --- renderer --------------------------------------------------------------------------------
  // Em mid/high o antialias é o MSAA do alvo HDR; no low o canvas desenha direto (sem MSAA, DPR <= 1.25).
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !tierCfg.hdr && !!tierCfg.antialias,
    alpha: false,
    depth: true,
    stencil: false,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.info.autoReset = false;
  renderer.setClearColor(0x0a1020, 1);

  const scene = new THREE.Scene();
  scene.name = "hero";
  scene.fog = new THREE.FogExp2(0xc8d4e0, 0);
  const contentRoot = new THREE.Group();
  contentRoot.name = "content";
  scene.add(contentRoot);

  let palette = makePalette(null);
  const uniforms = createSharedUniforms(palette);
  const env = createEnv();
  const sky = createSky({ renderer, scene, tierCfg, uniforms });
  const lighting = createLighting({ scene, renderer, tierCfg });
  const post = createPost(renderer, { tierCfg });
  let rig = createCameraRig({ house: FALLBACK_HOUSE });
  const fitOpts = opts.fit || {};

  // --- tamanho ---------------------------------------------------------------------------------
  let cssW = Math.max(1, canvas.clientWidth || canvas.width || 300);
  let cssH = Math.max(1, canvas.clientHeight || canvas.height || 300);
  let wantedDpr = numOr(opts.dpr, typeof devicePixelRatio === "number" ? devicePixelRatio : 1);
  let dprScale = 1; // o governador reduz
  let pixelRatio = 1;

  function applySize() {
    const cap = numOr(tierCfg.maxDpr, 2);
    pixelRatio = Math.max(0.5, Math.min(wantedDpr, cap) * dprScale);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(cssW, cssH, false);
    post.setSize(Math.floor(cssW * pixelRatio), Math.floor(cssH * pixelRatio));
    rig.resize(cssW, cssH);
    for (let i = 0; i < modules.length; i++) {
      const m = modules[i];
      if (m.failed || !m.api.resize) continue;
      try {
        m.api.resize(cssW, cssH, pixelRatio);
      } catch (err) {
        failModule(m, "resize", err);
      }
    }
  }

  // --- estado (alvo, origem do tween e visão interpolada) -----------------------------------------
  let target = defaultState();
  const view = defaultState();
  const from = { share: 0, pacW: 0, reaisToday: 0, reaisTypical: null, reaisPace: null, az: 60, el: 50, phase: 0.25, cover: 0.15, rain: 0, fog: 0, minute: 720 };
  let stateTween = 1;
  let hasState = false;
  let forceImmediate = true; // primeiro quadro e mudanças bruscas: ambiente e molhado sem suavização

  function copyDiscrete() {
    view.nowMs = target.nowMs;
    view.live = target.live !== false;
    view.date = target.date;
    view.daylight = target.daylight || view.daylight;
    view.status = target.status || "no_data";
    view.demo = !!target.demo;
    view.capacityW = target.capacityW;
    view.month = target.month || view.month;
    view.sampleAgeMin = target.sampleAgeMin;
    view.intro = target.intro;
    const ts = target.sky || {};
    view.sky.known = ts.known !== false;
    view.sky.storm = !!ts.storm;
    view.sky.sunLevel = ts.sunLevel;
  }

  function applyTween(k) {
    const ts = target.sky || {};
    const tsun = target.sun || view.sun;
    view.share = lerp(from.share, clamp01(numOr(target.share, 0)), k);
    view.pacW = lerp(from.pacW, numOr(target.pacW, 0), k);
    view.reaisToday = lerp(from.reaisToday, numOr(target.reaisToday, 0), k);
    view.reaisTypical = lerpNullable(from.reaisTypical, isNum(target.reaisTypical) ? target.reaisTypical : null, k);
    view.reaisPace = lerpNullable(from.reaisPace, isNum(target.reaisPace) ? target.reaisPace : null, k);
    view.sun.az = from.az + wrapDeg(numOr(tsun.az, from.az) - from.az) * k;
    view.sun.el = lerp(from.el, numOr(tsun.el, from.el), k);
    const ph = numOr(target.moon && target.moon.phase, from.phase);
    let dph = ph - from.phase;
    if (dph > 0.5) dph -= 1;
    else if (dph < -0.5) dph += 1;
    view.moon.phase = (((from.phase + dph * k) % 1) + 1) % 1;
    view.sky.cover = lerp(from.cover, clamp01(numOr(ts.cover, 0)), k);
    view.sky.rain = lerp(from.rain, clamp01(numOr(ts.rain, 0)), k);
    view.sky.fog = lerp(from.fog, clamp01(numOr(ts.fog, 0)), k);
    view.minute = lerp(from.minute, numOr(target.minute, from.minute), k);
  }

  function setState(state, o) {
    if (!state || typeof state !== "object") return;
    const immediate = !!(o && o.immediate) || motion !== "full" || !hasState || state.live === false;
    target = state;
    from.share = view.share;
    from.pacW = view.pacW;
    from.reaisToday = view.reaisToday;
    from.reaisTypical = view.reaisTypical;
    from.reaisPace = view.reaisPace;
    from.az = view.sun.az;
    from.el = view.sun.el;
    from.phase = view.moon.phase;
    from.cover = view.sky.cover;
    from.rain = view.sky.rain;
    from.fog = view.sky.fog;
    from.minute = view.minute;
    copyDiscrete();
    if (immediate) {
      stateTween = 1;
      applyTween(1);
      if (!hasState || (o && o.immediate) || motion !== "full") forceImmediate = true;
    } else {
      stateTween = 0;
      loop.boost(STATE_TWEEN_S + 0.4);
    }
    hasState = true;
    loop.invalidate();
  }

  // --- conteúdo --------------------------------------------------------------------------------
  const modules = []; // { name, api, failed }
  let ctx = null;
  let house = FALLBACK_HOUSE;
  let buildToken = 0;
  let contentReady = false;
  let disposed = false;
  let usingProxy = false;
  const lot = makeLot(FALLBACK_HOUSE);
  const fitBox = { minX: -7, maxX: 8, minY: -3, maxY: 6, minZ: -11.5, maxZ: 14.5 };
  const fitSphere = new THREE.Sphere(new THREE.Vector3(0, 1.5, 0), 17);

  function failModule(m, phase, err) {
    m.failed = true;
    console.error(`[hero] módulo "${m.name}" falhou em ${phase}; a cena segue sem ele.`, err);
  }

  function addModule(name, build) {
    try {
      const api = build();
      if (!api || !api.object || !api.object.isObject3D) throw new Error("o builder não devolveu { object }");
      if (typeof api.update !== "function") api.update = () => {};
      contentRoot.add(api.object);
      const m = { name, api, failed: false };
      modules.push(m);
      return m;
    } catch (err) {
      console.error(`[hero] módulo "${name}" falhou ao construir; a cena segue sem ele.`, err);
      return null;
    }
  }

  function disposeModules() {
    for (const m of modules) {
      try {
        contentRoot.remove(m.api.object);
        if (m.api.dispose) m.api.dispose();
      } catch (err) {
        console.error(`[hero] módulo "${m.name}" falhou ao descartar.`, err);
      }
    }
    modules.length = 0;
  }

  const loadedModules = new Map();
  function loadModule(key, loader) {
    if (!loadedModules.has(key)) {
      loadedModules.set(
        key,
        loader().catch((err) => {
          console.error(`[hero] não foi possível carregar "${key}"; a cena segue sem ele.`, err);
          return null;
        })
      );
    }
    return loadedModules.get(key);
  }

  async function buildContent(houseCfg) {
    const token = ++buildToken;
    const wantProxy = !!opts.proxy;
    const loads = [
      loadModule("houseConfig", () => import("../houseConfig.js")),
      wantProxy ? Promise.resolve(null) : loadModule("house", () => import("./house.js")),
      wantProxy ? Promise.resolve(null) : loadModule("panels", () => import("./panels.js")),
    ];
    for (const c of CONTENT) loads.push(loadModule(c.name, c.load));
    const mods = await Promise.all(loads);
    if (disposed || token !== buildToken) return;

    contentReady = false;
    disposeModules();

    // configuração da casa
    const cfgMod = mods[0];
    let normalized = null;
    if (cfgMod && typeof cfgMod.normalizeHouse === "function") {
      try {
        normalized = cfgMod.normalizeHouse(houseCfg);
      } catch (err) {
        console.error("[hero] normalizeHouse lançou; usando a casa padrão.", err);
      }
    }
    house = normalized && typeof normalized === "object" ? normalized : { ...FALLBACK_HOUSE, ...(houseCfg || {}) };
    if (!house.lot || !isNum(house.lot.width) || !isNum(house.lot.depth)) house.lot = { ...FALLBACK_HOUSE.lot };
    palette = makePalette(house.palette);
    uniforms.uClayColor.value.set(palette.clay);

    // referencial do lote (provisório: a casa pode corrigir via âncoras)
    setLot(lot, numOr(house.orientationDeg, 90), null);
    const anchors = {};
    ctx = {
      tier,
      tierCfg,
      house,
      rng: mulberry32(hashSeed(seed, "scene")),
      palette,
      anchors,
      uniforms,
      theme,
      motion,
      seed,
      env,
      lot,
      renderer,
      scene,
      camera: rig.camera,
      maxAnisotropy: renderer.capabilities.getMaxAnisotropy(),
      houseBounds: null,
      makeRng: (salt) => mulberry32(hashSeed(seed, salt)),
      requestRender: () => loop.invalidate(),
      requestShadowUpdate: () => {
        lighting.requestShadowUpdate();
        loop.invalidate();
      },
      skyPoint: (azDeg, elDeg, dist, out) => sky.point(azDeg, elDeg, dist, rig.camera, out),
    };

    // 1) casa (preenche ctx.anchors)
    let houseModule = null;
    usingProxy = wantProxy;
    const houseMod = mods[1];
    if (!wantProxy && houseMod && typeof houseMod.buildHouse === "function") {
      houseModule = addModule("house", () => houseMod.buildHouse(ctx));
    }
    if (!houseModule) {
      if (!wantProxy) console.warn("[hero] casa indisponível: usando a casa substituta (proxy).");
      usingProxy = true;
      for (const k of Object.keys(anchors)) delete anchors[k];
      // a casa substituta tem as medidas do V2, mesmo que a configuração carregada seja de outro formato
      if (!house.tall || !house.low) house = { ...FALLBACK_HOUSE, ...house, lot: { ...FALLBACK_HOUSE.lot }, camera: house.camera || FALLBACK_HOUSE.camera };
      ctx.house = house;
      houseModule = addModule("house", () => buildProxyHouse(ctx));
    }

    // referencial definitivo + âncoras que faltarem
    setLot(lot, numOr(house.orientationDeg, 90), anchors);
    completeAnchors(anchors, lot, house);
    if (houseModule) ctx.houseBounds = lotBounds(houseModule.api.object, lot);

    // 2) base
    const terrain = addModule("terrain", () => buildTerrain(ctx));

    // 3) painéis, se a casa não os construiu
    const panelsMod = mods[2];
    if (!usingProxy && houseModule && panelsMod && typeof panelsMod.buildPanels === "function") {
      const built =
        houseModule.api.panels === true ||
        anchors.panelsBuilt === true ||
        !!houseModule.api.object.getObjectByName("panels");
      if (!built) addModule("panels", () => panelsMod.buildPanels(ctx));
    }

    // 4) demais módulos
    CONTENT.forEach((c, i) => {
      const mod = mods[3 + i];
      if (mod && typeof mod[c.fn] === "function") addModule(c.name, () => mod[c.fn](ctx));
    });

    // enquadramento e sombra
    const fp = terrain && terrain.api.footprint;
    const hb = ctx.houseBounds;
    const lw = house.lot.width;
    const ld = house.lot.depth;
    // a base tem quinas arredondadas: a caixa que a contém na diagonal é um pouco menor que o retângulo
    const inset = fp ? fp.cornerInset || 0 : 0;
    fitBox.minX = Math.min(-lw / 2, fp ? fp.minX + inset : -lw / 2);
    fitBox.maxX = Math.max(lw / 2, fp ? fp.maxX - inset : lw / 2);
    fitBox.minZ = Math.min(-ld / 2, fp ? fp.minZ + inset : -ld / 2);
    fitBox.maxZ = Math.max(ld / 2, fp ? fp.maxZ - inset : ld / 2);
    fitBox.minY = fp ? fp.bottomY * 0.72 : -2.5;
    fitBox.maxY = Math.min(9, Math.max(3, hb ? hb.maxY : 5.6)) + 0.3;
    rig = createCameraRig({ house });
    ctx.camera = rig.camera;
    rig.setFrame(lot.centre, lot.frontDir, lot.rightDir);
    rig.setPadding(numOr(fitOpts.padX, 0.04), numOr(fitOpts.padY, 0.05));
    rig.setBias(fitOpts);
    rig.setFitBox(fitBox);
    rig.resize(cssW, cssH);
    if (pendingCamera) rig.setPose(resolveCam(pendingCamera), 0);

    // esfera que envolve tudo que faz ou recebe sombra
    const sx = (fitBox.minX + fitBox.maxX) / 2;
    const sz = (fitBox.minZ + fitBox.maxZ) / 2;
    lot.toWorld(sx, (fitBox.maxY - 0.6) / 2, sz, fitSphere.center);
    fitSphere.radius = 0.5 * Math.hypot(fitBox.maxX - fitBox.minX, fitBox.maxZ - fitBox.minZ, fitBox.maxY + 0.6) + 0.5;
    lighting.fit(fitSphere.center, fitSphere.radius, lot.frontDir, lot.rightDir);

    for (const m of modules) {
      if (!m.api.setTheme) continue;
      try {
        m.api.setTheme(theme);
      } catch (err) {
        failModule(m, "setTheme", err);
      }
    }
    applySize();
    contentReady = true;
    forceImmediate = true;
    sky.invalidate();
  }

  // --- quadro ----------------------------------------------------------------------------------
  let lastCalls = 0;
  let lastTriangles = 0;
  const onSceneRendered = () => {
    lastCalls = renderer.info.render.calls;
    lastTriangles = renderer.info.render.triangles;
  };
  const fogColor = new THREE.Color();

  function frame(dt, time) {
    uniforms.uTime.value = time;
    let animating = false;

    // tween do estado
    if (stateTween < 1) {
      stateTween = Math.min(1, stateTween + dt / STATE_TWEEN_S);
      applyTween(easeInOutCubic(stateTween));
      if (stateTween < 1) animating = true;
    }
    const immediate = forceImmediate || motion !== "full";
    updateEnv(env, view, uniforms, time, dt, { immediate, motion });

    // câmera
    rig.update(dt, time, motion);
    if (rig.isMoving()) animating = true;

    // céu, ambiente e luzes
    sky.updatePalette(env);
    sky.updateChart(env, rig.camera, cssW, cssH, rig.current.el);
    sky.updateEnvironment(env, dt, immediate ? 2 : view.live === false ? 1 : 0);
    lighting.apply(env, view.live === false || immediate);

    // névoa: proporcional à distância da câmera para a ilha (independe do enquadramento)
    const haze = clamp01(env.fog * 0.6 + env.rain * 0.2);
    scene.fog.density = haze > 0.001 ? Math.sqrt(-Math.log(1 - haze)) / Math.max(10, rig.current.dist) : 0;
    scene.fog.color.copy(fogColor.copy(env.skyHorizon).lerp(env.skyZenith, 0.45));

    // módulos
    for (let i = 0; i < modules.length; i++) {
      const m = modules[i];
      if (m.failed) continue;
      try {
        m.api.update(view, time, dt);
      } catch (err) {
        failModule(m, "update", err);
      }
    }

    // pós: o bloom cresce quando as luzes da casa acendem; de dia o limiar sobe para só o Sol e os pulsos brilharem
    post.setParams({
      strength: lerp(0.07, 0.3, env.lights),
      threshold: lerp(1.5, 0.95, env.lights),
      knee: lerp(0.4, 0.55, env.lights),
      vignette: (theme === "dark" ? 0.22 : 0.15) + 0.1 * env.night,
    });

    renderer.info.reset();
    post.render(scene, rig.camera, onSceneRendered);
    forceImmediate = false;
    if (env.storm > 0 && motion === "full") animating = true;
    return animating;
  }

  // --- governador ------------------------------------------------------------------------------
  let govStep = 0;
  function onSlow() {
    if (pixelRatio > 1.05) {
      dprScale = Math.max(1 / Math.max(1, Math.min(wantedDpr, numOr(tierCfg.maxDpr, 2))), dprScale * 0.78);
      applySize();
    } else if (post.bloom) {
      post.setBloom(false);
    } else if (runtimeTier !== "low") {
      // sem reconstruir a cena: orçamento de tempo do tier low (30 fps, sombra menor, DPR baixo)
      runtimeTier = "low";
      loop.setFpsCap(30);
      lighting.setShadowMapSize(1024);
      tierCfg = { ...tierCfg, maxDpr: 1.25 };
      dprScale = 1;
      applySize();
    } else {
      return;
    }
    govStep++;
    if (typeof opts.onGovernor === "function") {
      try {
        opts.onGovernor({ step: govStep, tier: runtimeTier, dpr: pixelRatio, bloom: post.bloom });
      } catch {
        /* o shell que se vire */
      }
    }
  }

  const loop = createLoop({
    frame,
    canvas,
    tierCfg,
    motion,
    time: numOr(opts.time, 0),
    onSlow,
    onContextRestored() {
      post.onContextRestored();
      sky.invalidate();
      lighting.requestShadowUpdate();
      forceImmediate = true;
    },
  });

  // --- câmera: nomes de âncora e poses -------------------------------------------------------------
  let pendingCamera = null;
  const camTarget = new THREE.Vector3();
  const projTmp = new THREE.Vector3();
  const ANCHOR_ALIAS = { coins: "coinTray", panels: "panelCentre", month: "sidewalk" };

  function anchorPoint(name, out) {
    if (!ctx) return null;
    const a = ctx.anchors[ANCHOR_ALIAS[name] || name];
    if (!a) return null;
    if (a.isVector3) return out.copy(a);
    if (a.from && a.to && a.from.isVector3) return out.copy(a.from).add(a.to).multiplyScalar(0.5);
    if (a.centre && a.centre.isVector3) return out.copy(a.centre);
    if (a.center && a.center.isVector3) return out.copy(a.center);
    if (Array.isArray(a) && a[0] && a[0].isVector3) return out.copy(a[0]);
    return null;
  }

  function resolveCam(cam) {
    if (!cam) return null;
    const out = { az: cam.az, el: cam.el, dist: cam.dist, fov: cam.fov, target: null };
    const t = cam.target;
    if (typeof t === "string") out.target = anchorPoint(t, camTarget);
    else if (Array.isArray(t) && t.length >= 3) out.target = camTarget.set(t[0], t[1], t[2]);
    else if (t && isNum(t.x) && isNum(t.y) && isNum(t.z)) out.target = camTarget.set(t.x, t.y, t.z);
    return out;
  }

  // --- pronto ----------------------------------------------------------------------------------
  let resolveReady;
  let rejectReady;
  const ready = new Promise((res, rej) => {
    resolveReady = res;
    rejectReady = rej;
  });
  applySize();
  buildContent(opts.house).then(
    () => {
      if (disposed) return;
      loop.renderNow();
      resolveReady();
    },
    (err) => {
      console.error("[hero] falha ao montar a cena.", err);
      rejectReady(err);
    }
  );

  return {
    ready,
    /** Novo HeroState. Suaviza share/céu/Sol em ~1,2 s, a menos que immediate, replay (live=false) ou movimento reduzido. */
    setState,
    setTheme(next) {
      theme = next === "dark" ? "dark" : "light";
      if (ctx) ctx.theme = theme;
      for (const m of modules) {
        if (m.failed || !m.api.setTheme) continue;
        try {
          m.api.setTheme(theme);
        } catch (err) {
          failModule(m, "setTheme", err);
        }
      }
      loop.invalidate();
    },
    /** Reconstrói o conteúdo com outra configuração de casa. Devolve uma Promise. */
    setHouse(nextHouse) {
      return buildContent(nextHouse).then(() => {
        if (!disposed) loop.renderNow();
      });
    },
    resize(width, height, dpr) {
      if (isNum(width) && width > 0) cssW = Math.max(1, Math.round(width));
      if (isNum(height) && height > 0) cssH = Math.max(1, Math.round(height));
      if (isNum(dpr) && dpr > 0) wantedDpr = dpr;
      applySize();
      loop.invalidate();
    },
    setActive(on) {
      loop.setActive(on);
    },
    /**
     * Pose da câmera: { az, el, dist, fov, target } (az em graus relativo à fachada; target = nome de âncora,
     * [x,y,z] ou {x,y,z}). null volta ao padrão. opts.tween em ms.
     */
    setCamera(cam, o) {
      pendingCamera = cam || null;
      const ms = o && isNum(o.tween) ? o.tween : 0;
      rig.setPose(resolveCam(cam), motion === "full" ? ms : 0);
      if (ms > 0) loop.boost(ms / 1000 + 0.3);
      loop.invalidate();
    },
    /** Arrasto horizontal (graus), limitado a ±70° em torno da pose base, com inércia. */
    orbitBy(deltaAzDeg) {
      rig.orbitBy(deltaAzDeg);
      loop.boost(2);
      loop.invalidate();
    },
    /**
     * Posição de uma âncora em pixels CSS do canvas: 'coins', 'inverter', 'panels', 'month', 'door' ou qualquer
     * chave de ctx.anchors que seja um ponto. Passe `out` para não alocar.
     */
    project(anchorName, out) {
      const res = out || { x: 0, y: 0, visible: false };
      const p = anchorPoint(anchorName, projTmp);
      if (!p) {
        res.x = 0;
        res.y = 0;
        res.visible = false;
        return res;
      }
      return rig.project(p, res);
    },
    renderOnce() {
      loop.renderNow();
    },
    stats() {
      return {
        calls: lastCalls,
        triangles: lastTriangles,
        tier: runtimeTier,
        dpr: pixelRatio,
        bloom: post.bloom,
        hdr: post.hdr,
        frames: loop.frames,
        proxy: usingProxy,
        modules: modules.filter((m) => !m.failed).map((m) => m.name),
        failed: modules.filter((m) => m.failed).map((m) => m.name),
        geometries: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
        programs: renderer.info.programs ? renderer.info.programs.length : 0,
      };
    },
    // --- extras fora do contrato (o shell pode ignorar) ---
    /** O governador (ou o shell) liga/desliga o bloom. */
    setBloom(on) {
      post.setBloom(on);
      loop.invalidate();
    },
    setMotion(next) {
      motion = next === "reduced" || next === "frozen" ? next : "full";
      if (ctx) ctx.motion = motion;
      loop.setMotion(motion);
    },
    /** uTime manual, em segundos (hero_freeze + hero_t). */
    setTime(seconds) {
      loop.setTime(seconds);
    },
    /** Estado interpolado que os módulos estão vendo (só leitura; para depuração). */
    get view() {
      return view;
    },
    get anchors() {
      return ctx ? ctx.anchors : null;
    },
    /** Internos para a bancada (hero-dev.html) e testes; o shell não deve depender disto. */
    get debug() {
      return { renderer, scene, env, sky, lighting, post, rig, loop, modules, ctx, fitBox };
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      buildToken++;
      loop.dispose();
      disposeModules();
      sky.dispose();
      lighting.dispose();
      post.dispose();
      renderer.dispose();
    },
  };
}

export default createHeroScene;

// =================================================================================================
// Referencial do lote
// =================================================================================================

function makeLot(house) {
  const lot = {
    yaw: 0,
    centre: new THREE.Vector3(),
    frontDir: new THREE.Vector3(0, 0, 1),
    rightDir: new THREE.Vector3(1, 0, 0),
    /** Lote (x para a direita de quem olha da rua, y para cima, z para a rua) -> mundo. */
    toWorld(x, y, z, out) {
      const o = out || new THREE.Vector3();
      return o.copy(lot.centre).addScaledVector(lot.rightDir, x).addScaledVector(lot.frontDir, z).setY(lot.centre.y + y);
    },
    /** Mundo -> lote. */
    toLocal(world, out) {
      const o = out || new THREE.Vector3();
      const dx = world.x - lot.centre.x;
      const dz = world.z - lot.centre.z;
      return o.set(
        dx * lot.rightDir.x + dz * lot.rightDir.z,
        world.y - lot.centre.y,
        dx * lot.frontDir.x + dz * lot.frontDir.z
      );
    },
  };
  setLot(lot, numOr(house.orientationDeg, 90), null);
  return lot;
}

/**
 * A fachada olha para o rumo `orientationDeg` (graus a partir do norte, horário). No mundo +X é leste e +Z é sul,
 * então a frente do lote (+Z local) aponta para (sin θ, 0, −cos θ): rotation.y = π − θ.
 */
function setLot(lot, orientationDeg, anchors) {
  let yaw = Math.PI - orientationDeg * DEG;
  if (anchors && isNum(anchors.lotYaw)) yaw = anchors.lotYaw;
  lot.yaw = yaw;
  lot.frontDir.set(Math.sin(yaw), 0, Math.cos(yaw));
  lot.rightDir.set(Math.cos(yaw), 0, -Math.sin(yaw));
  if (anchors && anchors.frontDir && anchors.frontDir.isVector3 && anchors.rightDir && anchors.rightDir.isVector3) {
    lot.frontDir.copy(anchors.frontDir).setY(0).normalize();
    lot.rightDir.copy(anchors.rightDir).setY(0).normalize();
    lot.yaw = Math.atan2(lot.frontDir.x, lot.frontDir.z);
  }
  lot.centre.set(0, 0, 0);
  if (anchors) {
    if (anchors.lotCentre && anchors.lotCentre.isVector3) lot.centre.copy(anchors.lotCentre);
    else if (anchors.lotMin && anchors.lotMax && anchors.lotMin.isVector3 && anchors.lotMax.isVector3) {
      lot.centre.copy(anchors.lotMin).add(anchors.lotMax).multiplyScalar(0.5);
    }
    lot.centre.y = isNum(anchors.groundY) ? anchors.groundY : 0;
  }
}

/** Caixa de um objeto no referencial do lote (por malha, usando a caixa local de cada geometria). */
function lotBounds(root, lot) {
  const out = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, minZ: Infinity, maxZ: -Infinity };
  const v = new THREE.Vector3();
  const l = new THREE.Vector3();
  root.updateWorldMatrix(true, true);
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry || o.userData.noBounds) return;
    const g = o.geometry;
    if (!g.boundingBox) g.computeBoundingBox();
    const b = g.boundingBox;
    if (!b || !Number.isFinite(b.min.x) || !Number.isFinite(b.max.x)) return;
    if (b.max.distanceTo(b.min) > 400) return; // cúpulas e afins não contam
    for (let i = 0; i < 8; i++) {
      v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld);
      lot.toLocal(v, l);
      out.minX = Math.min(out.minX, l.x);
      out.maxX = Math.max(out.maxX, l.x);
      out.minY = Math.min(out.minY, l.y);
      out.maxY = Math.max(out.maxY, l.y);
      out.minZ = Math.min(out.minZ, l.z);
      out.maxZ = Math.max(out.maxZ, l.z);
    }
  });
  return Number.isFinite(out.minX) ? out : null;
}

// =================================================================================================
// Âncoras padrão (medidas da casa substituta) e casa substituta
// =================================================================================================

/** Medidas no referencial do lote, comuns às âncoras padrão e à casa substituta. */
function proxyLayout(house) {
  const W = numOr(house.lot && house.lot.width, 10);
  const D = numOr(house.lot && house.lot.depth, 20);
  const tall = house.tall || FALLBACK_HOUSE.tall;
  const low = house.low || FALLBACK_HOUSE.low;
  const carport = house.carport || FALLBACK_HOUSE.carport;
  const tw = numOr(tall.width, 4.3);
  const th = numOr(tall.height, 5.6);
  const td = numOr(tall.depth, 6);
  const lw = numOr(low.width, 5.2);
  const lh = numOr(low.height, 3.7);
  const hd = Math.min(D - 6, numOr(low.depth, 12));
  const zF = D / 2 - 5; // plano da fachada (jardim da frente com 5 m)
  const x0 = Math.max(-W / 2 + 0.3, W / 2 - lw - tw); // a casa encosta na divisa direita; sobra o corredor à esquerda
  const x1 = x0 + tw;
  const x2 = x1 + lw;
  return {
    W, D, tw, th, td, lw, lh, hd, zF, x0, x1, x2,
    overhang: numOr(tall.slabOverhang, 0.9),
    beam: 1.2,
    pier: 0.9,
    recess: 0.28,
    carW: Math.min(lw - 0.5, numOr(carport.width, 4.4)),
    carH: Math.min(lh - 0.5, numOr(carport.height, 2.7)),
    carD: numOr(carport.depth, 5),
    zStreet: D / 2,
  };
}

/** Preenche em `anchors` tudo o que a casa não tiver fornecido. */
function completeAnchors(anchors, lot, house) {
  const L = proxyLayout(house);
  const P = (x, y, z) => lot.toWorld(x, y, z, new THREE.Vector3());
  const set = (key, make) => {
    if (anchors[key] === undefined || anchors[key] === null) anchors[key] = make();
  };
  const ledZ = L.zF - L.recess + 0.03;
  const ledTop = L.th - L.beam - 0.02;
  const lx1 = L.x1 - L.pier - 0.62;
  const lx2 = lx1 + 0.22;

  // painéis: sobre a cobertura do volume baixo, atrás da platibanda
  const pc = house.panels || {};
  const cols = Math.max(1, Math.round(numOr(pc.cols, 3)));
  const rows = Math.max(1, Math.round(numOr(pc.rows, 2)));
  const pw = numOr(pc.panel && pc.panel[0], 1.13);
  const ph = numOr(pc.panel && pc.panel[1], 2.28);
  const arrW = cols * pw + (cols - 1) * 0.03;
  const arrD = rows * ph + (rows - 1) * 0.03;
  const tilt = numOr(pc.tiltDeg, 6) * DEG;
  const pcx = (L.x1 + L.x2) / 2;
  const pcz = L.zF - Math.min(L.hd - arrD / 2 - 0.6, 6.2);
  const pcy = L.lh - 0.22;
  set("panelCentre", () => P(pcx, pcy, pcz));
  set("roofPlane", () => {
    const uAxis = lot.rightDir.clone();
    // a água cai para o fundo: o eixo v sobe em direção à rua
    const vAxis = lot.frontDir.clone().multiplyScalar(Math.cos(tilt)).setY(Math.sin(tilt)).normalize();
    return { origin: P(pcx, pcy, pcz), uAxis, vAxis, normal: new THREE.Vector3().crossVectors(vAxis, uAxis).normalize(), size: [arrW, arrD] };
  });
  set("panelCorners", () => {
    const rp = anchors.roofPlane;
    const hw = rp.size[0] / 2;
    const hv = rp.size[1] / 2;
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) =>
      rp.origin.clone().addScaledVector(rp.uAxis, a * hw).addScaledVector(rp.vAxis, b * hv)
    );
  });
  set("ledLines", () => [
    [P(lx1, ledTop, ledZ), P(lx1, 0.04, ledZ)],
    [P(lx2, ledTop, ledZ), P(lx2, 0.04, ledZ)],
  ]);
  set("ledFrame", () => [
    P(L.x0 + 0.2, 0.5, ledZ),
    P(L.x0 + 0.2, ledTop, ledZ),
    P(L.x1 - L.pier, ledTop, ledZ),
  ]);
  // lajes flutuantes de entrada: A junto à fachada, B junto à rua (deslocada para a esquerda)
  const sa = { x0: lx1 - 0.6, x1: lx1 + 1.8, z0: L.zF + 0.15, z1: L.zF + 1.85, y: 0.3 };
  const sb = { x0: lx1 - 1.6, x1: lx1 + 0.8, z0: L.zF + 2.1, z1: L.zF + 3.8, y: 0.16 };
  set("stepEdges", () => [
    P((lx1 + lx2) / 2, 0.04, L.zF),
    P(sa.x0, sa.y, sa.z0),
    P(sa.x0, sa.y, sa.z1),
    P(sb.x0, sb.y, sb.z0),
    P(sb.x0, sb.y, sb.z1),
    P(sb.x1, sb.y, sb.z1),
  ]);
  set("stepSlabs", () => [sa, sb].map((s) => ({ min: P(s.x0, 0, s.z0), max: P(s.x1, s.y, s.z1), y: s.y })));
  set("coinTray", () => P(-L.W / 2 + 2.3, 0.06, L.zF + 3.75));
  set("sidewalk", () => ({ from: P(-L.W / 2 + 0.4, 0.03, L.zStreet + 0.7), to: P(L.W / 2 - 0.4, 0.03, L.zStreet + 0.7) }));
  set("inverter", () => P(L.x1 + 0.42, 1.5, L.zF - 1.8));
  set("door", () => P(L.x1 + 0.4 + 0.55, 1.08, L.zF - L.carD + 0.06));
  set("windows", () => [{ centre: P(L.x0 + 0.55 + 0.9, 0.95 + 1.8, ledZ), size: [1.8, 3.6] }]);
  set("carportSpots", () => {
    const out = [];
    const cx0 = L.x2 - 0.3 - L.carW;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) out.push(P(cx0 + L.carW * (0.28 + 0.44 * i), L.carH - 0.02, L.zF - 1.2 - 2.4 * j));
    return out;
  });
  set("gardenSpots", () => [P(lx1 - 1.1, 0.08, L.zF + 0.5), P(lx1 - 1.9, 0.08, L.zF + 2.0), P(lx1 - 2.3, 0.08, L.zF + 3.6)]);
  const flat = (x, z) => {
    const v = P(x, 0, z);
    return { x: v.x, z: v.z };
  };
  set("palm", () => ({ ...flat(L.x0 + 1.0, L.zF + 2.3), height: numOr(house.palm && house.palm.height, 3.5) }));
  set("flowerPatch", () => ({ ...flat(L.x0 + 1.0, L.zF + 2.3), r: 0.75 }));
  set("bushes", () => [
    { ...flat(lx1 - 0.9, L.zF + 0.9), r: 0.3 },
    { ...flat(lx1 - 1.2, L.zF + 1.8), r: 0.32 },
    { ...flat(lx1 - 2.0, L.zF + 2.7), r: 0.34 },
    { ...flat(lx1 - 2.2, L.zF + 3.6), r: 0.36 },
  ]);
  set("shrubs", () => [
    { ...flat(lx1 - 0.5, L.zF + 0.25), kind: "yellow" },
    { ...flat(lx1 + 0.1, L.zF + 0.25), kind: "yellow" },
    { ...flat(lx1 + 0.7, L.zF + 0.25), kind: "red" },
  ]);
  set("lawn", () => [
    P(-L.W / 2, 0.02, L.zF),
    P(lx1 - 1.2, 0.02, L.zF),
    P(lx1 - 2.0, 0.02, L.zF + 1.6),
    P(lx1 - 2.9, 0.02, L.zF + 3.2),
    P(lx1 - 3.0, 0.02, L.zStreet),
    P(-L.W / 2, 0.02, L.zStreet),
  ]);
  set("bed", () => [
    P(lx1 - 1.2, 0.03, L.zF),
    P(lx1 - 0.6, 0.03, L.zF),
    P(lx1 - 0.6, 0.03, L.zF + 2.0),
    P(lx1 - 1.6, 0.03, L.zF + 2.1),
    P(lx1 - 1.6, 0.03, L.zStreet),
    P(lx1 - 3.0, 0.03, L.zStreet),
    P(lx1 - 2.9, 0.03, L.zF + 3.2),
    P(lx1 - 2.0, 0.03, L.zF + 1.6),
  ]);
  // extensão do lote
  set("lotMin", () => {
    const a = P(-L.W / 2, 0, -L.D / 2);
    const b = P(L.W / 2, 0, L.D / 2);
    return new THREE.Vector3(Math.min(a.x, b.x), 0, Math.min(a.z, b.z));
  });
  set("lotMax", () => {
    const a = P(-L.W / 2, 0, -L.D / 2);
    const b = P(L.W / 2, 0, L.D / 2);
    return new THREE.Vector3(Math.max(a.x, b.x), 0, Math.max(a.z, b.z));
  });
  set("islandRadius", () => Math.hypot(L.W / 2 + 2.6, L.D / 2 + 4.3));
  set("boundsSphere", () => new THREE.Sphere(P(0, L.th / 2, 1.5), Math.hypot(L.W / 2 + 2.6, L.D / 2 + 4.3, L.th / 2)));
  // extras do index
  anchors.lotYaw = lot.yaw;
  anchors.lotCentre = lot.centre.clone();
  anchors.frontDir = lot.frontDir.clone();
  anchors.rightDir = lot.rightDir.clone();
  if (!isNum(anchors.groundY)) anchors.groundY = lot.centre.y;
  return anchors;
}

/**
 * Casa substituta: caixas com o volume aproximado da casa real (volume alto à esquerda, volume baixo com garagem
 * aberta à direita, jardim e rua), LEDs emissivos HDR e as mesmas âncoras. Serve para desenvolver luz, céu,
 * câmera e pós sem depender de house.js, e como reserva se ele falhar.
 */
function buildProxyHouse(ctx) {
  const { house, palette, lot, anchors, env } = ctx;
  const L = proxyLayout(house);
  completeAnchors(anchors, lot, house);
  anchors.panelsBuilt = true;

  const group = new THREE.Group();
  group.name = "house-proxy";
  group.position.copy(lot.centre);
  group.rotation.set(0, lot.yaw, 0);

  const std = (color, roughness, extra) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...extra });
  const mats = {
    stucco: std(palette.stucco, 0.9),
    stone: std(palette.stoneClad, 0.95),
    glass: std(0x1d2c3a, 0.06, { metalness: 0.0, envMapIntensity: 1.6, emissive: new THREE.Color(1.0, 0.72, 0.42), emissiveIntensity: 0 }),
    frame: std(palette.frame, 0.5),
    door: std(palette.door, 0.6),
    concrete: std(palette.concrete, 0.85),
    floor: std(0xddd8ce, 0.35),
    lawn: std(palette.lawn, 1),
    mulch: std(palette.mulch, 1),
    pebble: std(palette.pebble, 0.9),
    paver: std(palette.paver, 0.9),
    grey: std(0xa9a7a2, 0.95),
    roof: std(0x8d949b, 0.55, { metalness: 0.5 }),
    panel: std(palette.panelCell, 0.22, { metalness: 0.7, envMapIntensity: 1.4 }),
    panelFrame: std(palette.panelFrame, 0.4, { metalness: 0.8 }),
    led: new THREE.MeshStandardMaterial({ color: 0x1a1612, roughness: 0.6, emissive: new THREE.Color(LED_WARM[0], LED_WARM[1], LED_WARM[2]), emissiveIntensity: 0 }),
    spot: new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.6, emissive: new THREE.Color(1.0, 0.7, 0.4), emissiveIntensity: 0 }),
  };
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  /** Caixa entre dois cantos (referencial do lote). */
  const box = (mat, x0, x1, y0, y1, z0, z1, o) => {
    const m = new THREE.Mesh(boxGeo, mat);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    m.scale.set(Math.max(1e-3, x1 - x0), Math.max(1e-3, y1 - y0), Math.max(1e-3, z1 - z0));
    m.castShadow = !(o && o.noCast);
    m.receiveShadow = true;
    group.add(m);
    return m;
  };
  const { x0, x1, x2, zF, th, lh, W, D } = L;
  const zBack = zF - L.hd;
  const zr = zF - L.recess;

  // chão: gramado, canteiro, entrada, garagem, rua
  const lx1 = x1 - L.pier - 0.62;
  box(mats.lawn, -W / 2, lx1 - 1.6, 0, 0.03, zF, D / 2, { noCast: true });
  box(mats.mulch, lx1 - 1.6, lx1 - 0.6, 0, 0.035, zF, D / 2, { noCast: true });
  box(mats.pebble, lx1 - 1.35, lx1 - 0.85, 0.03, 0.05, zF + 0.3, D / 2 - 0.2, { noCast: true });
  box(mats.concrete, lx1 - 0.6, W / 2, 0, 0.03, zF, D / 2, { noCast: true });
  for (let i = 1; i < 4; i++) box(mats.lawn, x1 + 0.2, W / 2, 0.025, 0.04, zF + i * 1.25 - 0.06, zF + i * 1.25 + 0.06, { noCast: true });
  box(mats.grey, -W / 2, W / 2, 0, 0.02, -D / 2, zF, { noCast: true });
  box(mats.paver, -W / 2 - 1.4, W / 2 + 2.5, -0.01, 0.015, D / 2, D / 2 + 4.1, { noCast: true });
  // lajes flutuantes com LED por baixo
  for (const s of anchors.stepSlabs) {
    const a = lot.toLocal(s.min, new THREE.Vector3());
    const b = lot.toLocal(s.max, new THREE.Vector3());
    const sx0 = Math.min(a.x, b.x);
    const sx1 = Math.max(a.x, b.x);
    const sz0 = Math.min(a.z, b.z);
    const sz1 = Math.max(a.z, b.z);
    box(mats.concrete, sx0, sx1, s.y - 0.12, s.y, sz0, sz1);
    box(mats.led, sx0 + 0.05, sx0 + 0.08, s.y - 0.16, s.y - 0.12, sz0 + 0.05, sz1 - 0.05, { noCast: true });
    box(mats.led, sx0 + 0.05, sx1 - 0.05, s.y - 0.16, s.y - 0.12, sz1 - 0.08, sz1 - 0.05, { noCast: true });
  }

  // volume alto: pórtico (viga em balanço + pilar), parede de pedra recuada, janela, LEDs
  box(mats.stucco, x0, x1, 0, th, zF - L.td, zr - 0.25);
  box(mats.stone, x0 + 0.02, x1 - L.pier, 0, th - L.beam, zr - 0.25, zr);
  box(mats.stone, x0 + 0.25, x1 - L.pier - 1.2, 0, 0.9, zr, zr + 0.12);
  box(mats.stucco, x0 - 0.45, x1, th - L.beam, th, zr - 0.25, zF + L.overhang);
  box(mats.stucco, x1 - L.pier, x1, 0, th - L.beam, zr - 0.25, zF + 0.12);
  box(mats.stucco, x0, x0 + 0.18, 0, th - L.beam, zr - 0.25, zF + 0.05);
  const wx0 = x0 + 0.55;
  const win = house.window || FALLBACK_HOUSE.window;
  const ww = numOr(win.width, 1.8);
  const wh = numOr(win.height, 3.6);
  box(mats.glass, wx0, wx0 + ww, 0.95, 0.95 + wh, zr, zr + 0.03, { noCast: true });
  const wc = Math.max(1, Math.round(numOr(win.cols, 2)));
  const wr = Math.max(1, Math.round(numOr(win.rows, 4)));
  for (let i = 0; i <= wc; i++) {
    const fx = wx0 + (ww * i) / wc;
    box(mats.frame, fx - 0.035, fx + 0.035, 0.95, 0.95 + wh, zr + 0.02, zr + 0.08, { noCast: true });
  }
  for (let j = 0; j <= wr; j++) {
    const fy = 0.95 + (wh * j) / wr;
    box(mats.frame, wx0, wx0 + ww, fy - 0.035, fy + 0.035, zr + 0.02, zr + 0.08, { noCast: true });
  }
  const ledTop = th - L.beam;
  for (const lx of [lx1, lx1 + 0.22]) box(mats.led, lx - 0.018, lx + 0.018, 0.03, ledTop, zr, zr + 0.025, { noCast: true });
  box(mats.led, x0 + 0.2, x1 - L.pier, ledTop - 0.05, ledTop - 0.015, zr + 0.02, zr + 0.055, { noCast: true });
  box(mats.led, x0 + 0.185, x0 + 0.22, 0.5, ledTop - 0.02, zr + 0.02, zr + 0.055, { noCast: true });

  // volume baixo: garagem aberta (paredes, laje, fundo), porta e portão de ripas
  const cL = x1;
  const cR = x2;
  const zc = zF - L.carD;
  box(mats.stucco, cL, cL + 0.3, 0, lh, zc, zF);
  box(mats.stucco, cR - 0.3, cR, 0, lh, zc, zF);
  box(mats.stucco, cL, cR, L.carH, lh, zc, zF);
  box(mats.stucco, cL, cR, 0, lh, zBack, zc);
  box(mats.floor, cL + 0.3, cR - 0.3, 0.02, 0.045, zc, zF, { noCast: true });
  box(mats.door, cL + 0.4, cL + 1.5, 0.045, 2.2, zc, zc + 0.06, { noCast: true });
  for (let i = 0; i < 9; i++) box(mats.frame, cL + 1.8, cR - 0.5, 0.2 + i * 0.2, 0.3 + i * 0.2, zc, zc + 0.05, { noCast: true });
  for (const p of anchors.carportSpots) {
    const lp = lot.toLocal(p, new THREE.Vector3());
    box(mats.spot, lp.x - 0.06, lp.x + 0.06, L.carH - 0.02, L.carH, lp.z - 0.06, lp.z + 0.06, { noCast: true });
  }
  // fundos do volume alto e platibandas
  box(mats.stucco, x0, x1, 0, lh, zBack, zF - L.td);
  box(mats.roof, x0 + 0.2, x2 - 0.2, lh - 0.32, lh - 0.28, zBack + 0.2, zF - 0.2, { noCast: true });
  // vizinho (muro alto cinza à esquerda) e mureta baixa à direita
  box(mats.grey, -W / 2 - 0.2, -W / 2, 0, 3.0, -D / 2, zF - 0.6);
  box(mats.grey, -W / 2 - 0.2, -W / 2, 0, 1.6, zF - 0.6, zF + 1.2);
  box(mats.stucco, W / 2, W / 2 + 0.15, 0, 0.9, zF - 2, D / 2 - 1.5);
  box(mats.grey, -W / 2, W / 2, 0, 2.2, -D / 2 - 0.15, -D / 2);
  // portão de ripas do corredor lateral
  for (let i = 0; i < 9; i++) box(mats.frame, -W / 2, x0, 0.15 + i * 0.2, 0.25 + i * 0.2, zF - 1.2, zF - 1.15, { noCast: true });

  // painéis sobre a cobertura
  const rp = anchors.roofPlane;
  const pcfg = house.panels || FALLBACK_HOUSE.panels;
  const cols = Math.max(1, Math.round(numOr(pcfg.cols, 3)));
  const rows = Math.max(1, Math.round(numOr(pcfg.rows, 2)));
  const pw = rp.size[0] / cols;
  const pd = rp.size[1] / rows;
  const panels = new THREE.Group();
  panels.name = "panels";
  const basis = new THREE.Matrix4().makeBasis(rp.uAxis, rp.normal, rp.vAxis);
  panels.quaternion.setFromRotationMatrix(basis);
  panels.position.copy(rp.origin);
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const frame = new THREE.Mesh(boxGeo, mats.panelFrame);
      frame.scale.set(pw - 0.03, 0.04, pd - 0.03);
      frame.position.set((i - (cols - 1) / 2) * pw, 0.06, (j - (rows - 1) / 2) * pd);
      frame.castShadow = true;
      const cell = new THREE.Mesh(boxGeo, mats.panel);
      cell.scale.set(pw - 0.09, 0.012, pd - 0.09);
      cell.position.copy(frame.position).setY(0.085);
      panels.add(frame, cell);
    }
  }
  // os painéis estão em mundo; o grupo da casa já está girado, então entram num grupo irmão
  const root = new THREE.Group();
  root.name = "house";
  root.add(group, panels);

  return {
    object: root,
    panels: true,
    update() {
      const on = env.lights;
      mats.led.emissiveIntensity = on * LED_HDR;
      mats.spot.emissiveIntensity = on * 4;
      mats.glass.emissiveIntensity = on * 1.1;
      mats.panel.emissiveIntensity = 0;
    },
    setTheme() {},
    dispose() {
      boxGeo.dispose();
      for (const k of Object.keys(mats)) mats[k].dispose();
    },
  };
}
