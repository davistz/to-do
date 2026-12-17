// Brilho barato das luzes da casa: "cápsulas" aditivas instanciadas, numa única chamada de desenho.
//   - em TODOS os tiers: poças de luz macias no chão, sob os espetos de jardim, ao longo das bordas das lajes
//     flutuantes e em volta da base das moedas (a "lâmpada" que deixa ler as pilhas à noite);
//   - só onde NÃO há bloom (tier low, ou quando o governador o desliga — ver setBloom): halos em volta das fitas
//     de LED (moldura, linhas verticais, bordas das lajes), dos spots da garagem, das arandelas, dos espetos, da
//     janela e da base das moedas. Fazem o papel do bloom.
// Tudo acende e apaga com as luzes da casa (uLedNight, publicado por house.js; sem ele, uLights do engine) e segue
// a cor dos LEDs (uLedColor) e os multiplicadores por grupo (uLedBoost). São luzes, não dados.
//
// Cada instância é um segmento A→B com meia largura: o shader monta um quadrilátero em volta dele, deitado no
// plano de normal N (poça no chão, brilho na parede) ou virado para a câmera quando N = 0 (halo).
import * as THREE from "three";
import { LED_WARM } from "./materials.js";

const isNum = (v) => typeof v === "number" && Number.isFinite(v);

const GLOW_VERT = /* glsl */ `
attribute vec3 aA;
attribute vec3 aB;
attribute vec3 aN;
attribute vec4 aParam; // x = meia largura (m), y = intensidade, z = tipo (0 poça, 1 halo), w = grupo de LED
attribute vec3 aTint;
uniform float uLedNight;
uniform vec4 uLedBoost;
uniform float uDim;
varying vec3 vLocal;   // x = ao longo do segmento (m, a partir de A), y = através (m), z = comprimento
varying vec4 vInfo;    // x = meia largura, y = intensidade final, z = tipo
varying vec3 vTint;
void main() {
  vec3 ax = aB - aA;
  float len = length(ax);
  vec3 mid = 0.5 * (aA + aB);
  vec3 toCam = normalize(cameraPosition - mid);
  bool bill = dot(aN, aN) < 0.01;
  vec3 dir;
  vec3 side;
  vec3 push = vec3(0.0);
  if (bill) {
    dir = len > 1.0e-4 ? ax / len : normalize(cross(vec3(0.0, 1.0, 0.0), toCam) + vec3(1.0e-5, 0.0, 0.0));
    side = normalize(cross(dir, toCam));
    // um passo em direção à câmera: o halo não fica cortado pela parede em que a fita está
    push = toCam * min(0.28, aParam.x);
  } else {
    vec3 ref = abs(aN.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    dir = len > 1.0e-4 ? ax / len : normalize(cross(aN, ref));
    side = normalize(cross(aN, dir));
  }
  float hw = aParam.x;
  float along = uv.x * (len + 2.0 * hw) - hw;
  float across = (uv.y - 0.5) * 2.0 * hw;
  vec3 world = aA + dir * along + side * across + push;
  float boost = aParam.w < 0.5 ? uLedBoost.x : aParam.w < 1.5 ? uLedBoost.y : aParam.w < 2.5 ? uLedBoost.z : uLedBoost.w;
  float power = aParam.y * uLedNight * uDim * min(boost, 1.6);
  if (power < 0.002) world = vec3(0.0, -4000.0, 0.0);
  vLocal = vec3(along, across, len);
  vInfo = vec4(hw, power, aParam.z, 0.0);
  vTint = aTint;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`;

