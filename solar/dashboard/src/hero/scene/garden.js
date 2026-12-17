// Jardim da casa real (V2): é a vegetação que "vende" a semelhança com o vídeo do dono.
//   - palmeira jovem do gramado: estipe fino e anelado, bainha avermelhada no terço de cima, folhas pinadas
//     arqueadas e plumosas (geometria opaca, folíolo por folíolo; nada de cartões com alfa);
//   - canteiro redondo de florzinhas brancas, rosa e amarelas ao pé dela;
//   - quatro arbustos redondos podados na faixa de seixo;
//   - arbustos amarelo-esverdeados (tipo cróton) e vermelhos (tipo cordiline) ao pé da parede de pedra;
//   - plantas baixas no canteiro da direita e junto ao muro;
//   - GRAMADO de verdade em mid/high: tufos de lâminas instanciados sobre toda a grama que a casa desenha
//     (inclusive as juntas de grama da entrada de carros); no tier low fica só a textura da casa;
//   - dois ou três coqueiros atrás do fundo do lote, esmaecidos, só para dar o tom do lugar.
//
// Tudo é semeado (ctx.makeRng) e fica em coordenadas de MUNDO (as âncoras já vêm em mundo). São 3 ou 4 chamadas
// de desenho: plantas (uma malha fundida), gramado (instanciado), coqueiros (uma malha fundida).
// O vento mora no vertex shader: aux = (amplitude do balanço em metros, fase, tremor, acaso); a força cresce
// com chuva e trovoada. As frequências dividem 3600 s, então o laço de uTime fecha sem salto.
import * as THREE from "three";
import { clamp01, damp, hashSeed, makeStyledMaterial, mulberry32 } from "./materials.js";
import { CLOUD_SHADE_GLSL, cloudShadeUniform } from "./clouds.js";

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
/** Frequência angular mais próxima que fecha um número inteiro de ciclos em 3600 s. */
const loopFreq = (w) => (Math.max(1, Math.round((w * 3600) / TAU)) * TAU) / 3600;
const glf = (v) => {
  const s = String(Number(v.toFixed(6)));
  return s.includes(".") || s.includes("e") ? s : s + ".0";
};
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Cor hex (sRGB) -> [r, g, b] linear. */
const _col = new THREE.Color();
function C(hex) {
  _col.set(hex);
  return [_col.r, _col.g, _col.b];
}
const mixC = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const mulC = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

/** Direção (x, z) do vento no mundo: atravessa o quadro da câmera padrão, vindo do lado do mar (leste). */
function windVector(ctx) {
  const lot = ctx.lot;
  const cam = ctx.house && ctx.house.camera;
  const az = (cam && isNum(cam.azimuthDeg) ? cam.azimuthDeg : -33) * DEG;
  let x = 1;
  let z = 0;
  if (lot && lot.rightDir && lot.frontDir) {
    x = lot.rightDir.x * Math.cos(az) - lot.frontDir.x * Math.sin(az);
    z = lot.rightDir.z * Math.cos(az) - lot.frontDir.z * Math.sin(az);
  }
  if (x > 0) {
    x = -x;
    z = -z;
  }
  const len = Math.hypot(x, z) || 1;
  return [x / len, z / len];
}

// ---------------------------------------------------------------------------------------------
// Construtor de geometria fundida: posição, normal, cor e aux (balanço) por vértice
// ---------------------------------------------------------------------------------------------

class PlantBatch {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
    this.a = [];
  }

  get triangles() {
    return this.p.length / 9;
  }

  _v(P, N, Cc, A) {
    this.p.push(P[0], P[1], P[2]);
    this.n.push(N[0], N[1], N[2]);
    this.c.push(Cc[0], Cc[1], Cc[2]);
    this.a.push(A[0], A[1], A[2], A[3]);
  }

  /** Triângulo com normais por vértice; a ordem é corrigida para a face da frente olhar para as normais. */
  tri(A, B, Cp, nA, nB, nC, cA, cB, cC, aA, aB, aC) {
    const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2];
    const vx = Cp[0] - A[0], vy = Cp[1] - A[1], vz = Cp[2] - A[2];
    const fx = uy * vz - uz * vy;
    const fy = uz * vx - ux * vz;
    const fz = ux * vy - uy * vx;
    const d = fx * (nA[0] + nB[0] + nC[0]) + fy * (nA[1] + nB[1] + nC[1]) + fz * (nA[2] + nB[2] + nC[2]);
    this._v(A, nA, cA, aA);
    if (d >= 0) {
      this._v(B, nB, cB, aB);
      this._v(Cp, nC, cC, aC);
    } else {
      this._v(Cp, nC, cC, aC);
      this._v(B, nB, cB, aB);
    }
  }

  geometry() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    geo.setAttribute("aux", new THREE.Float32BufferAttribute(this.a, 4));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    // folga para o balanço do vento não sair do volume de corte
    if (geo.boundingSphere) geo.boundingSphere.radius += 0.8;
    return geo;
  }
}

const norm3 = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/**
 * Folha em tira (5 vértices, 3 triângulos): nasce em `base`, segue `dir` por `len` e pende com a gravidade.
 * o = { arch, cup, roll, baseW, colA, colB, sway0, sway1, phase, flutter, rnd }
 */
function addLeaf(B, base, dir, len, width, o) {
  let sx = -dir[2];
  let sz = dir[0];
  let sl = Math.hypot(sx, sz);
  if (sl < 1e-3) {
    sx = 1;
    sz = 0;
    sl = 1;
  }
  let side = [sx / sl, 0, sz / sl];
  if (o.roll) {
    const k = cross3(dir, side);
    const cr = Math.cos(o.roll);
    const sr = Math.sin(o.roll);
    side = norm3([side[0] * cr + k[0] * sr, side[1] * cr + k[1] * sr, side[2] * cr + k[2] * sr]);
  }
  const arch = o.arch || 0;
  const at = (s) => [base[0] + dir[0] * len * s, base[1] + dir[1] * len * s - arch * len * s * s, base[2] + dir[2] * len * s];
  const mid = at(0.52);
  const tip = at(1);
  const tan = norm3([dir[0], dir[1] - arch * 1.04, dir[2]]);
  let n = norm3(cross3(side, tan));
  if (n[1] < 0) n = [-n[0], -n[1], -n[2]];
  const cup = (o.cup || 0) * width;
  const wb = width * (o.baseW === undefined ? 0.3 : o.baseW) * 0.5;
  const wm = width * 0.5;
  const b0 = [base[0] - side[0] * wb, base[1] - side[1] * wb, base[2] - side[2] * wb];
  const b1 = [base[0] + side[0] * wb, base[1] + side[1] * wb, base[2] + side[2] * wb];
  const m0 = [mid[0] - side[0] * wm + n[0] * cup, mid[1] - side[1] * wm + n[1] * cup, mid[2] - side[2] * wm + n[2] * cup];
  const m1 = [mid[0] + side[0] * wm + n[0] * cup, mid[1] + side[1] * wm + n[1] * cup, mid[2] + side[2] * wm + n[2] * cup];
  const tilt = (o.cup || 0) * 1.6;
  const n0 = norm3([n[0] + side[0] * tilt, n[1] + side[1] * tilt, n[2] + side[2] * tilt]);
  const n1 = norm3([n[0] - side[0] * tilt, n[1] - side[1] * tilt, n[2] - side[2] * tilt]);
  const cA = o.colA;
  const cB = o.colB;
  const cM = mixC(cA, cB, 0.55);
  const ph = o.phase || 0;
  const rnd = o.rnd || 0;
  const s0 = o.sway0 || 0;
  const s1 = o.sway1 === undefined ? s0 : o.sway1;
  const fl = o.flutter || 0;
  const aB = [s0, ph, 0, rnd];
  const aM = [mix(s0, s1, 0.4), ph, fl * 0.4, rnd];
  const aT = [s1, ph, fl, rnd];
  B.tri(b0, b1, m1, n, n, n1, cA, cA, cM, aB, aB, aM);
  B.tri(b0, m1, m0, n, n1, n0, cA, cM, cM, aB, aM, aM);
  B.tri(m0, m1, tip, n0, n1, n, cM, cM, cB, aM, aM, aT);
}

