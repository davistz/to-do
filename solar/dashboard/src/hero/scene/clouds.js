// Nuvens: cúmulos estilizados no céu da maquete. Cada nuvem é um punhado de "bolhas" (icosferas instanciadas)
// com a base achatada, iluminadas pela cor do Sol/Lua e pelo céu. Tudo numa única chamada de desenho.
//
// O céu do engine é uma carta em espaço de tela (azimute x elevação, ver sky.js), então as nuvens moram nela:
// cada nuvem tem um azimute e uma elevação, e a cada quadro ctx.skyPoint() diz onde isso cai no mundo, bem atrás
// da ilha (a casa as encobre como encobriria o céu). Assim elas ficam certas em qualquer câmera — vista padrão,
// órbita ou close baixo — e a luz vem do lado em que o Sol aparece na carta.
//   - a maioria fica acima do horizonte, em várias alturas e tamanhos (as mais altas são menores: profundidade);
//   - algumas ficam abaixo do horizonte, vistas de cima: topos saindo do mar de nuvens (horizon.js).
// Quantidade e cinza vêm do estado: nenhuma com sky.cover < 0,08; mais nuvens (e maiores) conforme o céu fecha;
// chuva e trovoada as deixam cor de ardósia. Cada nuvem cruza o arco do céu um número INTEIRO de vezes por
// hora, então o laço de uTime (3600 s) fecha sem salto; nas pontas do arco ela encolhe até sumir (sem "pop").
//
// Sombra de nuvem (mid/high): manchas suaves que andam sobre a rua de bloquete (um plano em modo multiplicar) e,
// pelo mesmo uniform, sobre o gramado e as plantas de garden.js (ver CLOUD_SHADE_GLSL / cloudShadeUniform).
import * as THREE from "three";
import { GLSL_NOISE, clamp01, damp, hashSeed, mulberry32, smoothstep } from "./materials.js";

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

/**
 * Sombra de nuvem em GLSL: multiplique a cor difusa por heroCloudShade(xzDoMundo).
 * Precisa de GLSL_NOISE (heroNoise) já declarado e do uniform uCloudShade.
 */
export const CLOUD_SHADE_GLSL = /* glsl */ `
uniform vec4 uCloudShade; // xy = deslocamento do campo (m), z = intensidade 0..1, w = reserva
float heroCloudShade(vec2 xz) {
  if (uCloudShade.z < 0.002) return 1.0;
  vec2 q = xz + uCloudShade.xy;
  float n = heroNoise(q * 0.085) * 0.68 + heroNoise(q * 0.21 + 7.3) * 0.32;
  return 1.0 - uCloudShade.z * smoothstep(0.47, 0.7, n);
}
`;

/** Uniform compartilhado da sombra de nuvem (criado na primeira vez em ctx.uniforms.uCloudShade). */
export function cloudShadeUniform(ctx) {
  const u = ctx.uniforms;
  if (!u.uCloudShade) u.uCloudShade = { value: new THREE.Vector4(0, 0, 0, 0) };
  return u.uCloudShade;
}

/** Eixos horizontais da "plateia": W atravessa o quadro da câmera padrão (o vento), F aponta para a câmera. */
function stageAxes(ctx) {
  const lot = ctx.lot;
  const cam = ctx.house && ctx.house.camera;
  const az = (cam && isNum(cam.azimuthDeg) ? cam.azimuthDeg : -33) * DEG;
  const out = { wx: 1, wz: 0, fx: 0, fz: 1 };
  if (lot && lot.rightDir && lot.frontDir) {
    out.wx = lot.rightDir.x * Math.cos(az) - lot.frontDir.x * Math.sin(az);
    out.wz = lot.rightDir.z * Math.cos(az) - lot.frontDir.z * Math.sin(az);
    out.fx = lot.frontDir.x * Math.cos(az) + lot.rightDir.x * Math.sin(az);
    out.fz = lot.frontDir.z * Math.cos(az) + lot.rightDir.z * Math.sin(az);
  }
  // o vento vem do lado do mar (leste) — mesma regra de garden.js e rain.js
  if (out.wx > 0) {
    out.wx = -out.wx;
    out.wz = -out.wz;
  }
  return out;
}

