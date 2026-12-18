// Luz do herói: atmosfera derivada do HeroState (fatores dia/noite, cor e direção do Sol e da Lua),
// uma luz direcional com sombra suave na direção verdadeira e uma hemisférica de preenchimento.
//
// Direção do Sol no mundo (+X leste, +Z sul, Y para cima): (sin az·cos el, sin el, −cos az·cos el).
import * as THREE from "three";
import { clamp01, damp, lerp, smoothstep } from "./materials.js";

const DEG = Math.PI / 180;
/** Elevação mínima da luz que faz sombra (abaixo disso as sombras ficariam infinitas). */
const MIN_LIGHT_EL = 7 * DEG;
/** Latitude aproximada (tropical sul) só para achar o eixo polar e posicionar a Lua de forma plausível. */
const POLAR_LAT = -11 * DEG;
const POLE = new THREE.Vector3(0, Math.sin(POLAR_LAT), -Math.cos(POLAR_LAT));

// Luz do Sol por elevação (graus): intensidade e cor linear.
const SUN_KEYS = [-1.6, 0, 2, 6, 15, 40];
const SUN_INT = [0, 0.55, 1.6, 2.8, 3.1, 3.25];
const SUN_COL = [
  [1.0, 0.42, 0.18],
  [1.0, 0.45, 0.2],
  [1.0, 0.56, 0.3],
  [1.0, 0.68, 0.38],
  [1.0, 0.86, 0.66],
  [1.0, 0.96, 0.9],
];
const MOON_COLOR = [0.56, 0.7, 1.0];

/** Valores por quadro compartilhados com todos os módulos (ctx.env). */
export function createEnv() {
  return {
    sunDir: new THREE.Vector3(0.3, 0.8, 0.5).normalize(),
    moonDir: new THREE.Vector3(-0.3, 0.6, -0.5).normalize(),
    lightDir: new THREE.Vector3(0.3, 0.8, 0.5).normalize(),
    lightColor: new THREE.Color(1, 1, 1),
    sunTint: new THREE.Color(1, 0.96, 0.9),
    skyZenith: new THREE.Color(0.1, 0.3, 0.7),
    skyHorizon: new THREE.Color(0.5, 0.7, 0.9),
    ambient: new THREE.Color(0.3, 0.3, 0.3),
    sunAz: 90,
    sunEl: 45,
    moonEl: -10,
    moonPhase: 0.5,
    moonLight: 0, // 0..1: Lua acima do horizonte × fração iluminada
    lightIntensity: 3,
    lightIsMoon: false,
    shadowStrength: 1,
    day: 1,
    night: 0,
    twilight: 0,
    golden: 0,
    lights: 0,
    cover: 0,
    rain: 0,
    fog: 0,
    wet: 0,
    storm: 0,
    flash: 0,
    share: 0,
    generating: 0,
    grey: 0,
    clay: 0,
  };
}

function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

const _v = new THREE.Vector3();
const _c = new THREE.Vector3();

/**
 * Atualiza `env` e os uniforms compartilhados a partir do estado (já em tween).
 * @param {object} env  createEnv()
 * @param {object} state HeroState
 * @param {object} uniforms uniforms compartilhados (materials.createSharedUniforms)
 * @param {number} t  uTime (s)
 * @param {number} dt segundos
 * @param {{ immediate?: boolean, motion?: string }} [opts]
 */