/** Tubo por anéis: pts[i] = [x,y,z], radii[i]; colFn(i, j) -> cor; auxFn(i) -> aux. Normais suaves. */
function addTube(B, pts, radii, seg, colFn, auxFn) {
  const rings = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const t = norm3([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
    const ref = Math.abs(t[1]) > 0.94 ? [1, 0, 0] : [0, 1, 0];
    const bx = norm3(cross3(ref, t));
    const by = cross3(t, bx);
    const row = [];
    for (let j = 0; j < seg; j++) {
      const ang = (j / seg) * TAU;
      const nx = bx[0] * Math.cos(ang) + by[0] * Math.sin(ang);
      const ny = bx[1] * Math.cos(ang) + by[1] * Math.sin(ang);
      const nz = bx[2] * Math.cos(ang) + by[2] * Math.sin(ang);
      row.push({ p: [pts[i][0] + nx * radii[i], pts[i][1] + ny * radii[i], pts[i][2] + nz * radii[i]], n: [nx, ny, nz] });
    }
    rings.push(row);
  }
  for (let i = 0; i < n - 1; i++) {
    const a0 = auxFn(i);
    const a1 = auxFn(i + 1);
    for (let j = 0; j < seg; j++) {
      const j2 = (j + 1) % seg;
      const p00 = rings[i][j];
      const p01 = rings[i][j2];
      const p10 = rings[i + 1][j];
      const p11 = rings[i + 1][j2];
      const c0 = colFn(i, j);
      const c1 = colFn(i + 1, j);
      B.tri(p00.p, p01.p, p11.p, p00.n, p01.n, p11.n, c0, c0, c1, a0, a0, a1);
      B.tri(p00.p, p11.p, p10.p, p00.n, p11.n, p10.n, c0, c1, c1, a0, a1, a1);
    }
  }
}

/**
 * Folha pinada: ráquis curvo (ângulo com a vertical cresce de `inc` a `inc + bend`) e folíolos dos dois lados.
 * o = { segs, pairs, rachisR, rachisCol, leafLen, leafWidth, leafArch, lift, plume, colA, colB, sway0, sway1,
 *       phase, flutter, tubeSeg, start }
 */
function addFrond(B, origin, azim, inc, bend, length, o, rng) {
  const hx = Math.cos(azim);
  const hz = Math.sin(azim);
  const S = o.segs;
  const pts = [];
  const tans = [];
  let x = origin[0];
  let y = origin[1];
  let z = origin[2];
  for (let i = 0; i <= S; i++) {
    const th = inc + bend * Math.pow(i / S, 1.5);
    pts.push([x, y, z]);
    tans.push([hx * Math.sin(th), Math.cos(th), hz * Math.sin(th)]);
    const thm = inc + bend * Math.pow((i + 0.5) / S, 1.5);
    const step = length / S;
    x += hx * Math.sin(thm) * step;
    y += Math.cos(thm) * step;
    z += hz * Math.sin(thm) * step;
  }
  const swayAt = (s) => o.sway0 + (o.sway1 - o.sway0) * Math.pow(s, 1.5);
  const radii = pts.map((_, i) => o.rachisR * (1 - 0.72 * (i / S)));
  addTube(
    B,
    pts,
    radii,
    o.tubeSeg || 4,
    (i) => mixC(o.rachisCol, o.colB, 0.25 + 0.4 * (i / S)),
    (i) => [swayAt(i / S), o.phase, 0, 0]
  );
  // ponta: fecha o ráquis com um folíolo terminal
  const side = [-hz, 0, hx];
  const start = o.start === undefined ? 0.14 : o.start;
  for (let j = 0; j < o.pairs; j++) {
    const s = start + (0.985 - start) * ((j + 0.5) / o.pairs);
    const f = s * S;
    const i0 = Math.min(S - 1, Math.floor(f));
    const k = f - i0;
    const p = [mix(pts[i0][0], pts[i0 + 1][0], k), mix(pts[i0][1], pts[i0 + 1][1], k), mix(pts[i0][2], pts[i0 + 1][2], k)];
    const t = norm3([mix(tans[i0][0], tans[i0 + 1][0], k), mix(tans[i0][1], tans[i0 + 1][1], k), mix(tans[i0][2], tans[i0 + 1][2], k)]);
    const nrm = cross3(side, t); // lado de cima (adaxial) da folha
    const profile = mix(0.55, 1, sstep(0.08, 0.4, s)) * mix(1, 0.34, sstep(0.62, 1, s));
    const alpha = mix(30, 58, s) * DEG;
    for (let sg = -1; sg <= 1; sg += 2) {
      const lift = o.lift + (o.plume ? ((j + (sg > 0 ? 1 : 0)) % 2 ? o.plume : -o.plume * 0.35) : 0) + (rng() - 0.5) * 0.16;
      const d = norm3([
        side[0] * sg * Math.cos(alpha) + t[0] * Math.sin(alpha) + nrm[0] * lift,
        side[1] * sg * Math.cos(alpha) + t[1] * Math.sin(alpha) + nrm[1] * lift,
        side[2] * sg * Math.cos(alpha) + t[2] * Math.sin(alpha) + nrm[2] * lift,
      ]);
      const len = o.leafLen * profile * (0.86 + 0.28 * rng());
      const shade = 0.86 + 0.3 * rng();
      const sw = swayAt(s);
      addLeaf(B, p, d, len, o.leafWidth * (0.72 + 0.28 * profile), {
        arch: o.leafArch * (0.75 + 0.5 * rng()),
        cup: 0.22,
        baseW: 0.45,
        colA: mulC(o.colA, shade),
        colB: mulC(o.colB, shade),
        sway0: sw,
        sway1: sw + o.flutter * 0.6,
        phase: o.phase,
        flutter: o.flutter,
        rnd: rng(),
      });
      if (o.bushy) {
        // folha plumosa: uma segunda fileira de folíolos, mais em pé e mais curta, enche a copa
        const up = o.bushy * (0.7 + 0.6 * rng());
        const d2 = norm3([
          side[0] * sg * Math.cos(alpha) * 0.7 + t[0] * Math.sin(alpha) + nrm[0] * up,
          side[1] * sg * Math.cos(alpha) * 0.7 + t[1] * Math.sin(alpha) + nrm[1] * up,
          side[2] * sg * Math.cos(alpha) * 0.7 + t[2] * Math.sin(alpha) + nrm[2] * up,
        ]);
        const shade2 = shade * (0.94 + 0.16 * rng());
        addLeaf(B, p, d2, len * (0.62 + 0.25 * rng()), o.leafWidth * (0.66 + 0.24 * profile), {
          arch: o.leafArch * (0.9 + 0.5 * rng()),
          cup: 0.22,
          baseW: 0.45,
          colA: mulC(o.colA, shade2),
          colB: mulC(o.colB, shade2 * 1.06),
          sway0: sw,
          sway1: sw + o.flutter * 0.7,
          phase: o.phase,
          flutter: o.flutter,
          rnd: rng(),
        });
      }
    }
  }
  // folíolo terminal
  addLeaf(B, pts[S], tans[S], o.leafLen * 0.42, o.leafWidth * 0.8, {
    arch: o.leafArch * 0.5,
    cup: 0.2,
    baseW: 0.5,
    colA: o.colA,
    colB: o.colB,
    sway0: o.sway1,
    sway1: o.sway1 + o.flutter,
    phase: o.phase,
    flutter: o.flutter,
    rnd: rng(),
  });
  return pts;
}

/** Tufo de folhas que nasce de um ponto/haste: usado para cróton, cordiline, plantas verdes e ramos do canteiro. */
function addLeafCluster(B, cx, cy, cz, o, rng) {
  const golden = 2.399963;
  const a0 = rng() * TAU;
  for (let i = 0; i < o.count; i++) {
    const u = (i + 0.5) / o.count; // 0 = folhas de baixo (mais abertas), 1 = miolo (mais em pé)
    const az = a0 + i * golden + (rng() - 0.5) * 0.5;
    const spread = mix(o.spreadOuter, o.spreadInner, u) * DEG * (0.85 + 0.3 * rng());
    const d = [Math.cos(az) * Math.sin(spread), Math.cos(spread), Math.sin(az) * Math.sin(spread)];
    const h = o.stem * (0.15 + 0.85 * u) * (0.8 + 0.4 * rng());
    const r0 = o.stemR * rng();
    const base = [cx + Math.cos(az) * r0, cy + h, cz + Math.sin(az) * r0];
    const len = mix(o.len[0], o.len[1], rng()) * (o.innerScale ? mix(1, o.innerScale, u) : 1);
    const pick = o.pick(u, rng);
    const k = 0.82 + 0.36 * rng();
    const ao = mix(o.ao === undefined ? 0.62 : o.ao, 1, sstep(0, 0.6, u + (rng() - 0.5) * 0.3));
    addLeaf(B, base, d, len, o.width * (0.85 + 0.3 * rng()), {
      arch: o.arch * (0.7 + 0.6 * rng()),
      cup: o.cup,
      roll: (rng() - 0.5) * 0.5,
      baseW: o.baseW,
      colA: mulC(pick[0], k * ao * 0.82),
      colB: mulC(pick[1], k * mix(ao, 1, 0.5)),
      sway0: 0,
      sway1: o.sway * len,
      phase: o.phase + rng() * 0.8,
      flutter: o.flutter * len,
      rnd: rng(),
    });
  }
}

/** Florzinha de 5 pétalas (10 triângulos) + miolo (3), voltada para `n`. */
function addFlower(B, c, n, size, petal, centre, aux, rng) {
  const ref = Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const u = norm3(cross3(ref, n));
  const v = cross3(n, u);
  const a0 = rng() * TAU;
  const dirAt = (ang, r, lift) => [
    c[0] + (u[0] * Math.cos(ang) + v[0] * Math.sin(ang)) * r + n[0] * lift,
    c[1] + (u[1] * Math.cos(ang) + v[1] * Math.sin(ang)) * r + n[1] * lift,
    c[2] + (u[2] * Math.cos(ang) + v[2] * Math.sin(ang)) * r + n[2] * lift,
  ];
  const cIn = mulC(petal, 0.86);
  for (let i = 0; i < 5; i++) {
    const ang = a0 + (i / 5) * TAU;
    const l = dirAt(ang - 0.42, size * 0.62, size * 0.1);
    const r = dirAt(ang + 0.42, size * 0.62, size * 0.1);
    const tip = dirAt(ang, size, size * 0.2);
    B.tri(c, l, tip, n, n, n, cIn, petal, petal, aux, aux, aux);
    B.tri(c, tip, r, n, n, n, cIn, petal, petal, aux, aux, aux);
  }
  const cc = [c[0] + n[0] * size * 0.12, c[1] + n[1] * size * 0.12, c[2] + n[2] * size * 0.12];
  for (let i = 0; i < 3; i++) {
    const p0 = dirAt(a0 + (i / 3) * TAU, size * 0.24, size * 0.1);
    const p1 = dirAt(a0 + ((i + 1) / 3) * TAU, size * 0.24, size * 0.1);
    B.tri(cc, p0, p1, n, n, n, centre, centre, centre, aux, aux, aux);
  }
}

/** Arbusto redondo podado: esfera granulada e levemente irregular + folhinhas na casca (mid/high). */
function addBush(B, ico, cx, cy, cz, r, o, rng) {
  const s1 = rng() * 10;
  const s2 = rng() * 10;
  const s3 = rng() * 10;
  const lump = (x, y, z) =>
    1 + 0.055 * Math.sin(x * 4.1 + s1) * Math.sin(y * 3.3 + s2) + 0.04 * Math.sin(z * 4.7 + s3) * Math.sin(x * 2.9 + s2) + 0.025 * Math.sin(y * 7.3 + s3 + x * 5.1);
  const squash = 0.9;
  const speck = (x, y, z) => {
    const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s1) * 43758.5453;
    return h - Math.floor(h);
  };
  const colAt = (y, k) => {
    // topo mais claro e amarelado (broto novo), saia mais escura (sombra própria)
    const t = sstep(-0.75, 0.85, y);
    const base = mixC(o.dark, o.light, t * (0.55 + 0.45 * k));
    return mulC(base, mix(0.5, 1, sstep(-1, 0.1, y)) * (0.84 + 0.3 * k));
  };
  const pos = ico.attributes.position;
  const P = [];
  const N = [];
  const Cc = [];
  const aux = [0, 0, 0, 0];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const k = lump(x, y, z) * r;
    P.push([cx + x * k, cy + y * k * squash, cz + z * k]);
    N.push(norm3([x, y / squash, z]));
    Cc.push(colAt(y, speck(Math.round(x * 500), Math.round(y * 500), Math.round(z * 500))));
  }
  for (let i = 0; i < pos.count; i += 3) {
    B.tri(P[i], P[i + 1], P[i + 2], N[i], N[i + 1], N[i + 2], Cc[i], Cc[i + 1], Cc[i + 2], aux, aux, aux);
  }
  // folhinhas: quebram a silhueta e dão o grão de "bolinha podada"
  for (let i = 0; i < o.leaves; i++) {
    // altura estratificada e azimute ao acaso: a espiral áurea alinhava as folhas em listras de melão
    const y = 1 - ((i + rng()) / o.leaves) * 1.62; // do topo até um pouco abaixo do equador
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const az = rng() * TAU;
    const x = Math.cos(az) * rad;
    const z = Math.sin(az) * rad;
    const k = lump(x, y, z) * r * (0.97 + 0.05 * rng());
    const base = [cx + x * k, cy + y * k * squash, cz + z * k];
    // direção: para fora, deitada para um lado ao acaso
    const ta = rng() * TAU;
    const ref = Math.abs(y) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const tu = norm3(cross3(ref, [x, y, z]));
    const tv = cross3([x, y, z], tu);
    const lean = 0.7 + 0.7 * rng();
    const d = norm3([
      x + (tu[0] * Math.cos(ta) + tv[0] * Math.sin(ta)) * lean,
      y + (tu[1] * Math.cos(ta) + tv[1] * Math.sin(ta)) * lean + 0.25,
      z + (tu[2] * Math.cos(ta) + tv[2] * Math.sin(ta)) * lean,
    ]);
    const kk = rng();
    const c0 = colAt(y, kk);
    const len = o.leafLen * (0.75 + 0.5 * rng());
    addLeaf(B, base, d, len, len * 0.62, {
      arch: 0.08,
      cup: 0.2,
      baseW: 0.35,
      colA: mulC(c0, 0.9),
      colB: mulC(mixC(c0, o.tip, 0.45 * sstep(-0.2, 0.9, y)), 1.12),
      sway0: 0,
      sway1: 0.004,
      phase: o.phase,
      flutter: 0.003,
      rnd: rng(),
    });
  }
}

