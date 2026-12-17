// Moedas de R$ 1 sobre a base de pedra do gramado (anchors.coinTray): uma moeda sólida por real de
// state.reaisToday, em pilhas de cinco; a moeda do topo tem a espessura da fração. Em volta, um anel opaco e fino
// por "vaga" de state.reaisTypical (o que um dia normal rende); as vagas que um dia normal já teria enchido até
// agora (state.reaisPace) ficam mais claras. Uma faísca quando o dia passa do normal. À noite um pequeno
// balizador de jardim ilumina as pilhas.
//
// Honestidade: no_data -> base vazia (sem moedas, sem vagas); collector_down -> as moedas já ganhas continuam
// sólidas (o material não usa o cinza global).
//
// Escala de maquete: a moeda tem 0,56 m de diâmetro para ser lida num celular. As pilhas formam um cacho
// hexagonal centrado na base (3 pilhas cabem na pedra; as seguintes abrem em anel sobre a grama), enchendo de
// trás para a frente em relação à câmera padrão, para a pilha incompleta ficar sempre à vista.
//
// Chamadas de desenho: 1 (moedas, InstancedMesh) + 1 (vagas + balizador, malha estática; as vagas são ligadas e
// desligadas no vertex shader) + 1 só à noite ou durante a faísca (aditivo: poça de luz do balizador e faíscas).
// update() não aloca: matrizes das instâncias só são reescritas quando a contagem muda ou há moeda caindo.
import * as THREE from "three";
import { GeoBuilder, makeStyledMaterial } from "./materials.js";

const COIN_R = 0.28; // raio (m) — exagerado de propósito
const COIN_T = 0.095; // espessura
const BEVEL = 0.013;
const PITCH = 0.595; // distância entre centros de pilhas
const PER_PILE = 5;
const MAX_PILES = 16;
const MAX_COINS = MAX_PILES * PER_PILE; // 80 reais; acima disso a pilha para de crescer
const MAX_GHOST = 12 * PER_PILE; // vagas desenhadas (dia normal de até R$ 60)
const MIN_FRAC = 0.05; // fração mínima para a moeda do topo aparecer
const DROP_S = 0.46; // duração da queda de uma moeda
const DROP_GAP = 0.075; // intervalo entre moedas da mesma leva
const DROP_H = 0.95; // altura de onde caem
const BURST_S = 1.5;
const SPARKS = 30;

const GOLD = 0xe2ae45;
const GOLD_EDGE = 0xcf9a36;
const SILVER = 0xd3d6da;

const isVec = (v) => !!v && v.isVector3 === true;

/**
 * GeoBuilder.tube() emite a lateral com os triângulos virados para dentro (as tampas saem certas). Esta função
 * confere cada triângulo criado desde o vértice "from" contra a normal gravada e troca a ordem dos que estiverem
 * invertidos; se o tube() for corrigido um dia, ela simplesmente não troca nada.
 */
function fixWinding(gb, from) {
  const p = gb.pos;
  const n = gb.nor;
  const swap = (arr, size, i, j) => {
    for (let k = 0; k < size; k++) {
      const t = arr[i * size + k];
      arr[i * size + k] = arr[j * size + k];
      arr[j * size + k] = t;
    }
  };
  for (let i = from; i + 2 < gb.vertexCount; i += 3) {
    const ax = p[i * 3], ay = p[i * 3 + 1], az = p[i * 3 + 2];
    const ux = p[i * 3 + 3] - ax, uy = p[i * 3 + 4] - ay, uz = p[i * 3 + 5] - az;
    const vx = p[i * 3 + 6] - ax, vy = p[i * 3 + 7] - ay, vz = p[i * 3 + 8] - az;
    const fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx;
    const nx = n[i * 3] + n[i * 3 + 3] + n[i * 3 + 6];
    const ny = n[i * 3 + 1] + n[i * 3 + 4] + n[i * 3 + 7];
    const nz = n[i * 3 + 2] + n[i * 3 + 5] + n[i * 3 + 8];
    if (fx * nx + fy * ny + fz * nz >= 0) continue;
    swap(gb.pos, 3, i + 1, i + 2);
    swap(gb.nor, 3, i + 1, i + 2);
    swap(gb.col, 3, i + 1, i + 2);
    swap(gb.uv, 2, i + 1, i + 2);
    swap(gb.aux, 4, i + 1, i + 2);
  }
}

