// Caminho da energia (dado, não decoração): do conjunto fotovoltaico no telhado, por um eletroduto curto que
// sobe a platibanda, desce a testa da laje do pórtico, corre pelas DUAS linhas verticais de LED da fachada, segue
// pelas bordas de LED das duas lajes flutuantes e termina numa linha enterrada no gramado até a base das moedas.
//
// Enquanto state.status === "generating", pulsos dourados com rastro correm o caminho inteiro; quantidade e
// velocidade crescem com state.share. Com share 0 ou qualquer outro status nada é desenhado (à noite as linhas são
// só os LEDs fixos da casa, que house.js já desenha).
//
// Desenho: UMA malha de fitas voltadas para a câmera (billboard no vertex shader, mistura aditiva, HDR para o
// bloom pegar). Cada vértice leva a tangente do caminho e a coordenada em metros ao longo dele; o fragment shader
// desenha o núcleo, o halo e os pulsos. Nada é alocado por quadro: o update só escreve uniforms.
//   - a largura tem um piso em pixels (uView) para os pulsos continuarem legíveis num celular;
//   - a profundidade é puxada alguns centímetros para a câmera, para a fita não entrar na parede em que encosta;
//   - a fase (posição da cabeça dos pulsos) é integrada no update a partir de dt, porque a velocidade muda com o
//     share; sob movimento "reduced"/"frozen" os pulsos ficam parados e igualmente espaçados (fase = f(uTime)).
//
// O eletroduto do telhado é a segunda malha (geometria sólida, uma chamada de desenho). A rota sobre o telhado é
// achada por raycast vertical na própria casa (serve para a casa real, para a substituta e para outros telhados).
//
// Âncoras lidas: panelCorners | roofPlane, ledLines, stepEdges, coinTray, coinPad (opcional).
// Ganchos da casa usados (opcionais): ctx.leds.uniforms.uLedBoost — as linhas e as bordas das lajes baixam um
// pouco enquanto os pulsos passam ao anoitecer, para o dourado não estourar em branco.
import * as THREE from "three";
import { GeoBuilder, makeStyledMaterial, clamp01, damp, lerp, smoothstep } from "./materials.js";

const SAMPLE = 0.07; // passo da sondagem do telhado (m)
const CLEAR = 0.045; // eixo do eletroduto acima da superfície
const STEP = 0.07; // desnível que conta como degrau/parede
const TUBE_R = 0.026;
const RIBBON_HALF = 0.15; // meia largura da fita no mundo (m)
const MIN_HALF_PX = 3.8; // piso da meia largura em pixels CSS
const DEPTH_BIAS = 0.13; // m em direção à câmera

// estilos por trecho: [largura relativa, ganho]
const STYLE_ROOF = [0.82, 0.95];
const STYLE_WALL = [1.0, 0.62];
const STYLE_LINE = [1.0, 1.0];
const STYLE_SLAB = [1.0, 1.0];
const STYLE_LAWN = [1.2, 0.8];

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

/** Sonda a altura da superfície de cima da casa em (x, z) do mundo. Devolve null se não houver casa para sondar. */
function makeSurfaceProbe(ctx) {
  const root = ctx.scene && ctx.scene.getObjectByName ? ctx.scene.getObjectByName("house") : null;
  if (!root) return null;
  const target = root.getObjectByName("house-lot") || root.getObjectByName("house-proxy");
  if (!target) return null;
  target.updateWorldMatrix(true, true);
  const skip = { "house-leds": 1, "house-sconce-beams": 1, "house-glass": 1 };
  const meshes = [];
  target.traverse((o) => {
    if (!o.isMesh || !o.geometry || !o.geometry.attributes.position || skip[o.name]) return;
    if (o.material && o.material.transparent) return;
    meshes.push(o);
  });
  if (!meshes.length) return null;
  const ray = new THREE.Raycaster();
  const origin = new THREE.Vector3();
  const down = new THREE.Vector3(0, -1, 0);
  const hits = [];
  return (x, z) => {
    origin.set(x, 80, z);
    ray.set(origin, down);
    hits.length = 0;
    ray.intersectObjects(meshes, false, hits);
    return hits.length ? hits[0].point.y : null;
  };
}

