// Horizonte: o pano de fundo discreto que "ancora" a ilha flutuante.
//   - bruma / mar de nuvens: um disco macio bem abaixo da ilha, com relevo falso iluminado pelo Sol. Como é 3D de
//     verdade, ganha paralaxe quando a câmera orbita (o céu do engine é uma carta em espaço de tela);
//   - brilho do mar a leste: uma faixa de cintilação logo abaixo do horizonte, no azimute do oceano (90°). Só
//     aparece quando a câmera olha para aquele lado (depende de house.orientationDeg e da órbita);
//   - tier high: alguns pássaros planando em volta durante o dia e vaga-lumes no jardim à noite.
// A bruma e o mar são desenhados logo depois do céu e antes de todo o resto (nada na cena fica abaixo deles),
// então não entram na ordenação de transparentes. Frequências e voltas fecham em 3600 s (laço de uTime).
import * as THREE from "three";
import { GLSL_NOISE, GLSL_DITHER, clamp01, hashSeed, mulberry32, smoothstep, wrapDeg } from "./materials.js";

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const loopFreq = (w) => (Math.max(1, Math.round((w * 3600) / TAU)) * TAU) / 3600;
/** Azimute (bússola) do oceano visto da cidade: o mar fica a leste. */
const OCEAN_AZ = 90;

const MIST_VERT = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;
const MIST_FRAG = /* glsl */ `
uniform vec3 uCentre;
uniform vec4 uMist;      // x = raio do disco, y = quantidade, z = contraste do relevo, w = oitavas extras (0/1)
uniform vec2 uDrift;
uniform vec2 uLightXZ;
uniform vec3 uLit;
uniform vec3 uShadeCol;
uniform float uFlash;
varying vec3 vWorld;
${GLSL_NOISE}
${GLSL_DITHER}
float mistField(vec2 p) {
  float n = heroNoise(p * 0.055 + uDrift) * 0.6 + heroNoise(p * 0.13 - uDrift * 1.7 + 5.2) * 0.4;
  if (uMist.w > 0.5) n = n * 0.82 + heroNoise(p * 0.34 + uDrift * 2.3) * 0.18;
  return n;
}
void main() {
  vec2 p = vWorld.xz - uCentre.xz;
  float d = length(p) / uMist.x;
  float n = mistField(p);
  // relevo falso: compara com o campo um passo na direção da luz
  float n2 = mistField(p + uLightXZ * 2.6);
  float relief = clamp((n - n2) * uMist.z + 0.5, 0.0, 1.0);
  float body = smoothstep(0.36, 0.7, n);
  // some para a borda do disco e um pouco no miolo (debaixo da ilha fica mais limpo, para a rocha ler)
  float fade = (1.0 - smoothstep(0.42, 1.0, d)) * mix(0.55, 1.0, smoothstep(0.0, 0.4, d));
  float a = body * fade * uMist.y;
  if (a < 0.003) discard;
  vec3 col = mix(uShadeCol, uLit, relief * 0.75 + 0.25 * body);
  col += vec3(0.5, 0.58, 0.8) * uFlash * 0.5;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += heroDither(gl_FragCoord.xy);
}
`;

const SEA_VERT = /* glsl */ `
uniform vec4 uRect; // x0, y0 (borda de baixo), x1, y1 (horizonte), em NDC
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(mix(uRect.x, uRect.z, uv.x), mix(uRect.y, uRect.w, uv.y), 1.0, 1.0);
}
`;
const SEA_FRAG = /* glsl */ `
uniform float uTime;
uniform vec3 uGlint;
uniform vec3 uTint;
uniform vec2 uSun; // x = posição da trilha do Sol/Lua na faixa (0..1), y = força da trilha
varying vec2 vUv;
${GLSL_NOISE}
void main() {
  float x = vUv.x * 2.0 - 1.0;
  float depth = 1.0 - vUv.y; // 0 no horizonte, 1 na borda de baixo
  float env = pow(max(1.0 - x * x, 0.0), 1.6) * smoothstep(0.0, 0.07, depth) * pow(1.0 - depth, 1.4);
  // ondas: riscos horizontais mais finos junto ao horizonte
  float k = mix(150.0, 34.0, depth);
  float s = heroNoise(vec2(vUv.x * 46.0 + uTime * 0.21, depth * k - uTime * 0.5));
  float glint = smoothstep(0.66, 0.92, s);
  float path = exp(-pow((vUv.x - uSun.x) * 7.5, 2.0)) * uSun.y;
  vec3 col = uTint * env * 0.5 + uGlint * glint * env * (0.5 + 2.4 * path);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const BIRD_VERT = /* glsl */ `