/** Máximo de nuvens (tamanho dos vetores de uniforms no shader). */
const MAX_CLOUDS = 16;

const CLOUD_VERT = /* glsl */ `
attribute vec4 aBlob;   // xyz = deslocamento dentro da nuvem em graus da carta (x direita, y cima, z para a câmera), w = raio
attribute vec3 aMisc;   // x = índice da nuvem, y = acaso, z = piso da nuvem (graus, relativo ao centro)
uniform float uTime;
uniform vec4 uCloud[${MAX_CLOUDS}];   // xyz = centro no mundo, w = presença 0..1
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uBack;
uniform float uDeg;     // metros por grau da carta, na distância das nuvens
uniform float uPuff;
varying vec3 vNrm;
varying float vShade;
varying float vIdx;
varying vec3 vLocal;
void main() {
  int idx = int(aMisc.x + 0.5);
  vec4 c = uCloud[idx];
  float vis = c.w;
  float breathe = 1.0 + 0.04 * sin(uTime * 0.40143 + aMisc.y * 40.0);
  float r = aBlob.w * breathe * mix(0.3, 1.0, vis);
  vec3 local = aBlob.xyz * mix(0.45, 1.0, vis) + position * r;
  vec3 n = position;
  // base achatada: nada desce abaixo do "piso" da nuvem
  if (local.y < aMisc.z) {
    local.y = aMisc.z;
    n = normalize(vec3(n.x * 0.3, -1.0, n.z * 0.3));
  }
  vec3 world = c.xyz + (uRight * local.x + uUp * local.y + uBack * local.z) * (uDeg * uPuff);
  if (vis < 0.004) world = c.xyz + uUp * -9000.0;
  vNrm = n;
  vLocal = local;
  vIdx = aMisc.x;
  vShade = clamp((local.y - aMisc.z) / 5.0, 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`;