export function updateEnv(env, state, uniforms, t, dt, opts) {
  const immediate = !!(opts && opts.immediate);
  const motion = (opts && opts.motion) || "full";
  const az = state.sun.az * DEG;
  const elDeg = state.sun.el;
  const el = elDeg * DEG;
  env.sunAz = state.sun.az;
  env.sunEl = elDeg;
  env.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));

  const sky = state.sky || {};
  const known = sky.known !== false;
  env.cover = known ? clamp01(sky.cover || 0) : 0.15;
  env.rain = known ? clamp01(sky.rain || 0) : 0;
  env.fog = known ? clamp01(sky.fog || 0) : 0;
  env.storm = known && sky.storm ? 1 : 0;

  env.day = smoothstep(-4, 10, elDeg);
  env.night = 1 - smoothstep(-12, -1.5, elDeg);
  env.twilight = smoothstep(-13, -4, elDeg) * (1 - smoothstep(-1, 6, elDeg));
  env.golden = smoothstep(-2, 3, elDeg) * (1 - smoothstep(8, 20, elDeg));
  env.lights = 1 - smoothstep(0.5, 4, elDeg);

  // molhado: sobe rápido com a chuva e seca devagar
  const wetTarget = env.rain > 0.04 ? clamp01(0.45 + env.rain * 0.7) : 0;
  env.wet = immediate ? wetTarget : damp(env.wet, wetTarget, wetTarget > env.wet ? 1.2 : 6, dt);

  // estados dos dados
  const greyT = state.status === "collector_down" ? 1 : 0;
  const clayT = state.status === "no_data" ? 1 : 0;
  const genT = state.status === "generating" ? 1 : 0;
  env.grey = immediate ? greyT : damp(env.grey, greyT, 0.35, dt);
  env.clay = immediate ? clayT : damp(env.clay, clayT, 0.35, dt);
  env.generating = immediate ? genT : damp(env.generating, genT, 0.35, dt);
  env.share = clamp01(state.share || 0);

  // relâmpagos: pulsos duplos determinísticos (nada sob movimento reduzido)
  let flash = 0;
  if (env.storm > 0 && motion === "full") {
    const period = 5.5;
    const seg = Math.floor(t / period);
    const h = hash1(seg);
    if (h > 0.35) {
      const x = t - seg * period - (0.4 + 3.6 * hash1(seg + 0.5));
      if (x > 0) flash = Math.exp(-x * 9);
      const x2 = x - 0.16;
      if (x2 > 0) flash = Math.max(flash, 0.65 * Math.exp(-x2 * 7));
    }
  }
  env.flash = flash;

  // Lua: Sol girado em torno do eixo polar pela elongação (fase × 360°)
  const phase = state.moon && Number.isFinite(state.moon.phase) ? state.moon.phase : 0.5;
  env.moonPhase = phase;
  const ang = phase * Math.PI * 2;
  const cosA = Math.cos(ang);
  const sinA = Math.sin(ang);
  _v.copy(env.sunDir);
  _c.crossVectors(POLE, _v);
  const kd = POLE.dot(_v) * (1 - cosA);
  env.moonDir.set(
    _v.x * cosA + _c.x * sinA + POLE.x * kd,
    _v.y * cosA + _c.y * sinA + POLE.y * kd,
    _v.z * cosA + _c.z * sinA + POLE.z * kd
  ).normalize();
  env.moonEl = Math.asin(Math.max(-1, Math.min(1, env.moonDir.y))) / DEG;
  const moonFrac = 0.5 - 0.5 * cosA;
  env.moonLight = moonFrac * smoothstep(-2, 12, env.moonEl);

  // luz direta do Sol
  let i = 0;
  while (i < SUN_KEYS.length - 2 && elDeg > SUN_KEYS[i + 1]) i++;
  const f = clamp01((elDeg - SUN_KEYS[i]) / (SUN_KEYS[i + 1] - SUN_KEYS[i]));
  let sunI = lerp(SUN_INT[i], SUN_INT[i + 1], f);
  const ca = SUN_COL[i];
  const cb = SUN_COL[i + 1];
  let r = lerp(ca[0], cb[0], f);
  let g = lerp(ca[1], cb[1], f);
  let b = lerp(ca[2], cb[2], f);
  env.sunTint.setRGB(r, g, b);
  // nuvens: menos luz direta e mais neutra
  const cov = Math.pow(env.cover, 1.4);
  sunI *= (1 - 0.9 * cov) * (1 - 0.55 * env.rain) * (1 - 0.35 * env.storm);
  const lum = 0.3 * r + 0.59 * g + 0.11 * b;
  r = lerp(r, lum * 0.95, cov * 0.8);
  g = lerp(g, lum * 0.98, cov * 0.8);
  b = lerp(b, lum * 1.06, cov * 0.8);

  const moonI = 0.34 * env.moonLight * env.night * (1 - 0.75 * env.cover);
  if (sunI > 0.002 || moonI <= 0.0005) {
    env.lightIsMoon = false;
    env.lightIntensity = sunI;
    env.lightColor.setRGB(r * sunI, g * sunI, b * sunI);
    if (sunI > 0.002 || env.sunDir.y > 0) env.lightDir.copy(env.sunDir);
    env.shadowStrength = smoothstep(0.2, 5, elDeg) * (1 - 0.5 * cov);
  } else {
    env.lightIsMoon = true;
    env.lightIntensity = moonI;
    env.lightColor.setRGB(MOON_COLOR[0] * moonI, MOON_COLOR[1] * moonI, MOON_COLOR[2] * moonI);
    env.lightDir.copy(env.moonDir);
    env.shadowStrength = 0.85 * smoothstep(2, 14, env.moonEl);
  }
  // nunca rasante demais
  const minY = Math.sin(MIN_LIGHT_EL);
  if (env.lightDir.y < minY) {
    const h = Math.hypot(env.lightDir.x, env.lightDir.z) || 1;
    const k = Math.cos(MIN_LIGHT_EL) / h;
    env.lightDir.set(env.lightDir.x * k, minY, env.lightDir.z * k);
  }

  uniforms.uSunDir.value.copy(env.sunDir);
  uniforms.uLightDir.value.copy(env.lightDir);
  uniforms.uLightColor.value.copy(env.lightColor);
  uniforms.uDay.value = env.day;
  uniforms.uNight.value = env.night;
  uniforms.uLights.value = env.lights;
  uniforms.uFlash.value = env.flash;
  uniforms.uWet.value = env.wet;
  uniforms.uShare.value = env.share;
  uniforms.uGrey.value = env.grey;
  uniforms.uClay.value = env.clay;
}