/** Centros das pilhas (referencial da base, +Z = rua): rede hexagonal ordenada do centro para fora. */
function pileLayout() {
  const cx = PITCH / 2;
  const cz = (PITCH * Math.sqrt(3)) / 6;
  const pts = [];
  for (let i = -5; i <= 5; i++) {
    for (let j = -5; j <= 5; j++) {
      const x = i * PITCH + j * PITCH * 0.5 - cx;
      const z = j * PITCH * Math.sqrt(3) * 0.5 - cz;
      // z invertido: o triângulo central fica com DUAS pilhas atrás e uma à frente
      pts.push({ x, z: -z, d: Math.hypot(x, z) });
    }
  }
  // empate: primeiro as mais distantes da câmera padrão (frente-esquerda), para as incompletas ficarem à frente
  const view = (p) => (-p.x * 0.55 + p.z * 0.83);
  pts.sort((a, b) => (Math.abs(a.d - b.d) > 1e-4 ? a.d - b.d : view(a) - view(b)));
  return pts.slice(0, MAX_PILES);
}

/** Moeda bimetálica: anel dourado, miolo prateado, borda chanfrada. aux = [topo, lateral, 0, 0]. */
function coinGeometry(segs) {
  const gb = new GeoBuilder();
  const V = (r, y, a) => new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
  const P = (y) => new THREE.Vector3(0, y, 0);
  const side = [0, 1, 0, 0];
  const top = [1, 0, 0, 0];
  gb.tube(P(0), P(BEVEL), COIN_R - BEVEL, COIN_R, segs, GOLD_EDGE, { smooth: true, caps: false, aux: side });
  gb.tube(P(BEVEL), P(COIN_T - BEVEL), COIN_R, COIN_R, segs, GOLD_EDGE, { smooth: true, caps: false, aux: side });
  gb.tube(P(COIN_T - BEVEL), P(COIN_T), COIN_R, COIN_R - BEVEL, segs, GOLD, { smooth: true, caps: false, aux: [0, 0, 0, 0] });
  // faces de cima: aro, campo dourado rebaixado, degrau, miolo prateado
  const rings = [
    [COIN_R - BEVEL, COIN_T, COIN_R * 0.9, COIN_T, GOLD],
    [COIN_R * 0.9, COIN_T, COIN_R * 0.875, COIN_T - 0.007, GOLD_EDGE],
    [COIN_R * 0.875, COIN_T - 0.007, COIN_R * 0.63, COIN_T - 0.007, GOLD],
    [COIN_R * 0.63, COIN_T - 0.007, COIN_R * 0.6, COIN_T - 0.002, 0xaeb2b8],
    [COIN_R * 0.6, COIN_T - 0.002, 0, COIN_T - 0.002, SILVER],
  ];
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    for (const [ro, yo, ri, yi, color] of rings) {
      if (ri > 1e-5) gb.quad(V(ri, yi, a0), V(ri, yi, a1), V(ro, yo, a1), V(ro, yo, a0), color, { aux: top });
      else gb.tri(P(yi), V(ro, yo, a1), V(ro, yo, a0), color, { aux: top });
    }
    // fundo (quase nunca visto: só enquanto a moeda cai)
    gb.tri(P(0), V(COIN_R - BEVEL, 0, a0), V(COIN_R - BEVEL, 0, a1), GOLD_EDGE);
  }
  fixWinding(gb, 0);
  return gb.build();
}