const GLOW_FRAG = /* glsl */ `
uniform vec3 uLedColor;
varying vec3 vLocal;
varying vec4 vInfo;
varying vec3 vTint;
void main() {
  // distância à "espinha" da cápsula, 0 no eixo e 1 na borda
  float dx = vLocal.x - clamp(vLocal.x, 0.0, vLocal.z);
  float d = length(vec2(dx, vLocal.y)) / vInfo.x;
  float k = max(1.0 - d, 0.0);
  float f = vInfo.z < 0.5
    ? k * k * (0.55 + 0.45 * k)                // poça: larga e macia
    : k * k * k * 0.55 + exp(-d * d * 42.0);   // halo: miolo vivo + saia
  float a = f * vInfo.y;
  if (a < 0.0015) discard;
  gl_FragColor = vec4(uLedColor * vTint * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/**
 * @param {object} ctx contexto dos builders (ver index.js)
 * @returns {{ object: THREE.Group, update: Function, setBloom: Function, dispose: Function }}
 */
export function buildGlow(ctx) {
  const { anchors, uniforms } = ctx;
  const tierCfg = ctx.tierCfg || {};
  const group = new THREE.Group();
  group.name = "glow";
  const lot = ctx.lot;
  const groundY = isNum(anchors.groundY) ? anchors.groundY : 0;
  const UP = [0, 1, 0];
  const NONE = [0, 0, 0];
  const WARM = [1, 1, 1];
  const AMBER = [1, 0.86, 0.66];

  const pools = [];
  const halos = [];
  const push = (list, a, b, n, halfWidth, power, kind, ledGroup, tint) => {
    list.push({ a, b, n, halfWidth, power, kind, ledGroup, tint: tint || WARM });
  };
  const V = (v) => [v.x, v.y, v.z];
  const isV = (v) => v && v.isVector3;

  // --- espetos de jardim: poça no chão (todos os tiers) + halo na cabeça (sem bloom) -------------------
  const spots = Array.isArray(anchors.gardenSpots) ? anchors.gardenSpots.filter(isV) : [];
  for (const s of spots) {
    const g = [s.x, groundY + 0.004, s.z];
    push(pools, g, g, UP, 0.62, 0.3, 0, 3, AMBER);
    const h = [s.x, s.y + 0.02, s.z];
    push(halos, h, h, NONE, 0.2, 0.85, 1, 3);
  }

  // --- lajes flutuantes: poça ao longo das bordas com LED (todos os tiers) + halo das fitas (sem bloom) ----
  const slabs = Array.isArray(anchors.stepSlabs) ? anchors.stepSlabs : [];
  const la = new THREE.Vector3();
  const lb = new THREE.Vector3();
  const w0 = new THREE.Vector3();
  const w1 = new THREE.Vector3();
  if (lot && lot.toLocal && lot.toWorld) {
    for (const s of slabs) {
      if (!s || !isV(s.min) || !isV(s.max)) continue;
      lot.toLocal(s.min, la);
      lot.toLocal(s.max, lb);
      const x0 = Math.min(la.x, lb.x);
      const x1 = Math.max(la.x, lb.x);
      const z0 = Math.min(la.z, lb.z);
      const z1 = Math.max(la.z, lb.z);
      const under = Math.min(la.y, lb.y) - 0.02; // logo abaixo da borda, onde fica a fita
      // esquerda, frente (lado da rua) e direita; a de trás encosta na casa ou na outra laje
      const edges = [
        [x0, z0 + 0.15, x0, z1, -1, 0],
        [x0, z1, x1, z1, 0, 1],
        [x1, z1, x1, z0 + 0.15, 1, 0],
      ];
      for (const e of edges) {
        const out = 0.16; // a poça fica um pouco para fora da borda
        lot.toWorld(e[0] + e[4] * out, groundY + 0.004, e[1] + e[5] * out, w0);
        lot.toWorld(e[2] + e[4] * out, groundY + 0.004, e[3] + e[5] * out, w1);
        push(pools, V(w0), V(w1), UP, 0.6, 0.2, 0, 2, AMBER);
        lot.toWorld(e[0], under, e[1], w0);
        lot.toWorld(e[2], under, e[3], w1);
        push(halos, V(w0), V(w1), NONE, 0.17, 0.5, 1, 2);
      }
    }
  }

  // --- base das moedas: a "lâmpada" do jardim (todos os tiers) ----------------------------------------
  const pad = anchors.coinPad && isV(anchors.coinPad.centre) ? anchors.coinPad : isV(anchors.coinTray) ? { centre: anchors.coinTray, radius: 0.5 } : null;
  if (pad) {
    const r = isNum(pad.radius) ? pad.radius : 0.5;
    const c = pad.centre;
    const onPad = [c.x, c.y + 0.006, c.z];
    push(pools, onPad, onPad, UP, r * 1.5, 0.34, 0, 3, AMBER);
    const over = [c.x, groundY + 0.125, c.z]; // acima das lâminas do gramado
    push(pools, over, over, UP, r * 2.6, 0.12, 0, 3, AMBER);
    const lamp = [c.x, c.y + 0.3, c.z];
    push(halos, lamp, lamp, NONE, r * 1.5, 0.16, 1, 3, AMBER);
  }

  // --- fitas de LED da fachada (sem bloom) -------------------------------------------------------------
  const lines = Array.isArray(anchors.ledLines) ? anchors.ledLines : [];
  for (const l of lines) {
    if (Array.isArray(l) && isV(l[0]) && isV(l[1])) push(halos, V(l[0]), V(l[1]), NONE, 0.2, 0.55, 1, 1);
  }
  const frame = Array.isArray(anchors.ledFrame) ? anchors.ledFrame.filter(isV) : [];
  for (let i = 0; i + 1 < frame.length; i++) push(halos, V(frame[i]), V(frame[i + 1]), NONE, 0.24, 0.55, 1, 0);

  // --- spots da garagem, arandelas e janela (sem bloom) -----------------------------------------------
  const car = Array.isArray(anchors.carportSpots) ? anchors.carportSpots.filter(isV) : [];
  for (const s of car) {
    const p = [s.x, s.y - 0.03, s.z];
    push(halos, p, p, NONE, 0.2, 0.7, 1, 3);
  }
  const sconces = Array.isArray(anchors.sconces) ? anchors.sconces.filter(isV) : [];
  for (const s of sconces) push(halos, V(s), V(s), NONE, 0.2, 0.5, 1, 3);
  const windows = Array.isArray(anchors.windows) ? anchors.windows : [];
  for (const w of windows) {
    if (!w || !isV(w.centre) || !Array.isArray(w.size)) continue;
    const n = isV(w.normal) ? w.normal : anchors.frontDir && isV(anchors.frontDir) ? anchors.frontDir : null;
    if (!n) continue;
    const half = Math.max(0, (w.size[1] - w.size[0]) / 2);
    const o = 0.12; // à frente do vidro e da esquadria
    const a = [w.centre.x + n.x * o, w.centre.y - half, w.centre.z + n.z * o];
    const b = [w.centre.x + n.x * o, w.centre.y + half, w.centre.z + n.z * o];
    push(halos, a, b, [n.x, n.y, n.z], w.size[0] * 0.95, 0.16, 0, 3, AMBER);
  }

  // --- geometria instanciada: poças primeiro, halos depois (instanceCount liga/desliga os halos) --------
  const all = pools.concat(halos);
  const n = all.length;
  const aA = new Float32Array(Math.max(1, n) * 3);
  const aB = new Float32Array(Math.max(1, n) * 3);
  const aN = new Float32Array(Math.max(1, n) * 3);
  const aParam = new Float32Array(Math.max(1, n) * 4);
  const aTint = new Float32Array(Math.max(1, n) * 3);
  for (let i = 0; i < n; i++) {
    const g = all[i];
    aA.set(g.a, i * 3);
    aB.set(g.b, i * 3);
    aN.set(g.n, i * 3);
    aParam.set([g.halfWidth, g.power, g.kind, g.ledGroup], i * 4);
    aTint.set(g.tint, i * 3);
  }
  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  geo.setAttribute("aA", new THREE.InstancedBufferAttribute(aA, 3));
  geo.setAttribute("aB", new THREE.InstancedBufferAttribute(aB, 3));
  geo.setAttribute("aN", new THREE.InstancedBufferAttribute(aN, 3));
  geo.setAttribute("aParam", new THREE.InstancedBufferAttribute(aParam, 4));
  geo.setAttribute("aTint", new THREE.InstancedBufferAttribute(aTint, 3));

  let bloom = tierCfg.bloom !== false && tierCfg.hdr !== false && ctx.tier !== "low";
  const applyCount = () => {
    geo.instanceCount = pools.length + (bloom ? 0 : halos.length);
  };
  applyCount();

  const U = {
    uLedNight: uniforms.uLedNight || uniforms.uLights || { value: 0 },
    uLedColor: uniforms.uLedColor || { value: new THREE.Color(LED_WARM[0], LED_WARM[1], LED_WARM[2]) },
    uLedBoost: uniforms.uLedBoost || { value: new THREE.Vector4(1, 1, 1, 1) },
    uDim: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    name: "hero-glow",
    uniforms: U,
    vertexShader: GLOW_VERT,
    fragmentShader: GLOW_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "glow-sprites";
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  mesh.visible = false;
  group.add(mesh);

  return {
    object: group,
    /** Contagens para a bancada e para os testes. */
    info: { pools: pools.length, halos: halos.length },
    update() {
      const night = U.uLedNight.value;
      // casa em argila (sem dados): as luzes quase somem junto
      const clay = uniforms.uHouseClay ? uniforms.uHouseClay.value : uniforms.uClay ? uniforms.uClay.value : 0;
      U.uDim.value = 1 - 0.85 * clay;
      mesh.visible = n > 0 && geo.instanceCount > 0 && night > 0.004;
    },
    /** O engine (ou o shell) avisa quando o bloom liga/desliga: sem bloom, os halos assumem. */
    setBloom(on) {
      bloom = !!on;
      applyCount();
      if (ctx.requestRender) ctx.requestRender();
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
}