/**
 * @param {{ scene: THREE.Scene, renderer: THREE.WebGLRenderer, tierCfg: object }} deps
 */
export function createLighting({ scene, renderer, tierCfg }) {
  const hemi = new THREE.HemisphereLight(0xffffff, 0x808080, 1);
  hemi.name = "hero-hemi";
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.name = "hero-sun";
  sun.castShadow = true;
  let mapSize = tierCfg.shadowMapSize || 2048;
  sun.shadow.mapSize.set(mapSize, mapSize);
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 2.2;
  // "Luz do céu" vinda de cima e da frente-esquerda do lote, com sombra larga e macia. Faz o papel de oclusão
  // de ambiente: garagem, vãos sob a laje em balanço e recuos ficam mais escuros a qualquer hora, mesmo quando o
  // Sol está atrás da casa. A direção é fixa no lote, então este shadow map só é refeito se a geometria mudar.
  const fill = new THREE.DirectionalLight(0xffffff, 1);
  fill.name = "hero-fill";
  fill.castShadow = true;
  const fillMap = tierCfg.detail >= 1 ? 512 : 256;
  fill.shadow.mapSize.set(fillMap, fillMap);
  fill.shadow.autoUpdate = false;
  fill.shadow.needsUpdate = true;
  fill.shadow.bias = -0.0006;
  fill.shadow.normalBias = 0.12;
  fill.shadow.radius = 3;
  scene.add(hemi, sun, sun.target, fill, fill.target);

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = tierCfg.shadowSoft ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const centre = new THREE.Vector3(0, 2, 0);
  let radius = 16;
  const lastDir = new THREE.Vector3(0, 0, 0);
  let lastIsMoon = false;
  let pending = true;
  const refreshCos = Math.cos((tierCfg.shadowRefreshDeg || 0.25) * DEG);
  const replayCos = Math.cos(0.03 * DEG);
  const sky = new THREE.Color();
  const ground = new THREE.Color();
  const fillDir = new THREE.Vector3(-0.38, 0.72, 0.58).normalize();

  function place(dir) {
    sun.position.copy(centre).addScaledVector(dir, radius + 12);
    sun.target.position.copy(centre);
    sun.target.updateMatrixWorld();
    sun.updateMatrixWorld();
  }

  return {
    sun,
    hemi,
    fill,
    /** Ajusta o frustum da sombra à esfera que envolve o lote. */
    fit(sphereCentre, sphereRadius, frontDir, rightDir) {
      centre.copy(sphereCentre);
      radius = Math.max(4, sphereRadius);
      if (frontDir && rightDir) {
        fillDir.set(0, 0.74, 0).addScaledVector(frontDir, 0.56).addScaledVector(rightDir, -0.38).normalize();
      }
      const fc = fill.shadow.camera;
      fc.left = -radius;
      fc.right = radius;
      fc.top = radius;
      fc.bottom = -radius;
      fc.near = 2;
      fc.far = radius * 2 + 24;
      fc.updateProjectionMatrix();
      fill.position.copy(centre).addScaledVector(fillDir, radius + 12);
      fill.target.position.copy(centre);
      fill.target.updateMatrixWorld();
      fill.updateMatrixWorld();
      fill.shadow.normalBias = Math.min(0.3, Math.max(0.06, ((radius * 2) / fillMap) * 1.6));
      fill.shadow.needsUpdate = true;
      const cam = sun.shadow.camera;
      cam.left = -radius;
      cam.right = radius;
      cam.top = radius;
      cam.bottom = -radius;
      cam.near = 2;
      cam.far = radius * 2 + 24;
      cam.updateProjectionMatrix();
      // normalBias proporcional ao texel para não descolar nem listrar
      sun.shadow.normalBias = Math.min(0.08, Math.max(0.02, ((radius * 2) / mapSize) * 2.2));
      pending = true;
    },
    requestShadowUpdate() {
      pending = true;
      fill.shadow.needsUpdate = true;
    },
    setShadowMapSize(size) {
      if (size === mapSize) return;
      mapSize = size;
      sun.shadow.mapSize.set(size, size);
      if (sun.shadow.map) {
        sun.shadow.map.dispose();
        sun.shadow.map = null;
      }
      pending = true;
      fill.shadow.needsUpdate = true;
    },
    /**
     * Aplica a atmosfera às luzes. `replay`: o cursor está sendo arrastado, então a sombra acompanha cada passo.
     * @returns {boolean} true quando o shadow map será refeito neste quadro
     */
    apply(env, replay) {
      sun.color.copy(env.lightColor);
      sun.intensity = 1;
      if (sun.shadow.intensity !== undefined) sun.shadow.intensity = env.shadowStrength;

      // preenchimento: o céu ilumina de cima, o chão rebate de baixo
      const hasEnv = !!scene.environment;
      const amb = hasEnv ? 0.3 : 0.95;
      sky.copy(env.skyZenith).lerp(env.skyHorizon, 0.55);
      const lum = 0.2126 * sky.r + 0.7152 * sky.g + 0.0722 * sky.b;
      sky.r += (lum - sky.r) * 0.4;
      sky.g += (lum - sky.g) * 0.4;
      sky.b += (lum - sky.b) * 0.4;
      // hora dourada: o Sol é quente e baixo; a sombra fica fria (céu azul de cima) e um pouco mais funda,
      // senão a casa inteira vira um bege chapado sem contraste
      const warm = env.golden * (1 - env.cover);
      sky.r *= 1 - 0.14 * warm;
      sky.g *= 1 - 0.04 * warm;
      sky.b *= 1 + 0.16 * warm;
      sky.multiplyScalar(1 - 0.32 * warm);
      // noite estilizada: um azul que deixa ler os volumes sem apagar os LEDs
      const nightFill = env.night * (0.14 + 0.08 * env.moonLight);
      sky.r += 0.42 * nightFill;
      sky.g += 0.56 * nightFill;
      sky.b += 1.0 * nightFill;
      // luz do céu com sombra (ver acima): mais forte quando o Sol direto falta
      fill.color.copy(sky).multiplyScalar(1.15 + 0.35 * env.cover + 0.6 * env.night);
      sky.multiplyScalar(amb);
      const bounce = Math.max(0, env.lightDir.y) * 0.16;
      ground.copy(env.lightColor).multiplyScalar(bounce);
      ground.r = (ground.r + sky.r * 0.5) * 0.62;
      ground.g = (ground.g + sky.g * 0.5) * 0.6;
      ground.b = (ground.b + sky.b * 0.5) * 0.52;
      const flash = 1 + 2.2 * env.flash;
      hemi.color.copy(sky).multiplyScalar(flash);
      hemi.groundColor.copy(ground).multiplyScalar(flash);
      hemi.intensity = 1;
      env.ambient.copy(sky);
      fill.color.multiplyScalar(flash);
      scene.environmentIntensity = 0.36 * (1 - 0.35 * warm) + 1.2 * env.flash;

      const dot = lastDir.dot(env.lightDir);
      const moved = dot < (replay ? replayCos : refreshCos) || lastIsMoon !== env.lightIsMoon;
      // a luz só muda de lugar junto com o shadow map (a matriz da sombra é calculada no render dele)
      if (pending || moved) {
        place(env.lightDir);
        lastDir.copy(env.lightDir);
        lastIsMoon = env.lightIsMoon;
        pending = false;
        renderer.shadowMap.needsUpdate = true;
        return true;
      }
      if (fill.shadow.needsUpdate) renderer.shadowMap.needsUpdate = true;
      return false;
    },
    dispose() {
      scene.remove(hemi, sun, sun.target, fill, fill.target);
      fill.dispose();
      if (sun.shadow.map) sun.shadow.map.dispose();
      if (fill.shadow.map) fill.shadow.map.dispose();
      sun.dispose();
      hemi.dispose();
    },
  };
}