// ---------------------------------------------------------------------------------------------
// GLSL
// ---------------------------------------------------------------------------------------------

const F1 = glf(loopFreq(1.15));
const F2 = glf(loopFreq(2.05));
const F3 = glf(loopFreq(5.3));
const G1 = glf(loopFreq(1.7));
const G2 = glf(loopFreq(2.9));

const PLANT_VERTEX_PARS = /* glsl */ `
uniform float uTime;
uniform vec4 uWind; // xy = direção (x, z) no mundo, z = força, w = reserva
`;
const PLANT_VERTEX = /* glsl */ `
{
  float hPh = aux.y;
  float hS = sin(uTime * ${F1} + hPh) * 0.6 + sin(uTime * ${F2} + hPh * 1.9 + 1.3) * 0.4;
  float hAmp = aux.x * uWind.z;
  transformed.xz += uWind.xy * (hAmp * (0.45 + 0.8 * hS));
  transformed.y -= hAmp * (0.1 + 0.12 * hS);
  transformed.y += aux.z * uWind.z * sin(uTime * ${F3} + aux.w * 6.2832 + hPh * 3.0);
}
`;
const GLOW_PARS = /* glsl */ `
uniform vec3 uLedColor;
uniform float uLedNight;
uniform vec4 uGlowPts[8]; // xyz = ponto de luz quente (mundo), w = potência
vec3 hGardenGlow(vec3 p) {
  float g = 0.0;
  for (int i = 0; i < 8; i++) {
    vec3 d = uGlowPts[i].xyz - p;
    float r2 = dot(d, d);
    g += uGlowPts[i].w / (0.035 + r2) * (1.0 - smoothstep(0.4, 4.0, r2));
  }
  return uLedColor * (min(g, 2.4) * uLedNight);
}
`;
const FOLIAGE_PARS = /* glsl */ `
uniform vec3 uLightDir;
${GLOW_PARS}
${CLOUD_SHADE_GLSL}
`;
// Folha fina deixa passar luz: quando a luz vem por trás, a normal é dobrada para o lado dela (com perda).
// Depois a normal é puxada um pouco para cima: a copa pega a luz do céu por inteiro e não fica chapada no escuro.
const FOLIAGE_NORMAL = /* glsl */ `
{
  vec3 hL = normalize((viewMatrix * vec4(uLightDir, 0.0)).xyz);
  float hNdl = dot(normal, hL);
  if (hNdl < 0.0) normal = normalize(normal - 1.62 * hNdl * hL);
  vec3 hUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  normal = normalize(mix(normal, hUp, 0.34));
}
`;

