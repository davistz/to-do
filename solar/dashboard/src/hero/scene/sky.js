// Céu do herói: pano de fundo em "carta celeste" + ambiente (PMREM) para os materiais PBR.
//
// Por que carta e não uma cúpula comum: a câmera olha ~25° para baixo com lente estreita, então o céu de
// verdade (acima do horizonte) nunca entraria no quadro. O fundo é desenhado em espaço de tela como uma carta
// azimute x elevação: o horizonte passa atrás da ilha (a ~30% da altura), o azimute acompanha a órbita da câmera
// e o Sol / a Lua aparecem no azimute e na elevação reais. Assim "Sol à esquerda no quadro" combina com
// "sombras caindo para a direita". A luz e os reflexos (cubo de ambiente) usam as direções verdadeiras.
import * as THREE from "three";
import { GLSL_NOISE, GLSL_DITHER, clamp01, lerp, smoothstep, wrapDeg } from "./materials.js";

const DEG = Math.PI / 180;

/** Meia altura da carta em graus (o quadro cobre 2 x isto de elevação). */
const CHART_HALF = 48;
/** Maior meia largura de azimute mostrada (em telas muito largas a carta é comprimida na horizontal). */
const CHART_MAX_AZ = 115;

// Paletas por elevação do Sol (graus). Cores em sRGB; `gain` multiplica depois de converter para linear.
const KEYS = [-18, -9, -3.5, -0.5, 4, 10, 25, 60];
const CLEAR = {
  zenith: ["#081230", "#13285c", "#3a63a6", "#4d7abf", "#4580cb", "#3b84d8", "#2b7dd9", "#2272d6"],
  horizon: ["#17285a", "#33508e", "#9cb2d8", "#d2c7d8", "#f6c48c", "#f3d1a2", "#b9dcf5", "#a9d5f5"],
  glow: ["#18244c", "#57508c", "#eba088", "#ff8f48", "#ffa648", "#ffbc66", "#e9f4fc", "#dbeefb"],
  below: ["#0a1330", "#172b5e", "#3a5891", "#6880b4", "#ac9ab2", "#b8adbd", "#9dc8ec", "#94c3ec"],
  gain: [1.0, 1.0, 1.0, 1.05, 1.12, 1.18, 1.22, 1.22],
};
const OVERCAST = {
  zenith: ["#0a1022", "#182442", "#465c86", "#586c90", "#637590", "#6a7b93", "#6f7f96", "#738399"],
  horizon: ["#151d33", "#2b3a5d", "#7c94b9", "#94a4bd", "#a8b3c0", "#b8c0c8", "#c2c9cf", "#c9cfd4"],
};
/** Quanto do brilho quente do lado do Sol entra no horizonte, por elevação. */
const GLOW_AMT = [0.12, 0.4, 0.85, 1.0, 0.98, 0.92, 0.3, 0.15];
/** Faixa rosada do lado oposto ao Sol no crepúsculo ("cinturão de Vênus"). */
const ANTI_COLOR = new THREE.Color("#c99aa8");

function buildTable(hexes) {
  return hexes.map((h) => new THREE.Color(h));
}
const T_CLEAR = {
  zenith: buildTable(CLEAR.zenith),
  horizon: buildTable(CLEAR.horizon),
  glow: buildTable(CLEAR.glow),
  below: buildTable(CLEAR.below),
};
const T_OVER = { zenith: buildTable(OVERCAST.zenith), horizon: buildTable(OVERCAST.horizon) };

/** Posição fracionária de `el` na lista de chaves: devolve índice inteiro em _ki e fração em _kf. */
let _ki = 0;
let _kf = 0;
function locate(el) {
  if (el <= KEYS[0]) {
    _ki = 0;
    _kf = 0;
    return;
  }
  const last = KEYS.length - 1;
  if (el >= KEYS[last]) {
    _ki = last - 1;
    _kf = 1;
    return;
  }
  for (let i = 0; i < last; i++) {
    if (el < KEYS[i + 1]) {
      _ki = i;
      _kf = (el - KEYS[i]) / (KEYS[i + 1] - KEYS[i]);
      return;
    }
  }
}
function sampleColor(table, out) {
  return out.copy(table[_ki]).lerp(table[_ki + 1], _kf);
}
function sampleNumber(list) {
  return lerp(list[_ki], list[_ki + 1], _kf);
}