const FX_VERT = /* glsl */ `
uniform vec4 uBurst; // idade da faísca (s; < 0 = inativa), duração, luzes da casa, altura do canvas (px CSS)
attribute vec4 aSeed; // direção xyz (lote) e atraso
attribute vec3 aCorner; // canto do quad (x, y) e tipo (0 = faísca, 1 = poça de luz)
varying vec2 vUv;
varying vec2 vKind; // tipo, intensidade
void main() {
  vUv = aCorner.xy;
  if (aCorner.z > 0.5) {
    // poça de luz no chão em volta do balizador
    vKind = vec2(1.0, uBurst.z);
    vec3 p = position + vec3(aCorner.x, 0.0, aCorner.y) * aSeed.w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    if (uBurst.z < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float age = uBurst.x - aSeed.w;
  float k = clamp(age / uBurst.y, 0.0, 1.0);
  float alive = step(0.0, age) * step(age, uBurst.y) * step(0.0, uBurst.x);
  vec3 p = position + aSeed.xyz * (1.9 * age) * (1.0 - 0.35 * k);
  p.y -= 1.9 * age * age;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float pxWorld = 2.0 * max(0.1, -mv.z) / (projectionMatrix[1][1] * max(uBurst.w, 1.0));
  float size = max(0.17, pxWorld * 5.0) * (1.0 - k * k) * (0.6 + 0.4 * sin(age * 21.0 + aSeed.w * 40.0));
  mv.xy += aCorner.xy * size;
  gl_Position = projectionMatrix * mv;
  if (alive < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vKind = vec2(0.0, (1.0 - k) * alive);
}
`;

const FX_FRAG = /* glsl */ `
uniform vec3 uWarm;
varying vec2 vUv;
varying vec2 vKind;
void main() {
  float r2 = dot(vUv, vUv);
  vec3 col;
  if (vKind.x > 0.5) {
    float f = max(0.0, 1.0 - r2);
    col = uWarm * (f * f * 0.42 * vKind.y);
  } else {
    float core = exp(-r2 * 14.0);
    float star = exp(-abs(vUv.x) * 16.0) * exp(-abs(vUv.y) * 2.6) + exp(-abs(vUv.y) * 16.0) * exp(-abs(vUv.x) * 2.6);
    col = (vec3(1.0, 0.8, 0.36) * (core * 5.0 + star * 3.2) + vec3(1.0) * core * 2.0) * vKind.y * max(0.0, 1.0 - r2);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export function buildCoins(ctx) {
  const object = new THREE.Group();
  object.name = "coins";
  const anchors = ctx.anchors || {};
  const lot = ctx.lot;
  if (!isVec(anchors.coinTray) || !lot) {
    return { object, update() {}, setTheme() {}, dispose() {} };
  }
  const low = ctx.tier === "low";
  const shared = ctx.uniforms;
  const rng = typeof ctx.makeRng === "function" ? ctx.makeRng("coins") : ctx.rng || (() => 0.5);

  // referencial da base: origem no topo da pedra, +X direita, +Z rua
  const basis = new THREE.Matrix4().makeBasis(lot.rightDir, new THREE.Vector3(0, 1, 0), lot.frontDir);
  object.position.copy(anchors.coinTray);
  object.quaternion.setFromRotationMatrix(basis);
  object.updateMatrixWorld(true);

  const piles = pileLayout();
  const padR = anchors.coinPad && typeof anchors.coinPad.radius === "number" ? anchors.coinPad.radius : 0.5;

  // balizador: atrás e à esquerda da base, fora do caminho entre a câmera e as pilhas
  const lampLocal = new THREE.Vector3(-(padR + 0.3) * 0.82, 0, -(padR + 0.3) * 0.58);
  const LAMP_H = 0.74;
  const lampHead = new THREE.Vector3(lampLocal.x, LAMP_H - 0.06, lampLocal.z);
  const lampWorld = lampHead.clone().applyMatrix4(object.matrixWorld);

  // --- moedas ------------------------------------------------------------------------------------
  const U = {
    uLamp: { value: new THREE.Vector4(lampWorld.x, lampWorld.y, lampWorld.z, 1) },
    uLampColor: { value: new THREE.Color(1.0, 0.66, 0.34) },
    uGhost: { value: new THREE.Vector4(0, 0, 0, 0) }, // moedas cheias, vagas, vagas já devidas, -
  };
  const lampPars = /* glsl */ `