/**
 * Rota do eletroduto sobre o telhado, no referencial do lote: da borda do conjunto até a frente da laje do
 * pórtico, acima das linhas de LED. Devolve { pts: Vector3[] (lote), solidEnd, front: Vector3 } ou null.
 */
function roofRoute(ctx, probe, arr, line) {
  const lot = ctx.lot;
  const w = new THREE.Vector3();
  const height = (x, z) => {
    lot.toWorld(x, 0, z, w);
    const y = probe(w.x, w.z);
    return y === null ? null : y - lot.centre.y;
  };
  // planta: sai da borda do conjunto voltada para a rua, alinha com as linhas de LED e segue para a fachada
  const xa = Math.min(arr.maxX - 0.2, Math.max(arr.minX + 0.2, line.x));
  const z0 = arr.maxZ + 0.1;
  const z1 = arr.maxZ + 0.34;
  const zEnd = Math.max(line.z + 1.6, z1 + 0.5);
  const plan = [[xa, z0], [xa, z1]];
  if (Math.abs(xa - line.x) > 0.05) plan.push([line.x, z1]);
  plan.push([line.x, zEnd]);
  const cum = [0];
  for (let i = 1; i < plan.length; i++) cum.push(cum[i - 1] + Math.hypot(plan[i][0] - plan[i - 1][0], plan[i][1] - plan[i - 1][1]));
  const total = cum[cum.length - 1];
  const at = (t) => {
    let i = 1;
    while (i < plan.length - 1 && t > cum[i]) i++;
    const f = (t - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
    return [lerp(plan[i - 1][0], plan[i][0], f), lerp(plan[i - 1][1], plan[i][1], f)];
  };
  const hAt = (t) => {
    const q = at(t);
    return height(q[0], q[1]);
  };

  // amostras (inclui as quinas da planta)
  const ts = [];
  for (let t = 0; t < total; t += SAMPLE) ts.push(t);
  for (let i = 1; i < cum.length - 1; i++) ts.push(cum[i]);
  ts.push(total);
  ts.sort((a, b) => a - b);
  const hs = [];
  let lastH = null;
  for (const t of ts) {
    let h = hAt(t);
    if (h === null) h = lastH;
    hs.push(h);
    lastH = h;
  }
  if (hs[0] === null) return null;

  // última amostra ainda em cima da laje do pórtico (mais alta que o topo das linhas)
  let kLast = -1;
  for (let k = 0; k < ts.length; k++) if (hs[k] !== null && hs[k] > line.y + 0.15) kLast = k;
  if (kLast < 1 || kLast >= ts.length - 1) return null;

  // degraus: bisseção para achar a face da parede
  const edges = [];
  for (let k = 0; k <= kLast; k++) {
    const dh = hs[k + 1] - hs[k];
    if (Math.abs(dh) <= STEP) continue;
    let a = ts[k];
    let b = ts[k + 1];
    const mid = (hs[k] + hs[k + 1]) / 2;
    const rising = dh > 0;
    for (let i = 0; i < 8; i++) {
      const m = (a + b) / 2;
      const hm = hAt(m);
      if (hm === null) break;
      if (hm > mid === rising) b = m;
      else a = m;
    }
    edges.push({ t: (a + b) / 2, hA: hs[k], hB: hs[k + 1], rising, last: k === kLast });
  }
  if (!edges.length || !edges[edges.length - 1].last || edges[edges.length - 1].rising) return null;

  // pontos: amostras longe dos degraus + dois pontos por degrau (subida antes da face, descida depois dela)
  const entries = [];
  const corners = cum.slice(1, -1);
  for (let k = 0; k <= kLast; k++) {
    const t = ts[k];
    let near = false;
    for (const e of edges) if (Math.abs(t - e.t) < CLEAR + 0.2) near = true;
    const isCorner = corners.some((c) => Math.abs(c - t) < 1e-6);
    if (near && !(isCorner && !edges.some((e) => Math.abs(t - e.t) < CLEAR + 0.03))) continue;
    entries.push({ t, y: hs[k] + CLEAR, o: 0 });
  }
  let solidT = -1;
  for (const e of edges) {
    if (e.last) {
      entries.push({ t: e.t + CLEAR, y: e.hA + CLEAR, o: 0 });
      continue;
    }
    const t = e.rising ? e.t - CLEAR : e.t + CLEAR;
    entries.push({ t, y: e.hA + CLEAR, o: 0 }, { t, y: e.hB + CLEAR, o: 1 });
    if (e.rising) solidT = t;
  }
  entries.sort((a, b) => a.t - b.t || a.o - b.o);

  const pts = [];
  let solidEnd = -1;
  for (const e of entries) {
    const q = at(Math.max(0, Math.min(total, e.t)));
    pts.push(new THREE.Vector3(q[0], e.y, q[1]));
    if (solidT >= 0 && e.t === solidT && e.o === 0) solidEnd = pts.length - 1;
  }
  // tira pontos colineares (mantém o fim do trecho sólido)
  const keep = [pts[0]];
  let solidKeep = solidEnd === 0 ? 0 : -1;
  const seg = new THREE.Line3();
  const cp = new THREE.Vector3();
  for (let i = 1; i < pts.length - 1; i++) {
    seg.set(keep[keep.length - 1], pts[i + 1]);
    seg.closestPointToPoint(pts[i], true, cp);
    if (cp.distanceTo(pts[i]) > 0.006 || i === solidEnd) {
      keep.push(pts[i]);
      if (i === solidEnd) solidKeep = keep.length - 1;
    }
  }
  keep.push(pts[pts.length - 1]);
  if (solidKeep < 0) solidKeep = keep.length - 1;
  return { pts: keep, solidEnd: solidKeep };
}

/** Arredonda as quinas de uma polilinha [{ p, s, w, g }] com um pequeno arco (para a fita não beliscar). */
function fillet(points) {
  const out = [];
  const n = points.length;
  const d1 = new THREE.Vector3();
  const d2 = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const c = points[i];
    if (i === 0 || i === n - 1) {
      out.push(c);
      continue;
    }
    const a = points[i - 1];
    const b = points[i + 1];
    d1.subVectors(c.p, a.p);
    d2.subVectors(b.p, c.p);
    const l1 = d1.length();
    const l2 = d2.length();
    if (l1 < 1e-5 || l2 < 1e-5) continue;
    d1.multiplyScalar(1 / l1);
    d2.multiplyScalar(1 / l2);
    if (d1.dot(d2) > 0.975) {
      out.push(c);
      continue;
    }
    const r = Math.min(0.07, l1 * 0.45, l2 * 0.45);
    const p0 = c.p.clone().addScaledVector(d1, -r);
    const p2 = c.p.clone().addScaledVector(d2, r);
    for (let k = 0; k <= 3; k++) {
      const t = k / 3;
      const u = 1 - t;
      const p = new THREE.Vector3()
        .addScaledVector(p0, u * u)
        .addScaledVector(c.p, 2 * u * t)
        .addScaledVector(p2, t * t);
      out.push({ p, s: c.s + (t * 2 - 1) * r, w: c.w, g: c.g });
    }
  }
  return out;
}