const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vNdc;
void main() {
  vNdc = position.xy;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`;

const SKY_FRAG = /* glsl */ `
uniform vec4 uChart;      // x: meia altura (graus), y: elevação no centro, z: compressão horizontal, w: aspecto
uniform float uViewAz;    // azimute de bússola para onde a câmera olha (graus)
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform vec3 uBelow;
uniform vec3 uAnti;
uniform float uGlowAmt;
uniform float uAntiAmt;
uniform vec3 uSunPos;     // xy em graus de tela, z = visibilidade do disco
uniform vec3 uSunColor;   // cor HDR do disco
uniform float uSunHalo;
uniform float uSunAz;     // azimute do Sol relativo à câmera (graus)
uniform vec3 uMoonPos;    // xy em graus de tela, z = visibilidade
uniform vec3 uMoonColor;
uniform float uMoonPhase;
uniform float uStars;
uniform float uStarThresh;
uniform float uPx;        // graus por pixel CSS
uniform float uTime;
uniform float uCover;
uniform float uFlash;
uniform float uDeck;      // contraste do mar de nuvens abaixo do horizonte
varying vec2 vNdc;
${GLSL_NOISE}
${GLSL_DITHER}

void main() {
  vec2 p = vec2(vNdc.x * uChart.w * uChart.x, vNdc.y * uChart.x);
  float az = p.x / uChart.z;
  float el = p.y + uChart.y;
  float azAbs = az + uViewAz;

  // degradê zênite -> horizonte
  float up = clamp(el / 74.0, 0.0, 1.0);
  vec3 col = mix(uHorizon, uZenith, pow(up, 0.6));

  // lado do Sol: horizonte quente; lado oposto: faixa rosada no crepúsculo
  float dAz = az - uSunAz;
  dAz = mod(dAz + 180.0, 360.0) - 180.0;
  float side = exp(-dAz * dAz / (68.0 * 68.0));
  float band = exp(-max(el, 0.0) / 12.0);
  col = mix(col, uGlow, uGlowAmt * side * band);
  float belt = exp(-pow((el - 9.0) / 7.0, 2.0));
  col = mix(col, uAnti, uAntiAmt * (1.0 - side) * belt);

  // céu encoberto: textura larga de estratos
  float strat = heroFbm(vec2(azAbs * 0.045, el * 0.085) + vec2(uTime * 0.0035, 0.0));
  col *= 1.0 + (strat - 0.5) * 0.42 * uCover * smoothstep(-2.0, 12.0, el);

  // estrelas
  if (uStars > 0.004) {
    vec2 g = vec2(mod(azAbs, 360.0), el + 40.0) * 0.46;
    vec2 cell = floor(g);
    vec2 f = fract(g);
    float h = heroHash(cell);
    float mag = pow(heroHash(cell + 91.1), 5.0);
    vec2 sp = 0.18 + 0.64 * vec2(heroHash(cell + 17.3), heroHash(cell + 41.7));
    float r = (0.75 + 1.5 * mag) * uPx * 0.46;
    float s = 1.0 - smoothstep(r * 0.3, r, length(f - sp));
    float tw = 0.78 + 0.22 * sin(uTime * (1.4 + 4.0 * h) + h * 60.0);
    vec3 tint = mix(vec3(0.78, 0.87, 1.0), vec3(1.0, 0.9, 0.76), heroHash(cell + 5.5));
    col += tint * s * step(uStarThresh, h) * (0.3 + 2.6 * mag) * tw * uStars * smoothstep(-1.0, 9.0, el);
  }

  // abaixo do horizonte: névoa de altitude e um mar de nuvens discreto, em perspectiva
  if (el < 0.0) {
    float dn = clamp(-el / 30.0, 0.0, 1.0);
    vec3 low = mix(col, uBelow, pow(dn, 0.75));
    float tn = tan(min(-el, 60.0) * 0.0174533);
    float a = azAbs * 0.0174533;
    vec2 uv = vec2(sin(a), cos(a)) * (0.55 / max(tn, 0.03));
    float deck = heroFbm(uv * 1.7 + vec2(uTime * 0.004, 0.0));
    float fade = smoothstep(0.02, 0.22, tn) * (1.0 - 0.5 * dn);
    vec3 lit = mix(uHorizon, uGlow, uGlowAmt * side * 0.7) * 1.06;
    low = mix(low, lit, smoothstep(0.42, 0.78, deck) * fade * uDeck);
    low *= 1.0 - 0.12 * (1.0 - smoothstep(0.25, 0.55, deck)) * fade * uDeck;
    col = low;
  }
  // linha de bruma clara exatamente no horizonte
  col += uHorizon * 0.1 * exp(-abs(el) / 2.2);

  float aboveHorizon = smoothstep(-1.4, 0.4, el);

  // Lua (fase por terminador numa esfera)
  if (uMoonPos.z > 0.002) {
    float mr = 2.3;
    vec2 mp = (p - uMoonPos.xy) / mr;
    float md = length(mp);
    if (md < 7.0) {
      float aa = uPx / mr;
      float disc = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, md);
      vec3 n = vec3(mp, sqrt(max(1.0 - md * md, 0.0)));
      float ph = uMoonPhase * 6.2831853;
      vec3 l = normalize(vec3(sin(ph) * 0.96, sin(ph) * 0.28, -cos(ph)));
      float lit = smoothstep(-0.04, 0.14, dot(n, l));
      float maria = 0.86 + 0.14 * heroNoise(mp * 2.7 + 7.3) - 0.16 * smoothstep(0.5, 0.68, heroNoise(mp * 1.6 + 3.1));
      float illum = 0.5 - 0.5 * cos(ph);
      col += uMoonColor * (lit * maria + 0.02) * disc * uMoonPos.z * aboveHorizon;
      col += uMoonColor * illum * (0.07 * exp(-md * 0.85) + 0.015 * exp(-md * 0.3)) * uMoonPos.z * (1.0 - 0.7 * disc);
    }
  }

  // Sol: disco HDR (o bloom faz o resto) e halo
  {
    float d = length(p - uSunPos.xy);
    float rs = 1.85;
    float disc = 1.0 - smoothstep(rs - uPx, rs + uPx, d);
    col += uSunColor * disc * uSunPos.z * aboveHorizon;
    float halo = 0.05 * exp(-d / 3.2) + 0.012 * exp(-d / 11.0) + 0.003 * exp(-d / 34.0);
    col += uSunColor * halo * uSunHalo * mix(0.45, 1.0, aboveHorizon);
  }

  col += vec3(0.55, 0.62, 0.8) * uFlash * (0.35 + 0.65 * smoothstep(-10.0, 30.0, el));

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += heroDither(gl_FragCoord.xy);
}
`;

const ENV_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Ambiente em direções verdadeiras: céu acima, rebatida do chão abaixo, um lóbulo largo de Sol.
const ENV_FRAG = /* glsl */ `
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uSunDir;
uniform vec3 uSunGlow;
uniform vec4 uWarm; // rgb = brilho do horizonte do lado do Sol, a = quanto
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 sky = mix(uHorizon, uZenith, pow(max(d.y, 0.0), 0.55));
  // horizonte quente do lado do Sol (no nascer/pôr), como no pano de fundo
  vec2 dh = normalize(d.xz + vec2(1e-5));
  vec2 sh = normalize(uSunDir.xz + vec2(1e-5));
  float side = pow(max(dot(dh, sh), 0.0), 2.0);
  sky = mix(sky, uWarm.rgb, uWarm.a * side * exp(-max(d.y, 0.0) * 5.0));
  vec3 col = d.y >= 0.0 ? sky : mix(mix(sky, uGround, 0.55), uGround, smoothstep(0.0, -0.3, d.y));
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunGlow * (pow(sd, 8.0) * 0.08 + pow(sd, 96.0) * 1.6) * smoothstep(-0.12, 0.05, d.y);
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * @param {{ renderer: THREE.WebGLRenderer, scene: THREE.Scene, tierCfg: object, uniforms: object }} deps
 */