uniform vec4 uLamp;
uniform vec3 uLampColor;
varying vec3 vWPos;
varying vec3 vWNor;
vec3 heroLamp(vec3 albedo, float base) {
  vec3 ld = uLamp.xyz - vWPos;
  float d2 = dot(ld, ld);
  float lam = max(dot(normalize(vWNor), ld * inversesqrt(max(d2, 1e-4))), 0.0);
  return albedo * uLampColor * (uLights * uLamp.w * (base + (1.0 - base) * lam) / (1.0 + d2 * 0.9));
}`;
  const worldVertex = /* glsl */ `
{
  vec4 hw = vec4(transformed, 1.0);
  vec3 hn = objectNormal;
  #ifdef USE_INSTANCING
  hw = instanceMatrix * hw;
  hn = mat3(instanceMatrix) * hn;
  #endif
  vWPos = (modelMatrix * hw).xyz;
  vWNor = normalize(mat3(modelMatrix) * hn);
}`;
  const coinMat = makeStyledMaterial(
    shared,
    { roughness: 0.3, metalness: 0.82, envMapIntensity: 1.25 },
    {
      key: "coins",
      clay: false,
      uniforms: { uLamp: U.uLamp, uLampColor: U.uLampColor },
      vertexPars: "varying vec3 vWPos;\nvarying vec3 vWNor;",
      vertex: worldVertex,
      fragmentPars: lampPars,
      color: /* glsl */ `
{
  vec2 q = vHPos.xz / ${COIN_R.toFixed(3)};
  float rr = length(q);
  if (vAux.x > 0.5) {
    // "1" cunhado no miolo (o topo do numeral aponta para o fundo do lote) e estrias no anel
    vec2 g = vec2(q.x, -q.y);
    float bar = step(abs(g.x - 0.02), 0.075) * step(abs(g.y), 0.33);
    float foot = step(abs(g.x - 0.02), 0.2) * step(abs(g.y + 0.3), 0.045);
    vec2 fa = g - vec2(-0.17, 0.14);
    vec2 fd = normalize(vec2(0.19, 0.19));
    float ft = clamp(dot(fa, fd), 0.0, 0.27);
    float flag = step(length(fa - fd * ft), 0.055);
    float one = max(max(bar, foot), flag) * step(rr, 0.58);
    diffuseColor.rgb *= 1.0 - 0.5 * one;
    float ang = atan(q.y, q.x);
    float rays = smoothstep(0.55, 0.95, abs(sin(ang * 12.0))) * step(0.66, rr) * step(rr, 0.86);
    diffuseColor.rgb *= 1.0 - 0.16 * rays;
  }
  if (vAux.y > 0.5) {
    // serrilha da borda
    float ang = atan(q.y, q.x);
    diffuseColor.rgb *= 0.86 + 0.14 * step(0.0, sin(ang * 46.0));
  }
}`,
      rough: /* glsl */ `roughnessFactor += vAux.y * 0.12;`,
      // de dia um pouco de "brilho próprio" segura o dourado quando o ambiente refletido é escuro
      emissive: /* glsl */ `totalEmissiveRadiance += diffuseColor.rgb * (0.1 * uDay) + heroLamp(diffuseColor.rgb, 0.3) * 2.6;`,
    }
  );
  const coinGeo = coinGeometry(low ? 20 : 32);
  const coins = new THREE.InstancedMesh(coinGeo, coinMat, MAX_COINS);
  coins.name = "coins-solid";
  coins.count = 0;
  coins.castShadow = true;
  coins.receiveShadow = true;
  coins.frustumCulled = false;
  coins.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  object.add(coins);

  // pequena irregularidade determinística de cada moeda (giro e deslocamento)
  const jitter = new Float32Array(MAX_COINS * 3);
  for (let i = 0; i < MAX_COINS; i++) {
    jitter[i * 3] = (rng() - 0.5) * 0.02;
    jitter[i * 3 + 1] = (rng() - 0.5) * 0.02;
    jitter[i * 3 + 2] = (rng() - 0.5) * 0.9;
  }
  const born = new Float32Array(MAX_COINS).fill(-1e9);

  // --- vagas (anéis) + balizador ------------------------------------------------------------------
  const gb = new GeoBuilder();
  {
    const segs = low ? 16 : 28;
    const ro = COIN_R * 0.98;
    const ri = COIN_R * 0.9;
    const hh = 0.0045;
    const V = (x0, z0, r, y, a) => new THREE.Vector3(x0 + Math.cos(a) * r, y, z0 + Math.sin(a) * r);
    for (let s = 0; s < MAX_GHOST; s++) {
      const pile = piles[Math.floor(s / PER_PILE)];
      const y = (s % PER_PILE) * COIN_T + COIN_T * 0.5;
      const aux = [s + 1, 0, 0, 0];
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        // topo do anel e parede de fora
        gb.quad(V(pile.x, pile.z, ri, y + hh, a0), V(pile.x, pile.z, ri, y + hh, a1), V(pile.x, pile.z, ro, y + hh, a1), V(pile.x, pile.z, ro, y + hh, a0), 0xffffff, { aux });
        gb.quad(V(pile.x, pile.z, ro, y - hh, a0), V(pile.x, pile.z, ro, y + hh, a0), V(pile.x, pile.z, ro, y + hh, a1), V(pile.x, pile.z, ro, y - hh, a1), 0xffffff, { aux });
      }
    }
    // balizador: haste escura, cabeça com difusor aceso à noite (aux.y = 1) e chapéu
    const lx = lampLocal.x;
    const lz = lampLocal.z;
    const P = (y) => new THREE.Vector3(lx, y, lz);
    const dark = 0x2b2e33;
    gb.tube(P(-0.05), P(0.03), 0.06, 0.05, 10, dark, { smooth: true });
    gb.tube(P(0.03), P(LAMP_H - 0.12), 0.022, 0.022, 8, dark, { smooth: true, caps: false });
    gb.tube(P(LAMP_H - 0.12), P(LAMP_H - 0.02), 0.05, 0.05, 12, 0xfff1d6, { smooth: true, caps: false, aux: [0, 1, 0, 0] });
    gb.tube(P(LAMP_H - 0.02), P(LAMP_H + 0.012), 0.085, 0.07, 12, dark, { smooth: true });
    gb.tube(P(LAMP_H - 0.135), P(LAMP_H - 0.12), 0.055, 0.055, 12, dark, { smooth: true });
  }
  const ghostMat = makeStyledMaterial(
    shared,
    { roughness: 0.7, metalness: 0 },
    {
      key: "coins-ghost",
      clay: false,
      uniforms: { uGhost: U.uGhost, uLamp: U.uLamp, uLampColor: U.uLampColor },
      vertexPars: "uniform vec4 uGhost;\nvarying vec3 vWPos;\nvarying vec3 vWNor;",
      vertex: /* glsl */ `