const VERT = /* glsl */ `
uniform vec4 uView; // altura do canvas em px CSS, piso da meia largura em px, viés de profundidade (m), meia largura (m)
attribute vec3 aTan;
attribute vec4 aData; // lado (-1..1), coordenada do caminho (m), largura relativa, ganho
varying float vSide;
varying float vPath;
varying float vGain;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 t = normalize((modelViewMatrix * vec4(aTan, 0.0)).xyz);
  vec3 toCam = normalize(-mv.xyz);
  vec3 perp = cross(t, toCam);
  float pl = length(perp);
  perp = pl > 1e-4 ? perp / pl : vec3(1.0, 0.0, 0.0);
  float dist = max(0.1, -mv.z);
  float pxWorld = 2.0 * dist / (projectionMatrix[1][1] * max(uView.x, 1.0));
  float halfW = max(uView.w * aData.z, pxWorld * uView.y * aData.z);
  mv.xyz += perp * (aData.x * halfW);
  vec4 clip = projectionMatrix * mv;
  // profundidade de um ponto um pouco mais perto da câmera (a posição na tela não muda)
  vec4 near = projectionMatrix * vec4(mv.xyz + toCam * uView.z, 1.0);
  clip.z = near.z / near.w * clip.w;
  gl_Position = clip;
  vSide = aData.x;
  vPath = aData.y;
  vGain = aData.w;
}
`;