export function createSky({ renderer, scene, tierCfg, uniforms }) {
  // --- pano de fundo ---------------------------------------------------------------------------
  const tri = new THREE.BufferGeometry();
  tri.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const u = {
    uChart: { value: new THREE.Vector4(CHART_HALF, 20, 1, 1) },
    uViewAz: { value: 0 },
    uZenith: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uGlow: { value: new THREE.Color() },
    uBelow: { value: new THREE.Color() },
    uAnti: { value: new THREE.Color() },
    uGlowAmt: { value: 0 },
    uAntiAmt: { value: 0 },
    uSunPos: { value: new THREE.Vector3() },
    uSunColor: { value: new THREE.Color() },
    uSunHalo: { value: 1 },
    uSunAz: { value: 0 },
    uMoonPos: { value: new THREE.Vector3() },
    uMoonColor: { value: new THREE.Color(1.5, 1.7, 2.1) },
    uMoonPhase: { value: 0.5 },
    uStars: { value: 0 },
    uStarThresh: { value: 1 - 0.24 * Math.min(1.6, tierCfg.stars || 1) },
    uPx: { value: 0.2 },
    uTime: uniforms.uTime,
    uCover: { value: 0 },
    uFlash: uniforms.uFlash,
    uDeck: { value: 0.5 },
  };
  const material = new THREE.ShaderMaterial({
    name: "hero-sky",
    uniforms: u,
    vertexShader: FULLSCREEN_VERT,
    fragmentShader: SKY_FRAG,
    depthTest: false,
    depthWrite: false,
    fog: false,
  });
  const mesh = new THREE.Mesh(tri, material);
  mesh.name = "sky";
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  mesh.matrixAutoUpdate = false;
  scene.add(mesh);

  // --- ambiente para PBR -----------------------------------------------------------------------
  const halfFloat =
    renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float");
  const envEnabled = tierCfg.envMap !== false;
  const envU = {
    uZenith: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uGround: { value: new THREE.Color() },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunGlow: { value: new THREE.Color() },
    uWarm: { value: new THREE.Vector4() },
  };
  let envScene = null;
  let cubeRT = null;
  let cubeCam = null;
  let pmrem = null;
  let pmremRT = null;
  let envFailed = false;
  if (envEnabled) {
    envScene = new THREE.Scene();
    const dome = new THREE.Mesh(
      new THREE.IcosahedronGeometry(10, 3),
      new THREE.ShaderMaterial({
        name: "hero-env",
        uniforms: envU,
        vertexShader: ENV_VERT,
        fragmentShader: ENV_FRAG,
        side: THREE.BackSide,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      })
    );
    dome.frustumCulled = false;
    envScene.add(dome);
    cubeRT = new THREE.WebGLCubeRenderTarget(tierCfg.envSize || 64, {
      type: halfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
      generateMipmaps: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
    });
    cubeCam = new THREE.CubeCamera(0.5, 50, cubeRT);
    pmrem = new THREE.PMREMGenerator(renderer);
  }

  // assinatura do último ambiente gerado (para só regenerar quando muda de forma perceptível)
  const sig = new Float32Array(12);
  const sigNow = new Float32Array(12);
  let envValid = false;
  let envAge = 1e9;

  const chart = { half: CHART_HALF, centre: 20, kx: 1, aspect: 1, viewAz: 0, width: 1, height: 1 };
  const cZen = new THREE.Color();
  const cHor = new THREE.Color();
  const cGlow = new THREE.Color();
  const cBelow = new THREE.Color();
  const cTmp = new THREE.Color();
  const cTmp2 = new THREE.Color();
  const vTmp = new THREE.Vector3();
  const vFwd = new THREE.Vector3();
  const desaturate = (c, k) => {
    const l = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
    c.r += (l - c.r) * k;
    c.g += (l - c.g) * k;
    c.b += (l - c.b) * k;
    return c;
  };

  /** Paleta do céu para o estado atual; escreve env.skyZenith / env.skyHorizon (lineares, já com ganho). */
  function updatePalette(env) {
    const el = env.sunEl;
    locate(el);
    const gain = sampleNumber(CLEAR.gain);
    sampleColor(T_CLEAR.zenith, cZen);
    sampleColor(T_CLEAR.horizon, cHor);
    sampleColor(T_CLEAR.glow, cGlow);
    sampleColor(T_CLEAR.below, cBelow);
    const cover = clamp01(env.cover);
    // céu parcialmente nublado continua azul (as nuvens são do clouds.js); só o encoberto de verdade acinzenta
    const k = smoothstep(0.2, 0.92, cover);
    sampleColor(T_OVER.zenith, cTmp);
    sampleColor(T_OVER.horizon, cTmp2);
    cZen.lerp(cTmp, k);
    cBelow.lerp(cTmp, k * 0.85);
    cHor.lerp(cTmp2, k);
    cGlow.lerp(cTmp2, k * 0.9);
    // chuva e trovoada escurecem; a Lua cheia clareia um pouco a noite
    const rainK = clamp01(env.rain);
    const dark = (1 - 0.42 * rainK) * (1 - 0.36 * env.storm) * gain;
    // chuva puxa o cinza para um azul-ardósia (céu carregado, não leitoso)
    const slate = 0.1 * rainK + 0.08 * env.storm;
    cZen.r *= 1 - slate;
    cZen.b *= 1 + slate * 0.5;
    cHor.r *= 1 - slate * 0.8;
    cHor.b *= 1 + slate * 0.4;
    const moonLift = 1 + 0.55 * env.night * env.moonLight * (1 - cover);
    cZen.multiplyScalar(dark * moonLift);
    cHor.multiplyScalar(dark * moonLift);
    cGlow.multiplyScalar(dark);
    cBelow.multiplyScalar(dark * moonLift);
    env.skyZenith.copy(cZen);
    env.skyHorizon.copy(cHor);

    u.uZenith.value.copy(cZen);
    u.uHorizon.value.copy(cHor);
    u.uGlow.value.copy(cGlow);
    u.uBelow.value.copy(cBelow);
    u.uGlowAmt.value = sampleNumber(GLOW_AMT) * (1 - 0.85 * k);
    u.uAnti.value.copy(ANTI_COLOR).multiplyScalar(0.75);
    u.uAntiAmt.value = 0.5 * env.twilight * (1 - cover);
    u.uCover.value = cover;
    u.uDeck.value = 0.38 + 0.3 * cover;
    // estrelas só depois da hora azul (o crepúsculo da referência é um céu azul limpo, sem estrelas)
    u.uStars.value = (1 - smoothstep(-12, -6.5, el)) * Math.pow(1 - cover, 1.5) * (1 - 0.35 * env.moonLight);

    // disco: some atrás do encoberto; halo resiste um pouco mais
    const clear = Math.pow(1 - cover, 1.7);
    const discVis = smoothstep(-1.6, 0.6, el) * clear;
    u.uSunPos.value.z = discVis;
    const warm = env.sunTint;
    u.uSunColor.value.setRGB(warm.r, warm.g, warm.b).multiplyScalar(lerp(9, 26, smoothstep(0, 14, el)));
    u.uSunHalo.value = smoothstep(-5, 1.5, el) * (0.25 + 0.75 * clear) * (1 - 0.5 * env.rain) * (1 + 1.6 * env.golden);
    u.uMoonPhase.value = env.moonPhase;
  }

  /** Posiciona a carta conforme a câmera e projeta Sol e Lua nela. */
  function updateChart(env, camera, cssWidth, cssHeight, camElDeg) {
    camera.getWorldDirection(vFwd);
    const viewAz = Math.atan2(vFwd.x, -vFwd.z) / DEG;
    const aspect = cssWidth / Math.max(1, cssHeight);
    chart.aspect = aspect;
    chart.kx = Math.min(1, CHART_MAX_AZ / (aspect * CHART_HALF));
    chart.centre = Math.min(42, Math.max(6, 20 + (25 - camElDeg) * 0.6));
    chart.viewAz = viewAz;
    chart.width = cssWidth;
    chart.height = cssHeight;
    u.uChart.value.set(CHART_HALF, chart.centre, chart.kx, aspect);
    u.uViewAz.value = viewAz;
    u.uPx.value = (2 * CHART_HALF) / Math.max(1, cssHeight);

    const sunRel = wrapDeg(env.sunAz - viewAz);
    u.uSunAz.value = sunRel;
    u.uSunPos.value.x = sunRel * chart.kx;
    u.uSunPos.value.y = env.sunEl - chart.centre;

    const md = env.moonDir;
    const moonAz = Math.atan2(md.x, -md.z) / DEG;
    const moonEl = Math.asin(Math.max(-1, Math.min(1, md.y))) / DEG;
    u.uMoonPos.value.x = wrapDeg(moonAz - viewAz) * chart.kx;
    u.uMoonPos.value.y = moonEl - chart.centre;
    u.uMoonPos.value.z = smoothstep(-2, 2.5, moonEl) * (0.18 + 0.82 * env.night) * Math.pow(1 - clamp01(env.cover), 1.4);
  }

  /**
   * Regenera o cubo de ambiente quando a paleta mudou de forma perceptível.
   * @param {number} mode 0 = normal (no máximo a cada 0,3 s), 1 = replay (a cada 0,08 s), 2 = já (primeiro quadro, congelado)
   */
  function updateEnvironment(env, dt, mode) {
    if (!envEnabled || envFailed) return false;
    envAge += dt;
    // rebatida do chão: médio esverdeado/acinzentado iluminado pela luz direta e pelo céu
    const ld = Math.max(0, env.lightDir.y);
    cTmp.copy(env.lightColor).multiplyScalar(ld * 0.3).add(cTmp2.copy(cHor).multiplyScalar(0.45));
    cTmp.r *= 0.34;
    cTmp.g *= 0.36;
    cTmp.b *= 0.3;
    const sunGlowK = smoothstep(-4, 6, env.sunEl) * Math.pow(1 - clamp01(env.cover), 1.5);
    cTmp2.copy(env.sunTint).multiplyScalar(2.2 * sunGlowK);
    sigNow[0] = cZen.r; sigNow[1] = cZen.g; sigNow[2] = cZen.b;
    sigNow[3] = cHor.r; sigNow[4] = cHor.g; sigNow[5] = cHor.b;
    sigNow[6] = cTmp.r; sigNow[7] = cTmp.g; sigNow[8] = cTmp.b;
    sigNow[9] = env.sunDir.x * sunGlowK; sigNow[10] = env.sunDir.y * sunGlowK; sigNow[11] = env.sunDir.z * sunGlowK;
    let delta = 0;
    for (let i = 0; i < 12; i++) delta += Math.abs(sigNow[i] - sig[i]) * (i >= 9 ? 0.6 : 1);
    if (envValid) {
      if (mode === 2 ? delta < 0.004 : mode === 1 ? delta < 0.012 || envAge < 0.08 : delta < 0.035 || envAge < 0.3) return false;
    }
    try {
      // a luz ambiente usa o céu dessaturado: sombra fria, mas não azul-anil
      desaturate(envU.uZenith.value.copy(cZen), 0.5);
      desaturate(envU.uHorizon.value.copy(cHor), 0.35);
      const gw = u.uGlow.value;
      envU.uWarm.value.set(gw.r, gw.g, gw.b, u.uGlowAmt.value * 0.8);
      envU.uGround.value.copy(cTmp);
      envU.uSunDir.value.copy(env.sunDir);
      envU.uSunGlow.value.copy(cTmp2);
      cubeCam.update(renderer, envScene);
      pmremRT = pmrem.fromCubemap(cubeRT.texture, pmremRT);
      scene.environment = pmremRT.texture;
      sig.set(sigNow);
      envValid = true;
      envAge = 0;
      return true;
    } catch (err) {
      // sem ambiente: a luz hemisférica segura a cena (lighting.js compensa quando scene.environment é null)
      envFailed = true;
      scene.environment = null;
      console.warn("[hero] ambiente PBR indisponível:", err);
      return false;
    }
  }

  return {
    mesh,
    chart,
    get hasEnvironment() {
      return envEnabled && !envFailed && envValid;
    },
    updatePalette,
    updateChart,
    updateEnvironment,
    /** Depois de um webglcontextrestored o conteúdo dos alvos se perde. */
    invalidate() {
      envValid = false;
      envAge = 1e9;
    },
    /**
     * Ponto do mundo onde a direção celeste (azimute de bússola, elevação) aparece no pano de fundo agora.
     * @returns {THREE.Vector3} target
     */
    point(azDeg, elDeg, dist, camera, target) {
      const nx = (wrapDeg(azDeg - chart.viewAz) * chart.kx) / (chart.aspect * CHART_HALF);
      const ny = (elDeg - chart.centre) / CHART_HALF;
      vTmp.set(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize();
      return target.copy(camera.position).addScaledVector(vTmp, dist);
    },
    dispose() {
      scene.remove(mesh);
      tri.dispose();
      material.dispose();
      if (envScene) {
        envScene.children[0].geometry.dispose();
        envScene.children[0].material.dispose();
      }
      if (cubeRT) cubeRT.dispose();
      if (pmremRT) pmremRT.dispose();
      if (pmrem) pmrem.dispose();
      if (scene.environment && pmremRT && scene.environment === pmremRT.texture) scene.environment = null;
    },
  };
}