attribute vec4 aBird;  // x = fase na órbita 0..1, y = raio, z = altura, w = voltas por hora
attribute vec3 aWing;  // x = peso do bater de asa (0 corpo, 1 ponta), y = fase do bater, z = tamanho
uniform float uTime;
uniform vec3 uCentre;
uniform float uShow;
void main() {
  float ang = (aBird.x + uTime * aBird.w / 3600.0) * 6.2831853;
  vec3 radial = vec3(cos(ang), 0.0, sin(ang));
  vec3 tangent = vec3(-sin(ang), 0.0, cos(ang));
  float glide = sin(uTime * 0.350811 + aWing.y * 3.0);
  // bate as asas em rajadas e plana no intervalo
  float flap = sin(uTime * 9.59931 + aWing.y * 6.2831853) * smoothstep(-0.2, 0.5, glide);
  vec3 c = uCentre + radial * aBird.y + vec3(0.0, aBird.z + 0.5 * glide, 0.0);
  vec3 local = position * aWing.z * uShow;
  local.y += aWing.x * (0.42 * flap + 0.1) * aWing.z * uShow;
  vec3 world = c + tangent * local.z + radial * local.x + vec3(0.0, local.y, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`;
const BIRD_FRAG = /* glsl */ `
uniform vec3 uColor;
void main() {
  gl_FragColor = vec4(uColor, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const FLY_VERT = /* glsl */ `
attribute vec3 aBase;   // centro do voo
attribute vec4 aFreq;   // frequências (rad/s) de x, y, z e do piscar
attribute vec4 aPhase;  // fases
uniform float uTime;
uniform float uShow;
varying vec2 vUv;
varying float vBlink;
void main() {
  vUv = uv;
  vec3 p = aBase + vec3(
    sin(uTime * aFreq.x + aPhase.x) * 0.55 + sin(uTime * aFreq.z * 2.0 + aPhase.y) * 0.18,
    sin(uTime * aFreq.y + aPhase.y) * 0.22,
    cos(uTime * aFreq.z + aPhase.z) * 0.55 + sin(uTime * aFreq.x * 2.0 + aPhase.w) * 0.18);
  float b = sin(uTime * aFreq.w + aPhase.w);
  vBlink = smoothstep(0.1, 0.9, b) * uShow;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float size = 0.085 * (0.5 + 0.5 * vBlink);
  mv.xy += (uv - 0.5) * size;
  if (vBlink < 0.004) mv.z = 1.0e4;
  gl_Position = projectionMatrix * mv;
}
`;
const FLY_FRAG = /* glsl */ `
uniform vec3 uColor;
varying vec2 vUv;
varying float vBlink;
void main() {
  float r = length(vUv * 2.0 - 1.0);
  float core = 1.0 - smoothstep(0.0, 0.3, r);
  float halo = pow(max(1.0 - r, 0.0), 2.4);
  float a = (core * 1.6 + halo * 0.5) * vBlink;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uColor * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/**
 * @param {object} ctx contexto dos builders (ver index.js)
 * @returns {{ object: THREE.Group, update: Function, dispose: Function }}
 */
export function buildHorizon(ctx) {
  const { anchors, uniforms } = ctx;
  const tierCfg = ctx.tierCfg || {};
  const detail = isNum(tierCfg.detail) ? tierCfg.detail : 1;
  const group = new THREE.Group();
  group.name = "horizon";
  const rng = ctx.makeRng ? ctx.makeRng("horizon") : mulberry32(hashSeed(ctx.seed || 1, "horizon"));
  const R = Math.max(8, isNum(anchors.islandRadius) ? anchors.islandRadius : 15);
  const centre = new THREE.Vector3();
  if (ctx.lot && ctx.lot.centre) centre.copy(ctx.lot.centre);
  const disposables = [];

  // --- bruma / mar de nuvens ---------------------------------------------------------------------
  const MIST_Y = -21;
  const mistR = R * 2.5;
  const mistGeo = new THREE.CircleGeometry(mistR, detail === 0 ? 20 : 36);
  mistGeo.rotateX(-Math.PI / 2);
  const MU = {
    uCentre: { value: centre },
    uMist: { value: new THREE.Vector4(mistR, 0.6, 2.4, detail >= 1 ? 1 : 0) },
    uDrift: { value: new THREE.Vector2() },
    uLightXZ: { value: new THREE.Vector2(1, 0) },
    uLit: { value: new THREE.Color(1, 1, 1) },
    uShadeCol: { value: new THREE.Color(0.6, 0.7, 0.85) },
    uFlash: uniforms.uFlash,
  };
  const mistMat = new THREE.ShaderMaterial({
    name: "hero-mist",
    uniforms: MU,
    vertexShader: MIST_VERT,
    fragmentShader: MIST_FRAG,
    // "opaco" de propósito: entra na fila dos opacos logo depois do céu (renderOrder), mas mistura por alfa
    transparent: false,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
    depthTest: false,
    depthWrite: false,
    fog: false,
  });
  const mist = new THREE.Mesh(mistGeo, mistMat);
  mist.name = "horizon-mist";
  mist.position.set(centre.x, centre.y + MIST_Y, centre.z);
  mist.renderOrder = -990;
  mist.frustumCulled = false;
  group.add(mist);
  disposables.push(mistGeo, mistMat);

  // --- brilho do mar a leste ---------------------------------------------------------------------
  const seaGeo = new THREE.BufferGeometry();
  seaGeo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], 3));
  seaGeo.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  seaGeo.setIndex([0, 1, 2, 0, 2, 3]);
  const SU = {
    uRect: { value: new THREE.Vector4(-1, -1, 1, 0) },
    uTime: uniforms.uTime,
    uGlint: { value: new THREE.Color(1, 1, 1) },
    uTint: { value: new THREE.Color(0.1, 0.2, 0.3) },
    uSun: { value: new THREE.Vector2(0.5, 0) },
  };
  const seaMat = new THREE.ShaderMaterial({
    name: "hero-sea",
    uniforms: SU,
    vertexShader: SEA_VERT,
    fragmentShader: SEA_FRAG,
    transparent: false,
    blending: THREE.AdditiveBlending,
    depthTest: false,
    depthWrite: false,
    fog: false,
  });
  const sea = new THREE.Mesh(seaGeo, seaMat);
  sea.name = "horizon-sea";
  sea.renderOrder = -995; // depois do céu, antes da bruma
  sea.frustumCulled = false;
  sea.visible = false;
  group.add(sea);
  disposables.push(seaGeo, seaMat);

  // --- pássaros (high) ---------------------------------------------------------------------------
  let birds = null;
  let BU = null;
  if (detail >= 2) {
    const n = 5;
    const pos = [];
    const aBird = [];
    const aWing = [];
    const phase0 = rng();
    const turns = 58 + Math.floor(rng() * 12); // voltas por hora (inteiro)
    const radius = R * 1.55;
    const height = 9.5 + 2 * rng();
    for (let i = 0; i < n; i++) {
      // formação em V frouxa
      const rank = Math.ceil(i / 2);
      const sideSign = i % 2 === 0 ? 1 : -1;
      const ph = phase0 - (rank * 0.9 + rng() * 0.3) / (TAU * radius);
      const r = radius + sideSign * rank * 0.75 + (rng() - 0.5) * 0.3;
      const h = height + (rng() - 0.5) * 0.5 - rank * 0.12;
      const size = 0.85 + 0.3 * rng();
      const wp = rng();
      const v = (x, y, z, w) => {
        pos.push(x, y, z);
        aBird.push(ph, r, h, turns);
        aWing.push(w, wp, size);
      };
      // asas (x = envergadura, z = para a frente): dois triângulos por asa, dobrados no "cotovelo"
      for (const sgn of [-1, 1]) {
        v(0, 0, 0.12, 0); v(sgn * 0.3, 0, 0.02, 0.45); v(0, 0, -0.1, 0);
        v(sgn * 0.3, 0, 0.02, 0.45); v(sgn * 0.62, 0, -0.1, 1); v(0, 0, -0.1, 0);
      }
      // corpo e cauda
      v(0, 0.01, 0.2, 0); v(0.035, 0.01, -0.02, 0); v(-0.035, 0.01, -0.02, 0);
      v(0.035, 0.01, -0.02, 0); v(0, 0.01, -0.24, 0); v(-0.035, 0.01, -0.02, 0);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("aBird", new THREE.Float32BufferAttribute(aBird, 4));
    geo.setAttribute("aWing", new THREE.Float32BufferAttribute(aWing, 3));
    BU = { uTime: uniforms.uTime, uCentre: { value: centre }, uShow: { value: 0 }, uColor: { value: new THREE.Color(0.05, 0.055, 0.07) } };
    const mat = new THREE.ShaderMaterial({ name: "hero-birds", uniforms: BU, vertexShader: BIRD_VERT, fragmentShader: BIRD_FRAG, side: THREE.DoubleSide, fog: false });
    birds = new THREE.Mesh(geo, mat);
    birds.name = "horizon-birds";
    birds.frustumCulled = false;
    birds.visible = false;
    group.add(birds);
    disposables.push(geo, mat);
  }

  // --- vaga-lumes (high) -------------------------------------------------------------------------
  let flies = null;
  let FU = null;
  if (detail >= 2) {
    const n = 18;
    const spots = [];
    if (anchors.palm && isNum(anchors.palm.x)) spots.push([anchors.palm.x, anchors.palm.z, 1.9]);
    if (Array.isArray(anchors.bushes)) for (const b of anchors.bushes) if (b && isNum(b.x)) spots.push([b.x, b.z, 0.8]);
    if (anchors.coinTray && anchors.coinTray.isVector3) spots.push([anchors.coinTray.x, anchors.coinTray.z, 1.2]);
    if (!spots.length) spots.push([centre.x, centre.z, 3]);
    const groundY = isNum(anchors.groundY) ? anchors.groundY : 0;
    const aBase = new Float32Array(n * 3);
    const aFreq = new Float32Array(n * 4);
    const aPhase = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const s = spots[i % spots.length];
      const a = rng() * TAU;
      const d = Math.sqrt(rng()) * s[2];
      aBase.set([s[0] + Math.cos(a) * d, groundY + 0.35 + 1.3 * rng() * rng(), s[1] + Math.sin(a) * d], i * 3);
      aFreq.set([loopFreq(0.25 + 0.3 * rng()), loopFreq(0.4 + 0.5 * rng()), loopFreq(0.22 + 0.3 * rng()), loopFreq(0.7 + 0.9 * rng())], i * 4);
      aPhase.set([rng() * TAU, rng() * TAU, rng() * TAU, rng() * TAU], i * 4);
    }
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.setAttribute("aBase", new THREE.InstancedBufferAttribute(aBase, 3));
    geo.setAttribute("aFreq", new THREE.InstancedBufferAttribute(aFreq, 4));
    geo.setAttribute("aPhase", new THREE.InstancedBufferAttribute(aPhase, 4));
    geo.instanceCount = n;
    FU = { uTime: uniforms.uTime, uShow: { value: 0 }, uColor: { value: new THREE.Color(2.6, 3.6, 0.9) } };
    const mat = new THREE.ShaderMaterial({
      name: "hero-fireflies",
      uniforms: FU,
      vertexShader: FLY_VERT,
      fragmentShader: FLY_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    flies = new THREE.Mesh(geo, mat);
    flies.name = "horizon-fireflies";
    flies.frustumCulled = false;
    flies.visible = false;
    flies.renderOrder = 4;
    group.add(flies);
    disposables.push(geo, mat);
  }

  const sky = new THREE.Color();
  const fwd = new THREE.Vector3();
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  // deriva circular (raio grande): parece reta, e o laço de 3600 s fecha
  const DRIFT_W = TAU / 3600;
  const DRIFT_R = 9;

  return {
    object: group,
    update(state, t, dt) {
      const env = ctx.env;
      if (!env) return;
      const cover = env.cover;

      // --- bruma ---
      sky.copy(env.skyZenith).lerp(env.skyHorizon, 0.62);
      const l = 0.2126 * sky.r + 0.7152 * sky.g + 0.0722 * sky.b;
      sky.r += (l - sky.r) * 0.35;
      sky.g += (l - sky.g) * 0.35;
      sky.b += (l - sky.b) * 0.35;
      const lc = env.lightColor;
      const dim = 1 - 0.35 * env.rain - 0.2 * env.storm;
      const nf = 0.035 * env.night;
      MU.uLit.value.setRGB(
        (lc.r * 0.2 + sky.r * 0.72 + env.skyHorizon.r * 0.3) * dim + nf * 0.6,
        (lc.g * 0.2 + sky.g * 0.72 + env.skyHorizon.g * 0.3) * dim + nf * 0.75,
        (lc.b * 0.2 + sky.b * 0.72 + env.skyHorizon.b * 0.3) * dim + nf
      );
      MU.uShadeCol.value.setRGB(sky.r * 0.74 * dim, sky.g * 0.76 * dim, sky.b * 0.8 * dim);
      MU.uMist.value.y = 0.5 + 0.3 * cover + 0.15 * env.fog;
      MU.uMist.value.z = 2.2 * (0.35 + 0.65 * clamp01(env.shadowStrength));
      const lx = env.lightDir.x;
      const lz = env.lightDir.z;
      const ll = Math.hypot(lx, lz) || 1;
      MU.uLightXZ.value.set(lx / ll, lz / ll);
      MU.uDrift.value.set(Math.cos(t * DRIFT_W) * DRIFT_R, Math.sin(t * DRIFT_W) * DRIFT_R);

      // --- mar a leste: faixa em espaço de tela, logo abaixo do horizonte da carta do céu ---
      const cam = ctx.camera;
      let seaOn = false;
      const moon = env.night * env.moonLight;
      const power = (0.2 * env.day + 0.12 * moon) * (1 - 0.75 * cover) * (1 - env.rain);
      if (cam && ctx.skyPoint && power > 0.004) {
        cam.getWorldDirection(fwd);
        const viewAz = Math.atan2(fwd.x, -fwd.z) / DEG;
        const rel = wrapDeg(OCEAN_AZ - viewAz);
        if (Math.abs(rel) < 150) {
          ctx.skyPoint(viewAz, 0, 100, p0).project(cam);
          ctx.skyPoint(viewAz + 10, 0, 100, p1).project(cam);
          ctx.skyPoint(viewAz, -8, 100, p2).project(cam);
          const perDegX = (p1.x - p0.x) / 10;
          const perDegY = (p0.y - p2.y) / 8;
          const half = 62;
          const cx = p0.x + rel * perDegX;
          if (perDegX > 1e-5 && perDegY > 1e-5 && cx - half * perDegX < 1 && cx + half * perDegX > -1) {
            SU.uRect.value.set(cx - half * perDegX, p0.y - 7.5 * perDegY, cx + half * perDegX, p0.y - 0.15 * perDegY);
            // trilha de luz sob o Sol (ou a Lua) quando ele está do lado do mar
            const lightAz = env.lightIsMoon ? Math.atan2(env.moonDir.x, -env.moonDir.z) / DEG : env.sunAz;
            const dAz = wrapDeg(lightAz - OCEAN_AZ);
            const lightEl = env.lightIsMoon ? env.moonEl : env.sunEl;
            SU.uSun.value.set(0.5 + dAz / (2 * half), smoothstep(-2, 6, lightEl) * (1 - smoothstep(35, 70, lightEl)));
            SU.uGlint.value.setRGB(lc.r * 0.3 * power + 0.2 * power, lc.g * 0.3 * power + 0.22 * power, lc.b * 0.3 * power + 0.26 * power);
            SU.uTint.value.setRGB(0.05 * power, 0.22 * power, 0.34 * power);
            seaOn = true;
          }
        }
      }
      sea.visible = seaOn;

      // --- pássaros: só de dia, sem chuva ---
      if (birds) {
        const show = smoothstep(0.35, 0.8, env.day) * (1 - smoothstep(0.02, 0.2, env.rain)) * (1 - env.storm);
        BU.uShow.value = show;
        birds.visible = show > 0.01;
        const k = 0.05 + 0.05 * env.day;
        BU.uColor.value.setRGB(sky.r * k + 0.012, sky.g * k + 0.013, sky.b * k + 0.016);
      }
      // --- vaga-lumes: só à noite, sem chuva ---
      if (flies) {
        const show = env.night * (1 - smoothstep(0.02, 0.2, env.rain));
        FU.uShow.value = show;
        flies.visible = show > 0.01;
      }
    },
    dispose() {
      for (const d of disposables) d.dispose();
    },
  };
}