const FRAG = /* glsl */ `
uniform vec4 uFlow;  // fase (m), amplitude HDR, espaçamento A (m), espaçamento B (m)
uniform vec4 uShape; // mistura A->B, raio da cabeça (m), comprimento do rastro (m), linha de base
uniform vec3 uColor;
uniform vec3 uHot;
uniform float uHalo;
varying float vSide;
varying float vPath;
varying float vGain;
vec2 train(float d, float sp) {
  float q = mod(d, sp);      // distância atrás da cabeça
  float nose = sp - q;       // distância até a próxima cabeça, à frente
  float r2 = uShape.y * uShape.y;
  float head = exp(-(q * q) / r2) + exp(-(nose * nose) / (r2 * 0.4));
  float tail = exp(-q / uShape.z) * (1.0 - exp(-(nose * nose) / (r2 * 6.0)));
  return vec2(head, tail);
}
void main() {
  float d = uFlow.x - vPath;
  vec2 pa = train(d, uFlow.z);
  vec2 pb = train(d, uFlow.w);
  vec2 p = mix(pa, pb, uShape.x);
  float head = min(p.x, 1.2);
  float body = head + 0.6 * p.y;
  float s2 = vSide * vSide;
  float core = exp(-s2 * 40.0 / (1.0 + 0.5 * head));
  float halo = exp(-s2 * 3.4) * (1.0 - s2) * uHalo;
  vec3 col = uColor * (uShape.w * (core * 0.9 + halo * 0.22) + body * (core * 0.8 + halo * 0.95));
  col += uHot * (head * core * 0.3);
  gl_FragColor = vec4(col * (uFlow.y * vGain), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export function buildFlow(ctx) {
  const anchors = ctx.anchors || {};
  const lot = ctx.lot;
  const object = new THREE.Group();
  object.name = "flow";
  const noop = { object, update() {}, setTheme() {}, resize() {}, dispose() {} };
  const lines = anchors.ledLines;
  if (!lot || !Array.isArray(lines) || lines.length < 1 || !isVec(lines[0][0]) || !isVec(lines[0][1]) || !isVec(anchors.coinTray)) {
    return noop;
  }
  const L = (v) => lot.toLocal(v, new THREE.Vector3());
  const Wd = (v) => lot.toWorld(v.x, v.y, v.z, new THREE.Vector3());

  // --- geometria do caminho (referencial do lote) --------------------------------------------------
  const lineTops = lines.map((l) => L(l[0]));
  const lineBots = lines.map((l) => L(l[1]));
  const topMid = new THREE.Vector3();
  for (const p of lineTops) topMid.addScaledVector(p, 1 / lineTops.length);
  const line = { x: topMid.x, y: topMid.y, z: topMid.z };

  // conjunto fotovoltaico: caixa em planta e altura da borda voltada para a rua
  let corners = Array.isArray(anchors.panelCorners) && anchors.panelCorners.every(isVec) ? anchors.panelCorners.map(L) : null;
  if (!corners && anchors.roofPlane && isVec(anchors.roofPlane.origin)) {
    const rp = anchors.roofPlane;
    corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) =>
      L(rp.origin.clone().addScaledVector(rp.uAxis, (a * rp.size[0]) / 2).addScaledVector(rp.vAxis, (b * rp.size[1]) / 2))
    );
  }
  let roof = null; // pontos { p (lote), s, w, g } do telhado até a frente da laje
  let solidCount = 0;
  if (corners && corners.length >= 3) {
    const arr = { minX: Infinity, maxX: -Infinity, maxZ: -Infinity, y: 0 };
    for (const c of corners) {
      arr.minX = Math.min(arr.minX, c.x);
      arr.maxX = Math.max(arr.maxX, c.x);
      arr.maxZ = Math.max(arr.maxZ, c.z);
    }
    let ny = 0;
    for (const c of corners) {
      if (c.z > arr.maxZ - 0.15) {
        arr.y += c.y;
        ny++;
      }
    }
    arr.y = ny ? arr.y / ny : corners[0].y;
    const xa = Math.min(arr.maxX - 0.2, Math.max(arr.minX + 0.2, line.x));
    let route = null;
    try {
      const probe = makeSurfaceProbe(ctx);
      if (probe) route = roofRoute(ctx, probe, arr, line);
    } catch (err) {
      console.warn("[hero] flow: não foi possível sondar o telhado; usando a rota simples.", err);
    }
    const pts = [];
    if (route) {
      // toco que sai de baixo da borda do conjunto e desce até o telhado
      const first = route.pts[0];
      const yJ = arr.y - 0.035;
      if (yJ - first.y > 0.07) {
        pts.push(new THREE.Vector3(xa, yJ, arr.maxZ - 0.06), new THREE.Vector3(xa, yJ, first.z));
        solidCount = 2;
      }
      for (const p of route.pts) pts.push(p);
      solidCount += route.solidEnd + 1;
    } else {
      // rota simples (sem casa para sondar): um arco por cima até a frente das linhas
      const yHigh = Math.max(arr.y, line.y) + 1.35;
      pts.push(
        new THREE.Vector3(xa, arr.y, arr.maxZ),
        new THREE.Vector3(xa, yHigh, arr.maxZ + 0.3),
        new THREE.Vector3(line.x, yHigh, line.z + 0.62)
      );
      solidCount = 0;
    }
    roof = pts;
  }

  // caminho completo, com a coordenada s em metros
  const dist = (a, b) => a.distanceTo(b);
  const stripA = []; // telhado + testa da laje até o topo das linhas
  let s = 0;
  if (roof) {
    for (let i = 0; i < roof.length; i++) {
      if (i > 0) s += dist(roof[i - 1], roof[i]);
      stripA.push({ p: roof[i], s, w: STYLE_ROOF[0], g: STYLE_ROOF[1] });
    }
    // desce pela frente da laje e volta por baixo dela até as linhas
    const front = roof[roof.length - 1];
    const f2 = new THREE.Vector3(line.x, line.y - 0.03, front.z);
    const f3 = new THREE.Vector3(line.x, line.y - 0.03, line.z + 0.03);
    stripA[stripA.length - 1].w = STYLE_WALL[0];
    s += dist(front, f2);
    stripA.push({ p: f2, s, w: STYLE_WALL[0], g: STYLE_WALL[1] });
    s += dist(f2, f3);
    stripA.push({ p: f3, s, w: STYLE_WALL[0], g: STYLE_WALL[1] });
  }
  const sLineTop = s + (roof ? 0.1 : 0);
  // pé das linhas e bordas das lajes
  const steps = Array.isArray(anchors.stepEdges) ? anchors.stepEdges.filter(isVec).map(L) : [];
  const tray = L(anchors.coinTray);
  let cut = steps.length - 1;
  if (steps.length > 2) {
    let best = Infinity;
    for (let i = 1; i < steps.length; i++) {
      const d = Math.hypot(steps[i].x - tray.x, steps[i].z - tray.z);
      if (d < best - 1e-6) {
        best = d;
        cut = i;
      }
    }
  }
  const lineLen = lineTops.reduce((m, p, i) => Math.max(m, dist(p, lineBots[i])), 0);
  const sLineBot = sLineTop + lineLen;
  const botMid = new THREE.Vector3();
  for (const p of lineBots) botMid.addScaledVector(p, 1 / lineBots.length);
  const foot = steps.length ? steps[0] : botMid;
  const sFoot = sLineBot + 0.1;
  const lineStrips = lineTops.map((top, i) => {
    const out = [];
    if (roof) out.push({ p: stripA[stripA.length - 1].p, s: sLineTop - 0.1, w: STYLE_WALL[0], g: STYLE_WALL[1] });
    out.push({ p: top, s: sLineTop, w: STYLE_LINE[0], g: STYLE_LINE[1] });
    out.push({ p: lineBots[i], s: sLineBot, w: STYLE_LINE[0], g: STYLE_LINE[1] });
    out.push({ p: foot, s: sFoot, w: STYLE_SLAB[0], g: STYLE_SLAB[1] });
    return out;
  });
  const stripC = [{ p: foot, s: sFoot, w: STYLE_SLAB[0], g: STYLE_SLAB[1] }];
  s = sFoot;
  for (let i = 1; i <= cut; i++) {
    s += dist(steps[i - 1], steps[i]);
    stripC.push({ p: steps[i], s, w: STYLE_SLAB[0], g: STYLE_SLAB[1] });
  }
  // linha enterrada: da quina da laje até a borda da base das moedas, rente ao chão
  {
    const last = stripC[stripC.length - 1].p;
    const padR = anchors.coinPad && typeof anchors.coinPad.radius === "number" ? anchors.coinPad.radius : 0.5;
    const yG = 0.045;
    const dx = tray.x - last.x;
    const dz = tray.z - last.z;
    const dl = Math.hypot(dx, dz) || 1;
    const stop = Math.max(0.05, dl - (padR + 0.07));
    const g0 = new THREE.Vector3(last.x + (dx / dl) * Math.min(0.14, stop * 0.4), yG, last.z + (dz / dl) * Math.min(0.14, stop * 0.4));
    const g1 = new THREE.Vector3(last.x + (dx / dl) * stop, yG, last.z + (dz / dl) * stop);
    const g2 = new THREE.Vector3(last.x + (dx / dl) * (stop + 0.1), tray.y + 0.03, last.z + (dz / dl) * (stop + 0.1));
    s += dist(last, g0);
    stripC.push({ p: g0, s, w: STYLE_LAWN[0], g: STYLE_LAWN[1] });
    s += dist(g0, g1);
    stripC.push({ p: g1, s, w: STYLE_LAWN[0], g: STYLE_LAWN[1] });
    s += dist(g1, g2);
    stripC.push({ p: g2, s, w: STYLE_LAWN[0] * 0.8, g: STYLE_LAWN[1] });
  }
  const pathLength = s;
  const staticPhase = sLineTop + lineLen * 0.42;

  // --- fitas -----------------------------------------------------------------------------------
  const pos = [];
  const tan = [];
  const data = [];
  const index = [];
  const tg = new THREE.Vector3();
  const addStrip = (points) => {
    const pts = fillet(points);
    if (pts.length < 2) return;
    const base = pos.length / 3;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)].p;
      const b = pts[Math.min(pts.length - 1, i + 1)].p;
      tg.subVectors(b, a);
      if (tg.lengthSq() < 1e-10) tg.set(0, 1, 0);
      tg.normalize().transformDirection(lotMatrix);
      const wp = Wd(pts[i].p);
      for (const side of [-1, 1]) {
        pos.push(wp.x, wp.y, wp.z);
        tan.push(tg.x, tg.y, tg.z);
        data.push(side, pts[i].s, pts[i].w, pts[i].g);
      }
      if (i > 0) {
        const k = base + (i - 1) * 2;
        index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
  };
  // direções do lote -> mundo (só rotação em torno de Y)
  const lotMatrix = new THREE.Matrix4().makeBasis(lot.rightDir, new THREE.Vector3(0, 1, 0), lot.frontDir);
  if (stripA.length > 1) addStrip(stripA);
  for (const st of lineStrips) addStrip(st);
  addStrip(stripC);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aTan", new THREE.Float32BufferAttribute(tan, 3));
  geo.setAttribute("aData", new THREE.Float32BufferAttribute(data, 4));
  geo.setIndex(index);
  geo.computeBoundingSphere();

  const bloom = !!(ctx.tierCfg && ctx.tierCfg.bloom);
  const U = {
    uFlow: { value: new THREE.Vector4(staticPhase, 0, 4, 4) },
    uShape: { value: new THREE.Vector4(0, 0.15, 0.55, 0.05) },
    uView: { value: new THREE.Vector4(600, MIN_HALF_PX, DEPTH_BIAS, RIBBON_HALF) },
    uColor: { value: new THREE.Color(1.0, 0.43, 0.04) },
    uHot: { value: new THREE.Color(1.0, 0.82, 0.45) },
    uHalo: { value: bloom ? 1.0 : 1.5 },
  };
  const mat = new THREE.ShaderMaterial({
    name: "hero-flow",
    uniforms: U,
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
    fog: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "flow-pulses";
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  mesh.visible = false;
  object.add(mesh);

  // --- eletroduto do telhado (sólido) ----------------------------------------------------------------
  let conduit = null;
  if (roof && solidCount >= 2) {
    const gb = new GeoBuilder();
    const tube = 0xa9afb5;
    const fitting = 0x8d9399;
    const segs = ctx.tier === "low" ? 5 : 8;
    const wpts = roof.slice(0, solidCount).map(Wd);
    for (let i = 1; i < wpts.length; i++) gb.tube(wpts[i - 1], wpts[i], TUBE_R, TUBE_R, segs, tube, { smooth: true, caps: false });
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromRotationMatrix(lotMatrix);
    const one = new THREE.Vector3();
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const box = (p, sx, sy, sz, color) => {
      m4.compose(p, q, one.set(sx, sy, sz));
      gb.addGeometry(boxGeo, color, m4);
    };
    // conduletes nas quinas e caixas de passagem nas pontas
    for (let i = 1; i < wpts.length - 1; i++) box(wpts[i], TUBE_R * 2.7, TUBE_R * 2.7, TUBE_R * 2.7, fitting);
    box(wpts[0], 0.16, 0.07, 0.12, fitting);
    box(wpts[wpts.length - 1], 0.14, 0.1, 0.09, fitting);
    boxGeo.dispose();
    const cmat = makeStyledMaterial(ctx.uniforms, { roughness: 0.48, metalness: 0.35 }, { key: "flow-conduit" });
    fixWinding(gb, 0);
    conduit = new THREE.Mesh(gb.build(), cmat);
    conduit.name = "flow-conduit";
    conduit.castShadow = false;
    conduit.receiveShadow = true;
    object.add(conduit);
  }

  // --- estado ----------------------------------------------------------------------------------
  let amp = 0;
  let phase = staticPhase;
  let first = true;
  let boosted = false;

  const setLedBoost = (k) => {
    const leds = ctx.leds;
    const u = leds && leds.uniforms && leds.uniforms.uLedBoost;
    if (!u || !u.value) return;
    u.value.y = k;
    u.value.z = k;
  };

  return {
    object,
    /** Para depuração e para o shell: comprimento do caminho e onde ficam as linhas (m). */
    path: { length: pathLength, lineTop: sLineTop, lineBottom: sLineBot, foot: sFoot },
    update(state, t, dt) {
      const env = ctx.env;
      const motion = ctx.motion || "full";
      const share = clamp01(state && state.share ? state.share : 0);
      const target = state && state.status === "generating" ? smoothstep(0, 0.02, share) : 0;
      if (first || motion !== "full" || !(dt > 0)) amp = target;
      else amp = damp(amp, target, 0.3, dt);
      first = false;
      if (amp < 0.004) {
        amp = target > 0 ? amp : 0;
        if (mesh.visible) mesh.visible = false;
        if (boosted) {
          setLedBoost(1);
          boosted = false;
        }
        return;
      }
      mesh.visible = true;

      // quantidade e velocidade proporcionais ao share; dois trens de pulsos em fusão para a contagem variar sem saltos
      const spacing = lerp(5.4, 1.45, Math.pow(share, 0.65));
      const n = Math.max(1, pathLength / spacing);
      const nA = Math.floor(n);
      const speed = lerp(1.0, 3.3, share);
      if (motion === "full") {
        phase += speed * dt;
        if (phase >= pathLength) phase -= pathLength * Math.floor(phase / pathLength);
      } else {
        phase = (staticPhase + speed * (t || 0)) % pathLength;
      }
      const lights = env ? env.lights : 0;
      const day = env ? env.day : 1;
      const dim = env ? 1 - 0.3 * Math.max(env.cover * 0.6, env.rain) : 1;
      U.uFlow.value.set(phase, amp * lerp(3.0, lerp(4.2, 5.4, day) * dim, 1 - lights) * (0.68 + 0.32 * share), pathLength / nA, pathLength / (nA + 1));
      // ao anoitecer o dourado fica mais saturado, para não virar branco sob o bloom ao lado do LED branco-quente
      U.uColor.value.setRGB(1.0, lerp(0.43, 0.3, lights), lerp(0.04, 0.008, lights));
      U.uShape.value.set(n - nA, lerp(0.13, 0.17, share), lerp(0.55, 0.9, share), 0.055);

      // ao anoitecer os LEDs da casa cedem um pouco para o dourado aparecer
      const k = 1 - 0.68 * amp * lights;
      // com as luzes da casa acesas o halo dos pulsos alarga, para o dourado destacar do LED branco-quente
      U.uView.value.w = RIBBON_HALF * (1 + 0.7 * lights);
      if (k < 0.999 || boosted) {
        setLedBoost(k);
        boosted = k < 0.999;
      }
    },
    setTheme() {},
    resize(width, height) {
      if (height > 0) U.uView.value.x = height;
    },
    dispose() {
      if (boosted) setLedBoost(1);
      geo.dispose();
      mat.dispose();
      if (conduit) {
        conduit.geometry.dispose();
        conduit.material.dispose();
      }
    },
  };
}