/**
 * @param {object} ctx contexto dos builders (ver index.js)
 * @returns {{ object: THREE.Group, update: Function, setTheme: Function, dispose: Function }}
 */
export function buildGarden(ctx) {
  const { anchors, uniforms } = ctx;
  const detail = ctx.tierCfg && isNum(ctx.tierCfg.detail) ? ctx.tierCfg.detail : ctx.tier === "low" ? 0 : ctx.tier === "high" ? 2 : 1;
  const group = new THREE.Group();
  group.name = "garden";
  const rngFor = (salt) => (ctx.makeRng ? ctx.makeRng("garden-" + salt) : mulberry32(hashSeed(ctx.seed || 1, "garden-" + salt)));
  const groundY = isNum(anchors.groundY) ? anchors.groundY : 0;
  const colors = (ctx.house && ctx.house.colors) || {};
  const lawnHex = typeof colors.lawn === "string" ? colors.lawn : "#3f8f2f";
  const wind = windVector(ctx);
  const tmp = new THREE.Vector3();
  const tmp2 = new THREE.Vector3();
  const lot = ctx.lot;

  // --- luz quente dos LEDs sobre as plantas (pontos analíticos, sem luzes de verdade) ---------------
  const glowPts = [];
  for (let i = 0; i < 8; i++) glowPts.push(new THREE.Vector4(0, -1000, 0, 0));
  {
    let k = 0;
    const put = (v, yOff, power) => {
      if (k < 8 && v && v.isVector3) glowPts[k++].set(v.x, v.y + yOff, v.z, power);
    };
    const spots = Array.isArray(anchors.gardenSpots) ? anchors.gardenSpots : [];
    for (let i = 0; i < Math.min(4, spots.length); i++) put(spots[i], 0.12, 0.034);
    const se = Array.isArray(anchors.stepEdges) ? anchors.stepEdges : [];
    if (se.length >= 5) {
      put(tmp.copy(se[1]).lerp(se[2], 0.5), 0, 0.03);
      put(tmp.copy(se[3]).lerp(se[4], 0.3), 0, 0.03);
      put(tmp.copy(se[3]).lerp(se[4], 0.85), 0, 0.03);
    }
    const ll = Array.isArray(anchors.ledLines) ? anchors.ledLines : [];
    if (ll.length >= 2 && ll[0][1] && ll[1][1]) put(tmp.copy(ll[0][1]).lerp(ll[1][1], 0.5), 0.45, 0.045);
  }
  const fallbackLedColor = { value: new THREE.Color(1.0, 0.62, 0.3) };
  const U = {
    uWind: { value: new THREE.Vector4(wind[0], wind[1], 0.35, 0) },
    uGlowPts: { value: glowPts },
    uLedColor: uniforms.uLedColor || fallbackLedColor,
    uLedNight: uniforms.uLedNight || uniforms.uLights,
    uLightDir: uniforms.uLightDir,
    uHaze: { value: new THREE.Color(0.6, 0.7, 0.85) },
    uCloudShade: cloudShadeUniform(ctx),
  };

  // =============================================================================================
  // Plantas do jardim (uma malha fundida)
  // =============================================================================================
  const B = new PlantBatch();

  // --- palmeira jovem ---------------------------------------------------------------------------
  const palm = anchors.palm;
  if (palm && isNum(palm.x) && isNum(palm.z)) {
    const rng = rngFor("palm");
    const H = Math.min(6, Math.max(2, isNum(palm.height) ? palm.height : 3.5));
    const k = H / 3.5;
    const trunkH = 2.3 * k;
    const leanA = rng() * TAU;
    const leanX = Math.cos(leanA) * 0.08 * k;
    const leanZ = Math.sin(leanA) * 0.08 * k;
    const tSeg = detail === 0 ? 6 : 9;
    const swayTop = 0.045 * k;
    const split = 0.47; // onde começa a bainha avermelhada
    const greyA = C("#b3ab95");
    const greenish = C("#93996f");
    const scar = C("#6f6a58");
    const sheathA = C("#9c5f50");
    const sheathB = C("#c28d79");
    const sheathPale = C("#c2a596");
    const sheathTop = C("#8f965f");
    const radiusAt = (t) => {
      let r = 0.047 * k;
      r *= 1 + 0.6 * Math.pow(1 - Math.min(1, t / 0.07), 2); // pé alargado
      r *= mix(1, 0.84, sstep(0.05, split, t));
      if (t > split) {
        const u = (t - split) / (1 - split);
        r = 0.047 * k * (0.9 + 0.42 * Math.sin(Math.PI * Math.pow(u, 0.75)) - 0.2 * u); // fuso da bainha
      }
      return r;
    };
    // anéis: (t, fator do raio, cor base). Abaixo da bainha, cada nó é uma cinta escura e saliente.
    const ringT = [];
    const ringK = [];
    const ringC = [];
    const ring = (t, kr, col) => {
      ringT.push(t);
      ringK.push(kr);
      ringC.push(col);
    };
    const nodes = detail === 0 ? 8 : 15;
    for (let i = 0; i < nodes; i++) {
      const t0 = (split * i) / nodes;
      const dt = split / nodes;
      const tone = mulC(mixC(greyA, greenish, sstep(0.15, split, t0) * 0.65), mix(0.74, 1, sstep(0, 0.12, t0)) * (0.94 + 0.1 * rng()));
      ring(t0, 1, tone);
      if (detail === 0) {
        ring(t0 + dt * 0.8, 1.06, mixC(tone, scar, 0.55));
      } else {
        ring(t0 + dt * 0.7, 1, tone);
        ring(t0 + dt * 0.78, 1.07, mixC(tone, scar, 0.6));
        ring(t0 + dt * 0.93, 1.07, mixC(tone, scar, 0.45));
      }
    }
    const sheathRings = detail === 0 ? 6 : 11;
    for (let i = 0; i <= sheathRings; i++) {
      const u = i / sheathRings;
      let c = mixC(sheathA, sheathB, sstep(0, 0.55, u));
      c = mixC(c, sheathTop, sstep(0.7, 1, u));
      ring(split + (1 - split) * u, 1, c);
    }
    const pts = [];
    const radii = [];
    for (let i = 0; i < ringT.length; i++) {
      const t = ringT[i];
      pts.push([palm.x + leanX * t * t, groundY - 0.02 + trunkH * t, palm.z + leanZ * t * t]);
      radii.push(radiusAt(t) * ringK[i]);
    }
    // riscos verticais da bainha: faixas claras e escuras em volta do tronco
    const streak = [];
    for (let j = 0; j < tSeg; j++) streak.push(rng());
    addTube(
      B,
      pts,
      radii,
      tSeg,
      (i, j) => {
        const t = ringT[i];
        if (t >= split) {
          const u = (t - split) / (1 - split);
          const s = streak[j];
          const c = s > 0.62 ? mixC(ringC[i], sheathPale, 0.55 * (1 - sstep(0.6, 1, u))) : mulC(ringC[i], 0.84 + 0.3 * s);
          return c;
        }
        return mulC(ringC[i], 0.93 + 0.14 * streak[j]);
      },
      (i) => [swayTop * ringT[i] * ringT[i], 0, 0, 0]
    );
    // colarinho da bainha velha, onde o avermelhado começa
    {
      const yc = groundY - 0.02 + trunkH * split;
      const xc = palm.x + leanX * split * split;
      const zc = palm.z + leanZ * split * split;
      const r0 = radiusAt(split - 0.01);
      const collar = [[xc, yc - 0.03 * k, zc], [xc, yc + 0.015 * k, zc], [xc, yc + 0.05 * k, zc]];
      addTube(B, collar, [r0 * 1.02, r0 * 1.3, r0 * 1.16], tSeg, (i) => mulC(sheathA, 0.7 + 0.15 * i), () => [swayTop * split * split, 0, 0, 0]);
    }
    const top = pts[pts.length - 1];
    // folhas: das mais novas (em pé) às mais velhas (abertas e pendentes)
    const fronds = detail === 0 ? 7 : detail === 1 ? 10 : 12;
    const pairs = detail === 0 ? 18 : detail === 1 ? 30 : 36;
    const leafA = C("#47952a");
    const leafB = C("#97cf47");
    const young = C("#b9dd5e");
    const rachis = C("#a3b95a");
    const az0 = rng() * TAU;
    for (let f = 0; f < fronds; f++) {
      const u = f / (fronds - 1);
      const inc = (mix(8, 70, Math.pow(u, 0.85)) + (rng() - 0.5) * 9) * DEG;
      const bend = (mix(40, 84, u) + (rng() - 0.5) * 14) * DEG;
      const len = mix(1.25, 1.72, Math.sin(Math.PI * (0.18 + 0.72 * u))) * k * (0.94 + 0.12 * rng());
      const az = az0 + f * 2.399963 + (rng() - 0.5) * 0.35;
      const tone = 0.92 + 0.14 * rng();
      const origin = [top[0] + Math.cos(az) * 0.02, top[1] - 0.22 * k * u, top[2] + Math.sin(az) * 0.02];
      addFrond(
        B,
        origin,
        az,
        inc,
        bend,
        len,
        {
          segs: detail === 0 ? 6 : 9,
          pairs,
          rachisR: 0.017 * k,
          rachisCol: rachis,
          leafLen: 0.44 * k,
          leafWidth: (detail === 0 ? 0.052 : 0.034) * k, // no low não há a segunda fileira: folíolo mais largo
          leafArch: 0.46,
          lift: 0.1,
          plume: 0.3,
          bushy: detail >= 1 ? 0.85 : 0,
          colA: mulC(mixC(leafA, young, 0.3 * (1 - u)), tone),
          colB: mulC(mixC(leafB, young, 0.45 * (1 - u)), tone),
          sway0: swayTop,
          sway1: swayTop + 0.13 * k * (0.7 + 0.5 * u),
          phase: rng() * TAU,
          flutter: 0.022 * k,
          tubeSeg: detail === 0 ? 3 : 4,
        },
        rng
      );
    }
    // flecha: a folha nova ainda fechada, em pé no meio da copa
    {
      const sp = [];
      const sr = [];
      const n = 5;
      const sa = rng() * TAU;
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        sp.push([top[0] + Math.cos(sa) * 0.05 * t * t * k, top[1] + 1.0 * k * t, top[2] + Math.sin(sa) * 0.05 * t * t * k]);
        sr.push(0.02 * k * (1 - 0.9 * t));
      }
      addTube(B, sp, sr, 4, (i) => mixC(rachis, young, i / n), (i) => [swayTop + 0.06 * k * (i / n), 1.7, 0, 0]);
    }
  }

  // --- arbustos redondos podados ------------------------------------------------------------------
  const ico = new THREE.IcosahedronGeometry(1, detail === 2 ? 3 : 2);
  const bushes = Array.isArray(anchors.bushes) ? anchors.bushes : [];
  {
    const rng = rngFor("bushes");
    const dark = C("#3a6022");
    const light = C("#8fae3c");
    const tip = C("#cdd65e");
    for (let i = 0; i < bushes.length; i++) {
      const b = bushes[i];
      if (!b || !isNum(b.x) || !isNum(b.z)) continue;
      const r = Math.min(0.8, Math.max(0.1, isNum(b.r) ? b.r : 0.26));
      addBush(B, ico, b.x, groundY + r * 0.8, b.z, r, {
        dark,
        light,
        tip,
        leaves: detail === 0 ? 0 : Math.round((detail === 1 ? 420 : 700) * Math.min(1.6, (r * r) / 0.065)),
        leafLen: 0.034,
        phase: rng() * TAU,
      }, rng);
    }
  }
  ico.dispose();

  // --- arbustos de folhagem (cróton amarelo, cordiline vermelha, verdes) ----------------------------
  const shrubs = Array.isArray(anchors.shrubs) ? anchors.shrubs : [];
  {
    const rng = rngFor("shrubs");
    const dMul = detail === 0 ? 0.55 : detail === 1 ? 1 : 1.35;
    const yel = [C("#c9c22f"), C("#f2e04c")];
    const yelGreen = [C("#7fa832"), C("#c5cf45")];
    const crotonGreen = [C("#3f7d2c"), C("#7fae3a")];
    const red = [C("#6d1c30"), C("#b5364c")];
    const redDark = [C("#4f1a2c"), C("#8a2b45")];
    const bronze = [C("#5b4a2f"), C("#93563f")];
    const greenA = [C("#2f7a2e"), C("#69b045")];
    const greenB = [C("#3d8a35"), C("#8cc152")];
    const varieg = [C("#5e9a3c"), C("#d3dc86")];
    for (let i = 0; i < shrubs.length; i++) {
      const s = shrubs[i];
      if (!s || !isNum(s.x) || !isNum(s.z)) continue;
      const size = 0.88 + 0.3 * rng();
      const phase = rng() * TAU;
      if (s.kind === "yellow") {
        // cróton: miolo amarelo vivo, saia verde
        addLeafCluster(B, s.x, groundY, s.z, {
          count: Math.round(64 * dMul),
          stem: 0.46 * size,
          stemR: 0.09,
          len: [0.16 * size, 0.25 * size],
          width: 0.074 * size,
          spreadOuter: 82,
          spreadInner: 14,
          arch: 0.28,
          cup: 0.18,
          baseW: 0.3,
          pick: (u, r) => (u + (r() - 0.5) * 0.35 > 0.5 ? (r() < 0.75 ? yel : yelGreen) : r() < 0.4 ? yelGreen : crotonGreen),
          sway: 0.05,
          flutter: 0.035,
          phase,
          ao: 0.5,
        }, rng);
      } else if (s.kind === "red") {
        // cordiline: espadas vermelho-vinho em roseta
        addLeafCluster(B, s.x, groundY, s.z, {
          count: Math.round(30 * dMul),
          stem: 0.26 * size,
          stemR: 0.025,
          len: [0.34 * size, 0.52 * size],
          width: 0.056 * size,
          spreadOuter: 70,
          spreadInner: 8,
          arch: 0.34,
          cup: 0.3,
          baseW: 0.55,
          pick: (u, r) => (r() < 0.16 ? bronze : u > 0.5 ? red : r() < 0.5 ? red : redDark),
          sway: 0.07,
          flutter: 0.03,
          phase,
          ao: 0.6,
        }, rng);
      } else {
        // verdes: touceiras baixas; junto ao muro ficam um pouco maiores
        const big = 0.9 + 0.75 * rng();
        addLeafCluster(B, s.x, groundY - 0.01, s.z, {
          count: Math.round(24 * dMul * Math.min(1.3, big)),
          stem: 0.15 * big,
          stemR: 0.045 * big,
          len: [0.17 * big, 0.28 * big],
          width: 0.055 * big,
          spreadOuter: 80,
          spreadInner: 12,
          arch: 0.4,
          cup: 0.22,
          baseW: 0.4,
          pick: (u, r) => (r() < 0.14 ? varieg : r() < 0.5 ? greenA : greenB),
          sway: 0.07,
          flutter: 0.035,
          phase,
          ao: 0.55,
        }, rng);
      }
    }
  }

  // --- canteiro de florzinhas ao pé da palmeira ---------------------------------------------------
  const patch = anchors.flowerPatch;
  let patchR = 0;
  if (patch && isNum(patch.x) && isNum(patch.z)) {
    const rng = rngFor("flowers");
    patchR = Math.min(1.4, Math.max(0.25, (isNum(patch.r) ? patch.r : 0.5) * 1.36));
    const lobe1 = rng() * TAU;
    const lobe2 = rng() * TAU;
    // contorno irregular, como um canteiro que se espalhou
    const edge = (a) => patchR * (0.84 + 0.13 * Math.sin(a * 2 + lobe1) + 0.09 * Math.sin(a * 3 + lobe2));
    const sprigs = detail === 0 ? 60 : detail === 1 ? 170 : 260;
    const gA = [C("#2f6f2c"), C("#5f9f3e")];
    const gB = [C("#3f8532"), C("#7db34a")];
    const gC = [C("#4c7f36"), C("#9bbf5a")];
    // o canteiro é um monte: mais alto no meio, rente à grama na borda
    const dome = (rr, a) => Math.cos(Math.min(1, rr / edge(a)) * Math.PI * 0.5);
    for (let i = 0; i < sprigs; i++) {
      const a = rng() * TAU;
      const rr = edge(a) * Math.sqrt(rng()) * 0.98;
      if (rr < 0.06) continue;
      const x = patch.x + Math.cos(a) * rr;
      const z = patch.z + Math.sin(a) * rr;
      const tall = (0.55 + 0.75 * dome(rr, a)) * (0.8 + 0.4 * rng());
      addLeafCluster(B, x, groundY, z, {
        count: detail === 0 ? 4 : 6,
        stem: 0.13 * tall,
        stemR: 0.025,
        len: [0.08 * tall, 0.15 * tall],
        width: 0.032,
        spreadOuter: 74,
        spreadInner: 16,
        arch: 0.3,
        cup: 0.15,
        baseW: 0.4,
        pick: (u, r) => (r() < 0.4 ? gA : r() < 0.7 ? gB : gC),
        sway: 0.06,
        flutter: 0.04,
        phase: rng() * TAU,
        ao: 0.55,
      }, rng);
    }
    const flowers = detail === 0 ? 70 : detail === 1 ? 170 : 250;
    const white = C("#f6f4ea");
    const cream = C("#efe9c6");
    const pink = C("#e06aa6");
    const magenta = C("#b8317f");
    const yellow = C("#f2cf3a");
    const gold = C("#e0a52a");
    for (let i = 0; i < flowers; i++) {
      const a = rng() * TAU;
      const rr = edge(a) * Math.sqrt(rng()) * 0.95;
      if (rr < 0.07) continue;
      const pickR = rng();
      const petal = pickR < 0.58 ? white : pickR < 0.66 ? cream : pickR < 0.77 ? pink : pickR < 0.86 ? magenta : yellow;
      const centre = petal === yellow ? gold : yellow;
      const ta = rng() * TAU;
      const tl = 0.1 + 0.5 * rng();
      // as flores olham para cima e um pouco para fora do monte
      const n = norm3([Math.cos(ta) * tl + Math.cos(a) * 0.35, 1, Math.sin(ta) * tl + Math.sin(a) * 0.35]);
      const y = groundY + 0.07 + 0.15 * dome(rr, a) + 0.05 * rng();
      const size = (0.024 + 0.015 * rng()) * (detail === 0 ? 1.25 : 1);
      const ph = rng() * TAU;
      addFlower(B, [patch.x + Math.cos(a) * rr, y, patch.z + Math.sin(a) * rr], n, size, petal, centre, [0.012, ph, 0.004, rng()], rng);
    }
  }

  const plantMat = makeStyledMaterial(
    uniforms,
    { roughness: 0.72, metalness: 0, side: THREE.DoubleSide },
    {
      key: "garden-plants-v1",
      clay: false,
      uniforms: U,
      vertexPars: PLANT_VERTEX_PARS,
      vertex: PLANT_VERTEX,
      fragmentPars: FOLIAGE_PARS,
      color: /* glsl */ `
diffuseColor.rgb *= (1.0 - 0.16 * uWet) * heroCloudShade(vHPos.xz);
diffuseColor.rgb = heroClay(diffuseColor.rgb, uClayColor, uClay * 0.5);
`,
      rough: "roughnessFactor = mix(roughnessFactor, 0.34, uWet * 0.6);",
      normal: FOLIAGE_NORMAL,
      emissive: "if (uLedNight > 0.003) totalEmissiveRadiance += diffuseColor.rgb * hGardenGlow(vHPos);",
    }
  );
  plantMat.envMapIntensity = 0.9;
  const plantGeo = B.geometry();
  const plants = new THREE.Mesh(plantGeo, plantMat);
  plants.name = "garden-plants";
  plants.castShadow = true;
  plants.receiveShadow = true;
  group.add(plants);

  // =============================================================================================
  // Gramado: tufos de lâminas instanciados (mid/high)
  // =============================================================================================
  let grass = null;
  let grassGeo = null;
  let grassMat = null;
  if (detail >= 1) {
    const rng = rngFor("lawn");
    // onde há grama: os triângulos que a casa desenhou com o material do gramado; sem ela, o polígono âncora
    const tris = []; // [ax, ay, az, bx, by, bz, cx, cy, cz, peso]
    const lawnMesh = ctx.scene && ctx.scene.getObjectByName ? ctx.scene.getObjectByName("house-lawn") : null;
    let facadeZ = null;
    if (lot && anchors.facade && anchors.facade.centre && anchors.facade.centre.isVector3) {
      facadeZ = lot.toLocal(anchors.facade.centre, tmp).z;
    }
    const pushTri = (a, b, c) => {
      const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
      const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz);
      if (len < 1e-7 || Math.abs(ny) / len < 0.8) return; // só o que olha para cima
      let w = 1;
      if (facadeZ !== null && lot) {
        // quintal dos fundos: quase não aparece, então leva menos tufos
        tmp2.set((a.x + b.x + c.x) / 3, 0, (a.z + b.z + c.z) / 3);
        if (lot.toLocal(tmp2, tmp2).z < facadeZ - 3) w = 0.14;
      }
      tris.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, len * 0.5 * w);
    };
    const va = new THREE.Vector3();
    const vb = new THREE.Vector3();
    const vc = new THREE.Vector3();
    if (lawnMesh && lawnMesh.geometry && lawnMesh.geometry.attributes.position) {
      lawnMesh.updateWorldMatrix(true, false);
      const pos = lawnMesh.geometry.attributes.position;
      const idx = lawnMesh.geometry.index;
      const n = idx ? idx.count : pos.count;
      for (let i = 0; i + 2 < n; i += 3) {
        va.fromBufferAttribute(pos, idx ? idx.getX(i) : i).applyMatrix4(lawnMesh.matrixWorld);
        vb.fromBufferAttribute(pos, idx ? idx.getX(i + 1) : i + 1).applyMatrix4(lawnMesh.matrixWorld);
        vc.fromBufferAttribute(pos, idx ? idx.getX(i + 2) : i + 2).applyMatrix4(lawnMesh.matrixWorld);
        pushTri(va, vb, vc);
      }
    } else if (Array.isArray(anchors.lawn) && anchors.lawn.length >= 3) {
      const contour = anchors.lawn.map((p) => new THREE.Vector2(p.x, p.z));
      const faces = THREE.ShapeUtils.triangulateShape(contour, []);
      for (const f of faces) {
        const a = anchors.lawn[f[0]];
        const b = anchors.lawn[f[1]];
        const c = anchors.lawn[f[2]];
        pushTri(va.set(a.x, groundY + 0.03, a.z), vb.set(b.x, groundY + 0.03, b.z), vc.set(c.x, groundY + 0.03, c.z));
      }
    }
    const nTri = tris.length / 10;
    let area = 0;
    const cum = new Float32Array(nTri);
    for (let i = 0; i < nTri; i++) {
      area += tris[i * 10 + 9];
      cum[i] = area;
    }
    const density = detail === 1 ? 720 : 1250;
    const cap = detail === 1 ? 18000 : 32000;
    const wanted = Math.min(cap, Math.round(area * density));
    if (nTri > 0 && wanted > 0) {
      // tufo: lâminas curtas e afiladas, abertas para fora; cada lâmina são 2 triângulos (uma dobra no meio).
      // Cor em degradê: pé escuro (sombra entre as lâminas), ponta clara.
      const gp = [];
      const gn = [];
      const gc = [];
      const ga = [];
      const h0 = 0.058;
      const blades = detail === 1 ? 4 : 5;
      const brng = rngFor("tuft");
      for (let b = 0; b < blades; b++) {
        const ang = (b / blades) * TAU + (brng() - 0.5) * 0.9;
        const ox = Math.cos(ang);
        const oz = Math.sin(ang);
        const sxv = -oz; // eixo da largura
        const szv = ox;
        const hgt = h0 * (0.7 + 0.6 * brng());
        const w = 0.0125 * (0.85 + 0.3 * brng());
        const lean = 0.016 + 0.022 * brng();
        const r0 = 0.006 + 0.014 * brng();
        const rows = [
          { y: 0, out: r0, half: w * 0.5, col: [0.34, 0.4, 0.3], hf: 0 },
          { y: hgt * 0.6, out: r0 + lean * 0.4, half: w * 0.36, col: [0.8, 0.86, 0.7], hf: 0.6 },
          { y: hgt, out: r0 + lean, half: 0, col: [1.08, 1.1, 0.84], hf: 1 },
        ];
        const P = (r, sgn) => [ox * r.out + sxv * r.half * sgn, r.y, oz * r.out + szv * r.half * sgn];
        const nn = norm3([ox * 0.38, 1, oz * 0.38]);
        const put = (p, r) => {
          gp.push(p[0], p[1], p[2]);
          gn.push(nn[0], nn[1], nn[2]);
          gc.push(r.col[0], r.col[1], r.col[2]);
          ga.push(0, r.hf, 0, 0);
        };
        put(P(rows[0], -1), rows[0]);
        put(P(rows[0], 1), rows[0]);
        put(P(rows[1], 1), rows[1]);
        put(P(rows[0], -1), rows[0]);
        put(P(rows[1], 1), rows[1]);
        put(P(rows[2], 0), rows[2]);
      }
      grassGeo = new THREE.BufferGeometry();
      grassGeo.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3));
      grassGeo.setAttribute("normal", new THREE.Float32BufferAttribute(gn, 3));
      grassGeo.setAttribute("color", new THREE.Float32BufferAttribute(gc, 3));
      grassGeo.setAttribute("aux", new THREE.Float32BufferAttribute(ga, 4));

      grassMat = makeStyledMaterial(
        uniforms,
        { roughness: 0.78, metalness: 0, side: THREE.DoubleSide },
        {
          key: "garden-grass-v1",
          clay: false,
          uniforms: U,
          vertexPars: /* glsl */ `
uniform float uTime;
uniform vec4 uWind;
varying vec3 vGWorld;
`,
          vertex: /* glsl */ `
#ifdef USE_INSTANCING
{
  vec3 hIp = instanceMatrix[3].xyz;
  float hSc = max(length(instanceMatrix[0].xyz), 1e-3);
  vec3 hWl = normalize(vec3(uWind.x, 0.0, uWind.y) * mat3(instanceMatrix));
  float hWave = sin(uTime * ${G1} - dot(hIp.xz, uWind.xy) * 1.9 + hIp.x * 0.7) * 0.6
              + sin(uTime * ${G2} + hIp.z * 2.3 + hIp.x * 1.3) * 0.4;
  float hA = aux.y * aux.y * uWind.z * 0.022 / hSc;
  transformed += hWl * (hA * (0.55 + hWave));
  vGWorld = (instanceMatrix * vec4(transformed, 1.0)).xyz;
}
#else
vGWorld = transformed;
#endif
`,
          fragmentPars: /* glsl */ `
varying vec3 vGWorld;
${GLOW_PARS}
${CLOUD_SHADE_GLSL}
`,
          color: /* glsl */ `
{
  float hPn = heroFbm(vGWorld.xz * 0.85 + 3.7);
  float hFn = heroNoise(vGWorld.xz * 6.0);
  diffuseColor.rgb *= 0.8 + 0.36 * hPn + 0.12 * (hFn - 0.5);
  float hDry = smoothstep(0.52, 0.8, heroFbm(vGWorld.xz * 0.5 + 11.0));
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.2, 1.08, 0.66), hDry * 0.3);
  diffuseColor.rgb *= (1.0 - 0.2 * uWet) * heroCloudShade(vGWorld.xz);
  diffuseColor.rgb = heroClay(diffuseColor.rgb, uClayColor, uClay * 0.4);
}
`,
          rough: "roughnessFactor = mix(roughnessFactor, 0.4, uWet * 0.55);",
          // as lâminas usam a normal "de gramado" (para cima) nas duas faces: nada de inverter no verso
          normal: "normal = normalize(vNormal);",
          emissive: "if (uLedNight > 0.003) totalEmissiveRadiance += diffuseColor.rgb * hGardenGlow(vGWorld);",
        }
      );
      grassMat.envMapIntensity = 0.55;

      grass = new THREE.InstancedMesh(grassGeo, grassMat, wanted);
      grass.name = "garden-grass";
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const e = new THREE.Euler();
      const sc = new THREE.Vector3();
      const pv = new THREE.Vector3();
      const base = new THREE.Color(lawnHex).lerp(new THREE.Color("#4f8a34"), 0.35);
      const lightG = new THREE.Color("#7fae3c");
      const deepG = new THREE.Color("#2f7029");
      const col = new THREE.Color();
      const pad = anchors.coinPad && anchors.coinPad.centre && anchors.coinPad.centre.isVector3 ? anchors.coinPad : anchors.coinTray && anchors.coinTray.isVector3 ? { centre: anchors.coinTray, radius: 0.5 } : null;
      const padR = pad ? (isNum(pad.radius) ? pad.radius : 0.5) + 0.07 : 0;
      let made = 0;
      let guard = 0;
      while (made < wanted && guard < wanted * 6) {
        guard++;
        // triângulo por área (busca binária) e ponto uniforme dentro dele
        const r = rng() * area;
        let lo = 0;
        let hi = nTri - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (cum[mid] < r) lo = mid + 1;
          else hi = mid;
        }
        const o = lo * 10;
        let u = rng();
        let v = rng();
        if (u + v > 1) {
          u = 1 - u;
          v = 1 - v;
        }
        const w = 1 - u - v;
        pv.set(
          tris[o] * w + tris[o + 3] * u + tris[o + 6] * v,
          tris[o + 1] * w + tris[o + 4] * u + tris[o + 7] * v,
          tris[o + 2] * w + tris[o + 5] * u + tris[o + 8] * v
        );
        if (pad && Math.hypot(pv.x - pad.centre.x, pv.z - pad.centre.z) < padR) continue;
        let hMul = 1;
        if (patchR > 0) {
          const d = Math.hypot(pv.x - patch.x, pv.z - patch.z);
          if (d < patchR * 0.8 && rng() < 0.55) continue; // no canteiro mandam as flores
          if (d < patchR * 1.15) hMul = 1.25;
        }
        if (palm && Math.hypot(pv.x - palm.x, pv.z - palm.z) < 0.09) continue;
        const s = 0.75 + 0.6 * rng();
        e.set((rng() - 0.5) * 0.5, rng() * TAU, (rng() - 0.5) * 0.5);
        q.setFromEuler(e);
        sc.set(s, s * (0.75 + 0.6 * rng()) * hMul, s);
        m4.compose(pv, q, sc);
        grass.setMatrixAt(made, m4);
        const t = rng();
        col.copy(base).lerp(t < 0.5 ? deepG : lightG, Math.abs(t - 0.5) * 0.9).multiplyScalar(0.72 + 0.3 * rng());
        grass.setColorAt(made, col);
        made++;
      }
      grass.count = made;
      grass.instanceMatrix.needsUpdate = true;
      if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
      grass.castShadow = false;
      grass.receiveShadow = true;
      grass.computeBoundingSphere();
      group.add(grass);
    }
  }

  // =============================================================================================
  // Coqueiros ao fundo: silhuetas esmaecidas atrás do lote (não fazem sombra sobre os módulos)
  // =============================================================================================
  let cocoGeo = null;
  let cocoMat = null;
  if (lot && ctx.house && ctx.house.lot) {
    const rng = rngFor("coqueiros");
    const W = isNum(ctx.house.lot.width) ? ctx.house.lot.width : 10;
    const D = isNum(ctx.house.lot.depth) ? ctx.house.lot.depth : 20;
    const margin = anchors.terrain || {};
    const mBack = isNum(margin.back) ? margin.back : 0.8;
    const mRight = isNum(margin.right) ? margin.right : 1.4;
    const mLeft = isNum(margin.left) ? margin.left : 1.0;
    const spots = [
      { x: -W / 2 - mLeft * 0.35, z: -D / 2 - mBack * 0.5, h: 5.3 },
      { x: W / 2 + mRight * 0.55, z: -D / 2 + 0.6, h: 4.7 },
    ];
    if (detail >= 1) spots.push({ x: W * 0.1, z: -D / 2 - mBack * 0.6, h: 4.3 });
    const CB = new PlantBatch();
    const trunkA = C("#8f8676");
    const trunkB = C("#6d6558");
    const leafA = C("#3f6f3a");
    const leafB = C("#7fa860");
    const rachis = C("#93a068");
    const nut = C("#7b8a45");
    const nutIco = new THREE.IcosahedronGeometry(1, 0);
    for (const sp of spots) {
      const base = lot.toWorld(sp.x, 0, sp.z, new THREE.Vector3());
      const H = sp.h * (0.94 + 0.12 * rng());
      const la = rng() * TAU;
      const lean = 0.5 + 0.7 * rng();
      const rings = detail === 0 ? 8 : 14;
      const pts = [];
      const radii = [];
      const swayTop = 0.2;
      for (let i = 0; i <= rings; i++) {
        const t = i / rings;
        // estipe inclinado que volta a subir: a curva típica do coqueiro
        const off = lean * (1.6 * t - 0.75 * t * t);
        pts.push([base.x + Math.cos(la) * off, groundY - 0.12 + H * t, base.z + Math.sin(la) * off]);
        radii.push(0.15 * (1 + 0.5 * Math.pow(1 - Math.min(1, t / 0.08), 2)) * mix(1, 0.62, t));
      }
      addTube(
        CB,
        pts,
        radii,
        detail === 0 ? 5 : 7,
        (i, j) => mulC(i % 2 ? trunkA : trunkB, 0.9 + 0.16 * (((j * 3 + i) % 4) / 3)),
        (i) => [swayTop * Math.pow(i / rings, 2), la, 0, 0]
      );
      const top = pts[rings];
      const fronds = detail === 0 ? 9 : detail === 1 ? 13 : 16;
      const a0 = rng() * TAU;
      for (let f = 0; f < fronds; f++) {
        const u = f / (fronds - 1);
        const inc = (mix(14, 112, Math.pow(u, 0.9)) + (rng() - 0.5) * 12) * DEG;
        const bend = (mix(40, 62, u) + (rng() - 0.5) * 14) * DEG;
        const len = mix(2.3, 3.1, Math.sin(Math.PI * (0.2 + 0.7 * u))) * (H / 7) * (0.92 + 0.16 * rng());
        const az = a0 + f * 2.399963 + (rng() - 0.5) * 0.3;
        const tone = 0.88 + 0.2 * rng();
        addFrond(
          CB,
          [top[0], top[1] - 0.12 * u, top[2]],
          az,
          inc,
          bend,
          len,
          {
            segs: detail === 0 ? 5 : 7,
            pairs: detail === 0 ? 8 : detail === 1 ? 13 : 17,
            rachisR: 0.035,
            rachisCol: rachis,
            leafLen: 0.62 * (H / 7),
            leafWidth: 0.085,
            leafArch: 0.75,
            lift: -0.12,
            plume: 0.1,
            colA: mulC(leafA, tone),
            colB: mulC(leafB, tone),
            sway0: swayTop,
            sway1: swayTop + 0.3,
            phase: la + rng() * 2,
            flutter: 0.05,
            tubeSeg: 3,
            start: 0.2,
          },
          rng
        );
      }
      // cocos
      const nuts = detail === 0 ? 2 : 4;
      const np = nutIco.attributes.position;
      for (let n = 0; n < nuts; n++) {
        const a = rng() * TAU;
        const c = [top[0] + Math.cos(a) * 0.17, top[1] - 0.2 - 0.1 * rng(), top[2] + Math.sin(a) * 0.17];
        const r = 0.1 + 0.03 * rng();
        const ax = [swayTop, la, 0, 0];
        for (let i = 0; i < np.count; i += 3) {
          const v = [];
          const nn = [];
          for (let k = 0; k < 3; k++) {
            const x = np.getX(i + k);
            const y = np.getY(i + k);
            const z = np.getZ(i + k);
            v.push([c[0] + x * r, c[1] + y * r * 1.15, c[2] + z * r]);
            nn.push([x, y, z]);
          }
          CB.tri(v[0], v[1], v[2], nn[0], nn[1], nn[2], nut, nut, nut, ax, ax, ax);
        }
      }
    }
    nutIco.dispose();
    cocoGeo = CB.geometry();
    cocoMat = makeStyledMaterial(
      uniforms,
      { roughness: 0.85, metalness: 0, side: THREE.DoubleSide },
      {
        key: "garden-coqueiros-v2",
        clay: false,
        uniforms: U,
        vertexPars: PLANT_VERTEX_PARS,
        vertex: PLANT_VERTEX,
        fragmentPars: /* glsl */ `
uniform vec3 uLightDir;
uniform vec3 uHaze;
`,
        // silhueta suave: menos contraste e saturação, e um véu da cor do céu por cima
        color: /* glsl */ `
{
  float hL = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(hL), 0.22) * 0.82;
  diffuseColor.rgb *= 1.0 - 0.14 * uWet;
  diffuseColor.rgb = heroClay(diffuseColor.rgb, uClayColor, uClay * 0.6);
}
`,
        normal: FOLIAGE_NORMAL,
        emissive: "totalEmissiveRadiance += uHaze;",
      }
    );
    cocoMat.envMapIntensity = 0.5;
    const coco = new THREE.Mesh(cocoGeo, cocoMat);
    coco.name = "garden-coqueiros";
    coco.castShadow = false;
    coco.receiveShadow = false;
    group.add(coco);
  }

  let windForce = -1;

  return {
    object: group,
    /** Contagens para a bancada e para os testes. */
    info: { plantTriangles: B.triangles, grassTufts: grass ? grass.count : 0 },
    update(state, t, dt) {
      const env = ctx.env;
      const sky = state && state.sky ? state.sky : null;
      const rain = env ? env.rain : sky && sky.known !== false ? clamp01(sky.rain || 0) : 0;
      const storm = env ? env.storm : sky && sky.storm ? 1 : 0;
      const target = 0.35 + 0.5 * rain + 0.65 * storm;
      windForce = windForce < 0 || !(dt > 0) || ctx.motion !== "full" ? target : damp(windForce, target, 1.5, dt);
      U.uWind.value.z = windForce;
      // véu dos coqueiros: cor do horizonte, bem de leve (some à noite junto com o céu)
      if (env && env.skyHorizon) {
        const h = env.skyHorizon;
        const z = env.skyZenith;
        U.uHaze.value.setRGB((h.r * 0.7 + z.r * 0.3) * 0.1, (h.g * 0.7 + z.g * 0.3) * 0.1, (h.b * 0.7 + z.b * 0.3) * 0.1);
      }
    },
    setTheme() {},
    dispose() {
      plantGeo.dispose();
      plantMat.dispose();
      if (grass) {
        group.remove(grass);
        grass.dispose();
      }
      if (grassGeo) grassGeo.dispose();
      if (grassMat) grassMat.dispose();
      if (cocoGeo) cocoGeo.dispose();
      if (cocoMat) cocoMat.dispose();
    },
  };
}