if (aux.x > 0.5) {
  float gi = aux.x - 1.0;
  // some quando a vaga já tem moeda cheia ou está além do dia normal
  float show = step(uGhost.x - 0.5, gi) * step(gi, uGhost.y - 0.5);
  transformed *= show;
}
${worldVertex}`,
      fragmentPars: "uniform vec4 uGhost;\n" + lampPars,
      color: /* glsl */ `
float ghostDue = 0.0;
if (vAux.x > 0.5) {
  ghostDue = step(vAux.x - 0.5, uGhost.z);
  diffuseColor.rgb = mix(vec3(0.6, 0.58, 0.52), vec3(1.0, 0.8, 0.42), ghostDue);
}`,
      emissive: /* glsl */ `
if (vAux.x > 0.5) {
  totalEmissiveRadiance += diffuseColor.rgb * (mix(0.02, 0.22, ghostDue) * (0.35 + 0.65 * uDay)) + heroLamp(diffuseColor.rgb, 0.45) * mix(0.9, 2.2, ghostDue);
} else if (vAux.y > 0.5) {
  totalEmissiveRadiance += vec3(1.0, 0.7, 0.4) * (7.0 * uLights);
}`,
    }
  );
  fixWinding(gb, 0);
  const ghost = new THREE.Mesh(gb.build(), ghostMat);
  ghost.name = "coins-ghost";
  ghost.castShadow = false;
  ghost.receiveShadow = true;
  ghost.frustumCulled = false;
  object.add(ghost);

  // --- aditivo: poça de luz do balizador + faíscas -------------------------------------------------
  const fxGeo = new THREE.BufferGeometry();
  {
    const pos = [];
    const seed = [];
    const corner = [];
    const index = [];
    const quad = (p, sd, kind) => {
      const b = pos.length / 3;
      for (const [cx, cy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        pos.push(p[0], p[1], p[2]);
        seed.push(sd[0], sd[1], sd[2], sd[3]);
        corner.push(cx, cy, kind);
      }
      index.push(b, b + 1, b + 2, b, b + 2, b + 3);
    };
    // poça: entre o balizador e as pilhas, um pouco acima da pedra
    quad([lampLocal.x * 0.45, 0.02, lampLocal.z * 0.45], [0, 0, 0, 1.9], 1);
    for (let i = 0; i < SPARKS; i++) {
      const a = rng() * Math.PI * 2;
      const up = 0.9 + rng() * 1.1;
      const out = 0.35 + rng() * 0.75;
      quad([(rng() - 0.5) * 0.5, 0.3 + rng() * 0.2, (rng() - 0.5) * 0.5], [Math.cos(a) * out, up, Math.sin(a) * out, rng() * 0.35], 0);
    }
    fxGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    fxGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 4));
    fxGeo.setAttribute("aCorner", new THREE.Float32BufferAttribute(corner, 3));
    fxGeo.setIndex(index);
  }
  const FXU = {
    uBurst: { value: new THREE.Vector4(-1, BURST_S, 0, 600) },
    uWarm: { value: new THREE.Color(1.0, 0.62, 0.3) },
  };
  const fxMat = new THREE.ShaderMaterial({
    name: "hero-coins-fx",
    uniforms: FXU,
    vertexShader: FX_VERT,
    fragmentShader: FX_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
    fog: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const fx = new THREE.Mesh(fxGeo, fxMat);
  fx.name = "coins-fx";
  fx.frustumCulled = false;
  fx.renderOrder = 5;
  fx.visible = false;
  object.add(fx);

  // --- estado ------------------------------------------------------------------------------------
  const m4 = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scl = new THREE.Vector3();
  const yAxis = new THREE.Vector3(0, 1, 0);
  let clock = 0;
  let first = true;
  let lastToday = -1;
  let lastCount = 0;
  let dropping = false;
  let burstAge = -1;
  let prevToday = 0;
  let prevTypical = 0;

  function writeMatrices(today) {
    const full = Math.floor(today + 1e-4);
    const frac = today - full;
    const count = Math.min(MAX_COINS, full + (frac > MIN_FRAC ? 1 : 0));
    dropping = false;
    for (let i = 0; i < count; i++) {
      const pile = piles[Math.floor(i / PER_PILE)];
      const level = i % PER_PILE;
      let y = level * COIN_T;
      let sy = i === full ? Math.max(frac, MIN_FRAC) : 1;
      let s = 1;
      const age = (clock - born[i]) / DROP_S;
      if (age < 1) {
        dropping = true;
        if (age <= 0) {
          s = 0;
        } else {
          // queda com um pequeno quique no fim
          const k = age < 0.72 ? 1 - (age / 0.72) * (age / 0.72) : 0.07 * Math.sin(((age - 0.72) / 0.28) * Math.PI);
          y += k * DROP_H;
        }
      }
      pos.set(pile.x + jitter[i * 3], y, pile.z + jitter[i * 3 + 1]);
      quat.setFromAxisAngle(yAxis, jitter[i * 3 + 2]);
      scl.set(s, s * sy, s);
      m4.compose(pos, quat, scl);
      coins.setMatrixAt(i, m4);
    }
    coins.count = count;
    coins.visible = count > 0;
    coins.instanceMatrix.needsUpdate = true;
    return count;
  }

  return {
    object,
    /** Para depuração: posições das pilhas no referencial da base. */
    layout: { piles, coinRadius: COIN_R, coinThickness: COIN_T, perPile: PER_PILE },
    update(state, t, dt) {
      const env = ctx.env;
      const motion = ctx.motion || "full";
      const step = dt > 0 ? dt : 0;
      clock += step;
      const noData = !state || state.status === "no_data";
      const rawToday = noData || !(state.reaisToday > 0) ? 0 : state.reaisToday;
      const today = Math.min(MAX_COINS, rawToday);
      const typical = noData || !(state.reaisTypical > 0) ? 0 : state.reaisTypical;
      const pace = noData || !(state.reaisPace > 0) ? 0 : Math.min(state.reaisPace, typical);
      const animate = !first && motion === "full" && step > 0 && state.live !== false;

      // vagas: moedas cheias escondem o anel; o anel da moeda parcial continua, mostrando o que falta
      U.uGhost.value.set(Math.floor(today + 1e-4), Math.min(MAX_GHOST, Math.ceil(typical - 0.02)), pace, 0);

      if (today !== lastToday || dropping) {
        const full = Math.floor(today + 1e-4);
        const count = Math.min(MAX_COINS, full + (today - full > MIN_FRAC ? 1 : 0));
        if (count > lastCount) {
          for (let i = lastCount; i < count; i++) born[i] = animate ? clock + (i - lastCount) * DROP_GAP : -1e9;
        } else if (!animate) {
          for (let i = 0; i < count; i++) born[i] = -1e9;
        }
        lastCount = writeMatrices(today);
        lastToday = today;
        if (ctx.requestShadowUpdate) ctx.requestShadowUpdate();
        if (dropping && ctx.requestRender) ctx.requestRender();
      }

      // faísca: uma vez, quando o dia passa do normal (nunca parado nem com movimento reduzido)
      if (animate && typical > 0 && prevTypical > 0 && prevToday < prevTypical && rawToday >= typical) burstAge = 0;
      prevToday = rawToday;
      prevTypical = typical;
      if (burstAge >= 0) {
        burstAge += step;
        if (burstAge > BURST_S + 0.4 || motion !== "full") burstAge = -1;
        else if (ctx.requestRender) ctx.requestRender();
      }
      const lights = env ? env.lights : 0;
      FXU.uBurst.value.x = burstAge;
      FXU.uBurst.value.z = lights;
      fx.visible = burstAge >= 0 || lights > 0.003;
      first = false;
    },
    setTheme() {},
    resize(width, height) {
      if (height > 0) FXU.uBurst.value.w = height;
    },
    dispose() {
      coinGeo.dispose();
      coinMat.dispose();
      ghost.geometry.dispose();
      ghostMat.dispose();
      fxGeo.dispose();
      fxMat.dispose();
      coins.dispose();
    },
  };
}