const CLOUD_FRAG = /* glsl */ `
uniform vec3 uLight[${MAX_CLOUDS}];  // direção da luz no referencial da nuvem (x direita, y cima, z para a câmera)
uniform vec3 uLit;
uniform vec3 uShadeCol;
uniform vec3 uRim;
uniform float uFlash;
varying vec3 vNrm;
varying float vShade;
varying float vIdx;
varying vec3 vLocal;
${GLSL_NOISE}
void main() {
  // relevo de "couve-flor": a normal ganha um ruído suave para a bolha não parecer uma esfera lisa
  vec3 n = normalize(vNrm + 0.34 * vec3(heroNoise(vLocal.xy * 1.35 + vIdx * 3.3) - 0.5, heroNoise(vLocal.yx * 1.35 + 9.1) - 0.5, 0.0));
  vec3 L = uLight[int(vIdx + 0.5)];
  float ndv = clamp(n.z, 0.0, 1.0);
  // borda fofa: com MSAA, o alfa vira cobertura e a silhueta se desfaz em flocos
  float fluff = heroNoise(vLocal.xy * 1.9 + vIdx * 7.1) - 0.5;
  float alpha = smoothstep(0.02, 0.34, ndv + fluff * 0.22);
  if (alpha < 0.06) discard;
  float ndl = dot(n, L) * 0.5 + 0.5;
  // luz envolvente + topo mais claro do que a base
  float k = smoothstep(0.18, 0.98, ndl * 0.74 + vShade * 0.34 + n.y * 0.1 + fluff * 0.1);
  vec3 col = mix(uShadeCol, uLit, k);
  // base achatada: a barriga da nuvem fica na própria sombra
  col *= mix(0.82, 1.0, smoothstep(0.0, 0.35, vShade));
  // contraluz: quando a luz vem de trás, a borda acende
  float fres = pow(1.0 - ndv, 2.0);
  float back = clamp(-L.z, 0.0, 1.0);
  col += uLit * (0.55 * back * fres);
  // a silhueta puxa para a cor do céu
  col = mix(col, uRim, fres * 0.3);
  col += vec3(0.6, 0.68, 0.9) * uFlash * (0.25 + 0.5 * k);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const SHADE_VERT = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;
const SHADE_FRAG = /* glsl */ `
varying vec3 vWorld;
${GLSL_NOISE}
${CLOUD_SHADE_GLSL}
void main() {
  float s = heroCloudShade(vWorld.xz);
  gl_FragColor = vec4(vec3(s), 1.0);
}
`;

/**
 * @param {object} ctx contexto dos builders (ver index.js)
 * @returns {{ object: THREE.Group, update: Function, dispose: Function }}
 */
export function buildClouds(ctx) {
  const { anchors, uniforms } = ctx;
  const tierCfg = ctx.tierCfg || {};
  const detail = isNum(tierCfg.detail) ? tierCfg.detail : 1;
  const group = new THREE.Group();
  group.name = "clouds";
  const rng = ctx.makeRng ? ctx.makeRng("clouds") : mulberry32(hashSeed(ctx.seed || 1, "clouds"));
  // a carta só mostra uma fatia do céu por vez (±36° no celular em pé): mais nuvens do que o orçamento nominal
  const budget = isNum(tierCfg.clouds) ? tierCfg.clouds : 7;
  const maxClouds = Math.max(3, Math.min(MAX_CLOUDS, Math.round(budget * 1.6)));
  const R = Math.max(8, isNum(anchors.islandRadius) ? anchors.islandRadius : 15);
  const axes = stageAxes(ctx);
  const centre = new THREE.Vector3();
  if (ctx.lot && ctx.lot.centre) centre.copy(ctx.lot.centre);
  // azimute (bússola) para onde a câmera padrão olha: o meio do arco por onde as nuvens passam
  const baseAz = Math.atan2(-axes.fx, axes.fz) / DEG;
  const ARC = 150; // graus de azimute cobertos pelo arco
  // o vento da cena sopra para W; na carta, azimute crescente anda para a direita da câmera padrão
  const rightX = -axes.fz;
  const rightZ = axes.fx;
  const driftSign = axes.wx * rightX + axes.wz * rightZ >= 0 ? 1 : -1;

  // --- nuvens ---------------------------------------------------------------------------------
  const blobsPer = detail === 0 ? 6 : detail === 1 ? 9 : 12;
  const total = maxClouds * blobsPer;
  const ico = new THREE.IcosahedronGeometry(1, detail === 0 ? 1 : 2);
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute("position", ico.attributes.position);
  const aBlob = new Float32Array(total * 4);
  const aMisc = new Float32Array(total * 3);
  const clouds = []; // { phase, turns, el, low }
  for (let c = 0; c < maxClouds; c++) {
    // uma em cada quatro fica abaixo do horizonte (topos do mar de nuvens)
    const low = c % 4 === 2;
    // a câmera padrão olha ~25° para baixo: acima de ~30° a nuvem sai do quadro, então a faixa útil é baixa
    const el = low ? -8 - 10 * rng() : 3 + 27 * Math.pow((c * 0.618034 + rng() * 0.3) % 1, 1.3);
    // mais altas = mais longe = menores
    const size = low ? 0.95 + 0.35 * rng() : (1.12 - 0.42 * ((el - 3) / 27)) * (0.8 + 0.36 * rng());
    clouds.push({
      phase: (c * 0.618034 + rng() * 0.2) % 1,
      turns: 7 + Math.floor(rng() * 6), // travessias do arco por hora (inteiro)
      el,
      low,
    });
    const width = (5.5 + 3.5 * rng()) * size; // meia largura em graus
    const floor = -1.35 * size;
    const nCore = Math.ceil(blobsPer * 0.56);
    for (let b = 0; b < blobsPer; b++) {
      const i = c * blobsPer + b;
      let ox;
      let oy;
      let oz;
      let r;
      if (b < nCore) {
        // miolo: fileira de bolhas, maiores no meio
        const u = nCore > 1 ? b / (nCore - 1) : 0.5;
        const bell = Math.sin(Math.PI * (0.1 + 0.8 * u));
        ox = (u - 0.5) * 2 * width + (rng() - 0.5) * 1.2 * size;
        r = (1.9 + 2.2 * bell + 0.6 * rng()) * size;
        oy = floor + r * 0.62;
        oz = (rng() - 0.5) * 2.0 * size;
      } else {
        // torres: bolhas menores empilhadas sobre o miolo, puxadas para um lado
        const u = rng();
        ox = (u - 0.5) * width * 1.25 + width * 0.12;
        r = (1.5 + 1.5 * rng()) * size;
        oy = floor + (2.6 + 2.6 * rng() * (1 - Math.abs(u - 0.5))) * size;
        oz = (rng() - 0.3) * 1.6 * size;
      }
      aBlob.set([ox, oy, oz, r], i * 4);
      aMisc.set([c, rng(), floor], i * 3);
    }
  }
  geo.setAttribute("aBlob", new THREE.InstancedBufferAttribute(aBlob, 4));
  geo.setAttribute("aMisc", new THREE.InstancedBufferAttribute(aMisc, 3));
  geo.instanceCount = total;

  const cloudPos = [];
  const cloudLight = [];
  for (let i = 0; i < MAX_CLOUDS; i++) {
    cloudPos.push(new THREE.Vector4(0, -9000, 0, 0));
    cloudLight.push(new THREE.Vector3(0, 1, 0));
  }
  const U = {
    uTime: uniforms.uTime,
    uCloud: { value: cloudPos },
    uLight: { value: cloudLight },
    uRight: { value: new THREE.Vector3(1, 0, 0) },
    uUp: { value: new THREE.Vector3(0, 1, 0) },
    uBack: { value: new THREE.Vector3(0, 0, 1) },
    uDeg: { value: 1 },
    uPuff: { value: 1 },
    uLit: { value: new THREE.Color(1, 1, 1) },
    uShadeCol: { value: new THREE.Color(0.6, 0.66, 0.78) },
    uRim: { value: new THREE.Color(0.7, 0.8, 0.95) },
    uFlash: uniforms.uFlash,
  };
  const mat = new THREE.ShaderMaterial({
    name: "hero-clouds",
    uniforms: U,
    vertexShader: CLOUD_VERT,
    fragmentShader: CLOUD_FRAG,
    alphaToCoverage: true,
    fog: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "clouds-blobs";
  mesh.frustumCulled = false; // a posição é calculada no shader
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.visible = false;
  mesh.renderOrder = -980; // logo depois do céu e do mar de nuvens: o resto da cena desenha por cima
  group.add(mesh);

  // --- sombra de nuvem sobre a rua (mid/high) ------------------------------------------------------
  const shadeU = cloudShadeUniform(ctx);
  let shadeMesh = null;
  let shadeGeo = null;
  let shadeMat = null;
  if (detail >= 1 && ctx.lot && ctx.house && ctx.house.lot) {
    const W = isNum(ctx.house.lot.width) ? ctx.house.lot.width : 10;
    const D = isNum(ctx.house.lot.depth) ? ctx.house.lot.depth : 20;
    const tm = anchors.terrain || {};
    const streetDepth = anchors.street && isNum(anchors.street.depth) ? anchors.street.depth : isNum(tm.front) ? tm.front : 0;
    const streetY = anchors.street && isNum(anchors.street.y) ? anchors.street.y : -0.08;
    if (streetDepth > 0.6) {
      const x0 = -W / 2 - (isNum(tm.left) ? tm.left : 1) + 0.12;
      const x1 = W / 2 + (isNum(tm.right) ? tm.right : 1.4) - 0.12;
      const z0 = D / 2 + 0.02;
      const z1 = D / 2 + streetDepth - 0.12;
      // quinas da frente chanfradas, acompanhando a placa arredondada da rua
      const c = Math.min(0.75, streetDepth * 0.3);
      const pts = [[x0, z0], [x1, z0], [x1, z1 - c], [x1 - c, z1], [x0 + c, z1], [x0, z1 - c]];
      const pos = [];
      const y = streetY + 0.006;
      const v = new THREE.Vector3();
      for (let i = 1; i < pts.length - 1; i++) {
        for (const q of [pts[0], pts[i + 1], pts[i]]) {
          ctx.lot.toWorld(q[0], y, q[1], v);
          pos.push(v.x, v.y, v.z);
        }
      }
      shadeGeo = new THREE.BufferGeometry();
      shadeGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      shadeMat = new THREE.ShaderMaterial({
        name: "hero-cloud-shade",
        uniforms: { uCloudShade: shadeU },
        vertexShader: SHADE_VERT,
        fragmentShader: SHADE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendEquation: THREE.AddEquation,
        blendSrc: THREE.DstColorFactor,
        blendDst: THREE.ZeroFactor,
        blendSrcAlpha: THREE.ZeroFactor,
        blendDstAlpha: THREE.OneFactor,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
        side: THREE.DoubleSide,
        fog: false,
      });
      shadeMesh = new THREE.Mesh(shadeGeo, shadeMat);
      shadeMesh.name = "clouds-street-shade";
      shadeMesh.renderOrder = -5; // antes dos demais transparentes (poças de luz, pulsos)
      shadeMesh.visible = false;
      group.add(shadeMesh);
    }
  }

  let count = -1;
  let grey = 0;
  const lit = new THREE.Color();
  const sky = new THREE.Color();
  const tmp = new THREE.Vector3();
  // o campo da sombra anda em círculo (raio grande): parece deriva reta e fecha o laço de 3600 s
  const DRIFT_R = 260;
  const DRIFT_W = TAU / 3600;

  return {
    object: group,
    update(state, t, dt) {
      const env = ctx.env;
      const s = state && state.sky ? state.sky : null;
      const known = !s || s.known !== false;
      const cover = env ? env.cover : known && s ? clamp01(s.cover || 0) : 0.15;
      const rain = env ? env.rain : known && s ? clamp01(s.rain || 0) : 0;
      const storm = env ? env.storm : known && s && s.storm ? 1 : 0;

      // quantas nuvens: nenhuma com céu limpo; todas com céu fechado, chuva ou trovoada
      let target = cover < 0.08 ? 0 : maxClouds * (0.3 + 0.7 * smoothstep(0.08, 0.7, cover));
      if (rain > 0.05 || storm > 0) target = Math.max(target, maxClouds * (0.75 + 0.25 * Math.max(rain, storm)));
      const snap = count < 0 || !(dt > 0) || ctx.motion !== "full";
      count = snap ? target : damp(count, target, 1.4, dt);
      const greyT = clamp01(0.3 * smoothstep(0.45, 1, cover) + 0.6 * rain + 0.5 * storm);
      grey = snap ? greyT : damp(grey, greyT, 1.2, dt);
      const cam = ctx.camera;
      const on = count > 0.01 && !!cam && !!ctx.skyPoint;
      mesh.visible = on;

      if (on) {
        // base da câmera: as nuvens ficam de frente para a tela, como o resto da carta do céu
        U.uRight.value.setFromMatrixColumn(cam.matrixWorld, 0);
        U.uUp.value.setFromMatrixColumn(cam.matrixWorld, 1);
        U.uBack.value.setFromMatrixColumn(cam.matrixWorld, 2);
        const camDist = tmp.copy(cam.position).sub(centre).length();
        const dist = camDist + R * 3.2;
        // a carta cobre 96° na altura do quadro (sky.js): metros por grau nessa distância
        U.uDeg.value = (2 * dist * Math.tan((cam.fov * DEG) / 2)) / 96;
        U.uPuff.value = 1 + 0.28 * smoothstep(0.3, 0.95, cover) + 0.1 * storm;
        const ld = env ? env.lightDir : uniforms.uLightDir.value;
        const lightAz = Math.atan2(ld.x, -ld.z);
        const lightEl = Math.asin(Math.max(-1, Math.min(1, ld.y)));
        const ce = Math.cos(lightEl);
        const se = Math.sin(lightEl);
        for (let i = 0; i < maxClouds; i++) {
          const c = clouds[i];
          const f = (((c.phase + (driftSign * t * c.turns) / 3600) % 1) + 1) % 1;
          const az = baseAz + (f - 0.5) * ARC;
          const p = cloudPos[i];
          ctx.skyPoint(az, c.el, dist, tmp);
          const edge = smoothstep(0, 0.07, f) * (1 - smoothstep(0.93, 1, f));
          const present = Math.min(1, Math.max(0, count - i));
          p.set(tmp.x, tmp.y, tmp.z, present * present * (3 - 2 * present) * edge);
          const dAz = lightAz - az * DEG;
          // abaixo do horizonte a nuvem é vista de cima: a luz chega mais de frente
          cloudLight[i].set(Math.sin(dAz) * ce, se + (c.low ? 0.35 : 0), -Math.cos(dAz) * ce + (c.low ? 0.5 : 0.15)).normalize();
        }
      }

      if (env) {
        // céu médio dessaturado: é ele que ilumina o lado da sombra
        sky.copy(env.skyZenith).lerp(env.skyHorizon, 0.5);
        const l = 0.2126 * sky.r + 0.7152 * sky.g + 0.0722 * sky.b;
        sky.r += (l - sky.r) * 0.5;
        sky.g += (l - sky.g) * 0.5;
        sky.b += (l - sky.b) * 0.5;
        const dim = 1 - 0.5 * grey;
        const lc = env.lightColor;
        const nightFill = 0.05 * env.night;
        // na hora dourada o lado iluminado puxa forte para a cor do Sol (topos alaranjados)
        const el = isNum(env.sunEl) ? env.sunEl : 45;
        const warm = (1 - smoothstep(4, 30, el)) * smoothstep(-5, 0.5, el) * (1 - grey) * (env.lightIsMoon ? 0 : 1);
        const sunW = 0.42 + 0.45 * warm;
        const skyW = 0.55 - 0.2 * warm;
        lit.setRGB(
          (lc.r * sunW + sky.r * skyW + env.skyHorizon.r * 0.3 * cover) * dim + nightFill * 0.6,
          (lc.g * sunW + sky.g * skyW + env.skyHorizon.g * 0.3 * cover) * dim + nightFill * 0.75,
          (lc.b * sunW + sky.b * skyW + env.skyHorizon.b * 0.3 * cover) * dim + nightFill
        );
        U.uLit.value.copy(lit);
        const sd = 0.7 - 0.25 * grey;
        U.uShadeCol.value.setRGB(
          (sky.r * 0.7 + lit.r * 0.3) * sd,
          (sky.g * 0.7 + lit.g * 0.3) * sd,
          (sky.b * 0.74 + lit.b * 0.3) * sd
        );
        U.uRim.value.copy(env.skyHorizon).lerp(env.skyZenith, 0.35).lerp(lit, 0.4);
      }

      // sombra de nuvem: só de dia, com Sol direto e céu parcialmente nublado
      let amount = 0;
      if (detail >= 1 && env) {
        const partial = smoothstep(0.1, 0.3, cover) * (1 - smoothstep(0.7, 0.95, cover));
        amount = 0.2 * partial * env.day * clamp01(env.shadowStrength) * (env.lightIsMoon ? 0 : 1) * (1 - rain);
      }
      shadeU.value.set(
        Math.cos(t * DRIFT_W) * DRIFT_R * axes.wx - Math.sin(t * DRIFT_W) * DRIFT_R * axes.fx,
        Math.cos(t * DRIFT_W) * DRIFT_R * axes.wz - Math.sin(t * DRIFT_W) * DRIFT_R * axes.fz,
        amount,
        0
      );
      if (shadeMesh) shadeMesh.visible = amount > 0.004;
    },
    dispose() {
      geo.dispose();
      ico.dispose();
      mat.dispose();
      if (shadeGeo) shadeGeo.dispose();
      if (shadeMat) shadeMat.dispose();
      if (uniforms.uCloudShade === shadeU) shadeU.value.set(0, 0, 0, 0);
    },
  };
}
