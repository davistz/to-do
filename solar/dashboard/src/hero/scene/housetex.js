// Mapas procedurais da casa, gerados em tempo de execução (nenhum arquivo de textura).
// Cada conjunto devolve { map (sRGB), normalMap, tile } onde `tile` é o lado do ladrilho em metros: a geometria
// da casa usa UV em metros e cada textura já sai com repeat = 1 / tile.
//
//   stone      pedra irregular ("caco") creme com rejunte cinza         stucco    grão fino do reboco
//   paver      bloquete intertravado em espinha de peixe                 concrete  concreto escovado
//   porcelain  porcelanato claro em placas grandes                       wood      madeira avermelhada (veio vertical)
//   lawn       base do gramado                                           mulch     casca de pinus vermelha
//   pebble     seixo branco                                              roof      telha metálica trapezoidal
//   slat       ripado horizontal (portões)                               glowSpot / glowBeam  degradês para luz falsa
//
// Aleatoriedade só com mulberry32 semeado (nunca Math.random): mesma semente, mesmos pixels.
// Tamanhos por tier; o conjunto fica em cache (contagem de referências) e é liberado no último dispose().
import { mulberry32, hashSeed } from "./materials.js";

const SIZES = {
  low: { big: 256, mid: 128, small: 64 },
  mid: { big: 512, mid: 256, small: 128 },
  high: { big: 1024, mid: 512, small: 256 },
};

// ---------------------------------------------------------------------------------------------
// utilidades numéricas
// ---------------------------------------------------------------------------------------------

function hexRgb(hex) {
  let s = String(hex || "#888888").replace("#", "");
  if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  const n = parseInt(s, 16);
  if (!Number.isFinite(n)) return [136, 136, 136];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const sstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const byte = (x) => (x < 0 ? 0 : x > 255 ? 255 : x + 0.5) | 0;

/** Ruído de valor periódico: grade `period` x `period` de valores aleatórios, interpolação suave. */
function makeNoise(rng, period) {
  const lat = new Float32Array(period * period);
  for (let i = 0; i < lat.length; i++) lat[i] = rng();
  return (x, y) => {
    const xf = Math.floor(x);
    const yf = Math.floor(y);
    let tx = x - xf;
    let ty = y - yf;
    tx = tx * tx * (3 - 2 * tx);
    ty = ty * ty * (3 - 2 * ty);
    const x0 = ((xf % period) + period) % period;
    const y0 = ((yf % period) + period) % period;
    const x1 = (x0 + 1) % period;
    const y1 = (y0 + 1) % period;
    const a = lat[y0 * period + x0];
    const b = lat[y0 * period + x1];
    const c = lat[y1 * period + x0];
    const d = lat[y1 * period + x1];
    return a + (b - a) * tx + (c - a + (a - b - c + d) * tx) * ty;
  };
}

/** fBm periódico em [0,1] sobre o ladrilho: (u,v) em 0..1, `base` células na primeira oitava. */
function makeFbm(rng, base, octaves) {
  const layers = [];
  let p = base;
  for (let i = 0; i < octaves; i++) {
    layers.push({ fn: makeNoise(rng, p), p });
    p *= 2;
  }
  return (u, v) => {
    let s = 0;
    let a = 0.5;
    let norm = 0;
    for (let i = 0; i < layers.length; i++) {
      s += a * layers[i].fn(u * layers[i].p, v * layers[i].p);
      norm += a;
      a *= 0.5;
    }
    return s / norm;
  };
}

/** Pontos de Voronoi periódicos em grade gx x gy com tremor; 4 números aleatórios por célula. */
function makeCells(rng, gx, gy, jitter) {
  const n = gx * gy;
  const ox = new Float32Array(n);
  const oy = new Float32Array(n);
  const rnd = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    ox[i] = 0.5 + (rng() - 0.5) * jitter;
    oy[i] = 0.5 + (rng() - 0.5) * jitter;
    rnd[i * 4] = rng();
    rnd[i * 4 + 1] = rng();
    rnd[i * 4 + 2] = rng();
    rnd[i * 4 + 3] = rng();
  }
  return { gx, gy, ox, oy, rnd };
}

const _vor = { id: 0, f1: 0, edge: 0, dx: 0, dy: 0 };
/**
 * Voronoi periódico. (u,v) em unidades de célula; ax, ay = tamanho métrico de uma célula.
 * Devolve em _vor: id da célula, distância ao ponto (f1), distância à borda (edge) e o vetor ao ponto (dx,dy).
 */
function voronoi(cells, u, v, ax, ay) {
  const { gx, gy, ox, oy } = cells;
  const cx = Math.floor(u);
  const cy = Math.floor(v);
  let best = 1e9;
  let bx = 0;
  let by = 0;
  let bid = 0;
  for (let j = -1; j <= 1; j++) {
    const yy = cy + j;
    const iy = ((yy % gy) + gy) % gy;
    for (let i = -1; i <= 1; i++) {
      const xx = cx + i;
      const ix = ((xx % gx) + gx) % gx;
      const id = iy * gx + ix;
      const dx = (xx + ox[id] - u) * ax;
      const dy = (yy + oy[id] - v) * ay;
      const d = dx * dx + dy * dy;
      if (d < best) {
        best = d;
        bx = dx;
        by = dy;
        bid = id;
      }
    }
  }
  let edge = 1e9;
  for (let j = -2; j <= 2; j++) {
    const yy = cy + j;
    const iy = ((yy % gy) + gy) % gy;
    for (let i = -2; i <= 2; i++) {
      const xx = cx + i;
      const ix = ((xx % gx) + gx) % gx;
      const id = iy * gx + ix;
      const dx = (xx + ox[id] - u) * ax;
      const dy = (yy + oy[id] - v) * ay;
      const ex = dx - bx;
      const ey = dy - by;
      const len = ex * ex + ey * ey;
      if (len < 1e-10) continue;
      const d = ((bx + dx) * 0.5 * ex + (by + dy) * 0.5 * ey) / Math.sqrt(len);
      if (d < edge) edge = d;
    }
  }
  _vor.id = bid;
  _vor.f1 = Math.sqrt(best);
  _vor.edge = edge;
  _vor.dx = bx;
  _vor.dy = by;
  return _vor;
}

/** Mapa de normais (RGBA8) a partir de um campo de alturas em metros; `px` = tamanho do pixel em metros. */
function normalsFromHeight(h, n, px, gain) {
  const out = new Uint8Array(n * n * 4);
  const k = gain / (2 * px);
  for (let y = 0; y < n; y++) {
    const yu = ((y + 1) % n) * n;
    const yd = ((y + n - 1) % n) * n;
    for (let x = 0; x < n; x++) {
      const xr = (x + 1) % n;
      const xl = (x + n - 1) % n;
      const dx = (h[y * n + xr] - h[y * n + xl]) * k;
      const dy = (h[yu + x] - h[yd + x]) * k;
      const inv = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const o = (y * n + x) * 4;
      out[o] = byte((-dx * inv * 0.5 + 0.5) * 255);
      out[o + 1] = byte((-dy * inv * 0.5 + 0.5) * 255);
      out[o + 2] = byte((inv * 0.5 + 0.5) * 255);
      out[o + 3] = 255;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// geradores (cada um devolve { n, albedo: Uint8Array RGBA sRGB, height?: Float32Array em metros, tile, gain })
// ---------------------------------------------------------------------------------------------

/** Pedra irregular: polígonos creme de 15 a 30 cm, rejunte fundo, leve empeno e mancha por pedra. */
function genStone(n, rng, stoneHex, jointHex) {
  const tile = 2.4;
  const gx = 8;
  const gy = 9;
  const cells = makeCells(rng, gx, gy, 0.98);
  const mott = makeFbm(rng, 6, 4);
  const fine = makeFbm(rng, 48, 2);
  const [sr, sg, sb] = hexRgb(stoneHex);
  const [jr, jg, jb] = hexRgb(jointHex);
  const ax = tile / gx;
  const ay = tile / gy;
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  const joint = 0.0048;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      const vr = voronoi(cells, u * gx, v * gy, ax, ay);
      const r0 = cells.rnd[vr.id * 4];
      const r1 = cells.rnd[vr.id * 4 + 1];
      const r2 = cells.rnd[vr.id * 4 + 2];
      const r3 = cells.rnd[vr.id * 4 + 3];
      const e = vr.edge;
      const inside = sstep(joint * 0.5, joint * 1.5, e);
      const bevel = sstep(joint * 0.6, joint + 0.016, e);
      const m = mott(u, v);
      const f = fine(u, v);
      // tom por pedra: a maioria creme, algumas mais rosadas ou mais cinzas
      const tone = 0.95 + 0.075 * r0;
      const warm = (r1 - 0.5) * 0.05;
      const lum = tone * (0.955 + 0.07 * m) * (0.95 + 0.05 * sstep(joint, joint + 0.03, e)) * (0.98 + 0.04 * f);
      const cr = sr * lum * (1 + warm);
      const cg = sg * lum * (1 + warm * 0.25);
      const cb = sb * lum * (1 - warm * 1.1);
      const jl = 0.9 + 0.2 * f;
      const o = (y * n + x) * 4;
      albedo[o] = byte(jr * jl + (cr - jr * jl) * inside);
      albedo[o + 1] = byte(jg * jl + (cg - jg * jl) * inside);
      albedo[o + 2] = byte(jb * jl + (cb - jb * jl) * inside);
      albedo[o + 3] = 255;
      // altura: platô com borda chanfrada, empeno por pedra e textura fina
      const ang = r2 * 6.2832;
      const tilt = (vr.dx * Math.cos(ang) + vr.dy * Math.sin(ang)) * 0.05 * (0.3 + r3);
      height[y * n + x] = bevel * (0.0042 + 0.003 * r3 + tilt * 0.6) + (f - 0.5) * 0.0014 * inside + (m - 0.5) * 0.002;
    }
  }
  return { n, albedo, height, tile, gain: 1.25 };
}

/** Reboco: quase liso, grão fino e uma nuvem muito leve de tom. */
function genStucco(n, rng) {
  const tile = 1.6;
  const cloud = makeFbm(rng, 3, 3);
  const grain = makeFbm(rng, Math.max(16, Math.round(n / 4)), 2);
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      const c = cloud(u, v);
      const g = grain(u, v);
      const l = 255 * (0.945 + 0.045 * c + 0.012 * (g - 0.5));
      const o = (y * n + x) * 4;
      albedo[o] = byte(l);
      albedo[o + 1] = byte(l);
      albedo[o + 2] = byte(l);
      albedo[o + 3] = 255;
      height[y * n + x] = (g - 0.5) * 0.0011 + (c - 0.5) * 0.0015;
    }
  }
  return { n, albedo, height, tile, gain: 1 };
}

/** Bloquete intertravado 10 x 20 cm em espinha de peixe, tons de cinza levemente variados. */
function genPaver(n, rng, paverHex) {
  const tile = 1.6;
  const g = 16; // células de 10 cm
  const [pr, pg, pb] = hexRgb(paverHex);
  const fine = makeFbm(rng, 64, 2);
  const stain = makeFbm(rng, 4, 3);
  // um conjunto de aleatórios por bloco, indexado pela célula âncora
  const rnd = new Float32Array(g * g * 3);
  for (let i = 0; i < rnd.length; i++) rnd[i] = rng();
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  const jw = 0.035; // meia largura do rejunte, em células
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x / n) * g;
      const v = (y / n) * g;
      const cx = Math.floor(u);
      const cy = Math.floor(v);
      const fx = u - cx;
      const fy = v - cy;
      const cls = (((cx + cy) % 4) + 4) % 4;
      // coordenada dentro do bloco (comprimento 2, largura 1) e célula âncora
      let ax = cx;
      let ay = cy;
      let lu;
      let lv;
      if (cls === 0) {
        lu = fx;
        lv = fy;
      } else if (cls === 1) {
        lu = fx + 1;
        lv = fy;
        ax = cx - 1;
      } else if (cls === 2) {
        lu = fy;
        lv = fx;
      } else {
        lu = fy + 1;
        lv = fx;
        ay = cy - 1;
      }
      const e = Math.min(lu, 2 - lu, lv, 1 - lv);
      const id = ((((ay % g) + g) % g) * g + (((ax % g) + g) % g)) * 3;
      const inside = sstep(jw * 0.5, jw * 1.5, e);
      const bevel = sstep(jw, jw + 0.11, e);
      const f = fine(x / n, y / n);
      const s = stain(x / n, y / n);
      const tone = 0.8 + 0.34 * rnd[id];
      const warm = (rnd[id + 1] - 0.5) * 0.1;
      const lum = tone * (0.9 + 0.14 * f) * (0.9 + 0.16 * s) * (0.82 + 0.18 * bevel);
      const o = (y * n + x) * 4;
      const jl = 0.42 + 0.12 * f;
      albedo[o] = byte(pr * (jl + (lum * (1 + warm) - jl) * inside));
      albedo[o + 1] = byte(pg * (jl + (lum - jl) * inside));
      albedo[o + 2] = byte(pb * (jl + (lum * (1 - warm) - jl) * inside));
      albedo[o + 3] = 255;
      height[y * n + x] = bevel * (0.006 + 0.002 * rnd[id + 2]) + (f - 0.5) * 0.0012 * inside;
    }
  }
  return { n, albedo, height, tile, gain: 1.1 };
}

/** Concreto claro escovado: riscos finos numa direção, poros e manchas suaves. */
function genConcrete(n, rng, hex) {
  const tile = 2.0;
  const [cr, cg, cb] = hexRgb(hex);
  const cloud = makeFbm(rng, 3, 4);
  const pores = makeFbm(rng, Math.max(32, Math.round(n / 4)), 2);
  const brush = makeNoise(rng, n); // 1 valor por coluna: riscos ao longo de v
  const brush2 = makeFbm(rng, 6, 2);
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      const c = cloud(u, v);
      const p = pores(u, v);
      const b = brush(x + brush2(u, v) * 3, v * 3) - 0.5;
      const pore = sstep(0.72, 0.9, p);
      const lum = (0.93 + 0.1 * c + 0.035 * b) * (1 - 0.22 * pore);
      const o = (y * n + x) * 4;
      albedo[o] = byte(cr * lum);
      albedo[o + 1] = byte(cg * lum);
      albedo[o + 2] = byte(cb * (lum - 0.01 * c));
      albedo[o + 3] = 255;
      height[y * n + x] = b * 0.0009 - pore * 0.0012 + (c - 0.5) * 0.001;
    }
  }
  return { n, albedo, height, tile, gain: 1 };
}

/** Porcelanato bege claro em placas de 80 cm com junta fina. */
function genPorcelain(n, rng, hex) {
  const tile = 1.6;
  const [cr, cg, cb] = hexRgb(hex);
  const cloud = makeFbm(rng, 4, 4);
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  const jw = Math.max(1.2 / n, 0.004);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      const fx = (u * 2) % 1;
      const fy = (v * 2) % 1;
      const e = Math.min(fx, 1 - fx, fy, 1 - fy) * 0.5;
      const inside = sstep(jw * 0.5, jw * 1.5, e);
      const c = cloud(u, v);
      const lum = (0.95 + 0.07 * c) * (0.62 + 0.38 * inside);
      const o = (y * n + x) * 4;
      albedo[o] = byte(cr * lum);
      albedo[o + 1] = byte(cg * lum);
      albedo[o + 2] = byte(cb * lum);
      albedo[o + 3] = 255;
      height[y * n + x] = inside * 0.0012;
    }
  }
  return { n, albedo, height, tile, gain: 1 };
}

/** Madeira avermelhada: veio vertical comprido e frisos entre tábuas largas. */
function genWood(n, rng, hex) {
  const tile = 1.2;
  const [cr, cg, cb] = hexRgb(hex);
  const warp = makeFbm(rng, 3, 3);
  const grain = makeNoise(rng, 64);
  const grain2 = makeNoise(rng, n);
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  const planks = 4;
  const plankTone = [];
  for (let i = 0; i < planks; i++) plankTone.push(0.9 + 0.2 * rng());
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      const w = warp(u, v * 0.5);
      const g = grain(u * 64 + w * 5, v * 2.0);
      const g2 = grain2(x + w * 6, v * 5.0);
      const pf = (u * planks) % 1;
      const pi = Math.floor(u * planks) % planks;
      const groove = sstep(0, 0.035, Math.min(pf, 1 - pf));
      const lum = plankTone[pi] * (0.8 + 0.3 * g + 0.12 * (g2 - 0.5)) * (0.55 + 0.45 * groove);
      const o = (y * n + x) * 4;
      albedo[o] = byte(cr * lum);
      albedo[o + 1] = byte(cg * lum * (0.96 + 0.08 * g));
      albedo[o + 2] = byte(cb * lum);
      albedo[o + 3] = 255;
      height[y * n + x] = groove * 0.003 + (g - 0.5) * 0.0008 + (g2 - 0.5) * 0.0005;
    }
  }
  return { n, albedo, height, tile, gain: 1 };
}

/** Base do gramado: verde denso com manchas claras e escuras e um salpicado fino de lâminas. */
function genLawn(n, rng, hex) {
  const tile = 2.2;
  const [cr, cg, cb] = hexRgb(hex);
  const patch = makeFbm(rng, 4, 4);
  const blade = makeFbm(rng, Math.max(32, Math.round(n / 4)), 2);
  const blade2 = makeNoise(rng, n);
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      const p = patch(u, v);
      const b = blade(u, v);
      const s = blade2(x * 0.9 + p * 9, y * 0.33);
      const lum = 0.72 + 0.42 * p + 0.3 * (b - 0.5) + 0.22 * (s - 0.5);
      const yellow = sstep(0.55, 0.95, b) * 0.22;
      const o = (y * n + x) * 4;
      albedo[o] = byte((cr * 1.2 + 0.03) * lum * (1 + yellow * 1.3));
      albedo[o + 1] = byte(cg * 0.9 * lum * (1 + yellow * 0.4));
      albedo[o + 2] = byte((cb * 1.1 + 0.01) * lum * (1 - yellow));
      albedo[o + 3] = 255;
      height[y * n + x] = (b - 0.5) * 0.012 + (s - 0.5) * 0.008 + (p - 0.5) * 0.004;
    }
  }
  return { n, albedo, height, tile, gain: 1 };
}

/** Casca de pinus: lascas alongadas em tons de vermelho-terra, com fendas escuras entre elas. */
function genMulch(n, rng, hex) {
  const tile = 0.9;
  const [cr, cg, cb] = hexRgb(hex);
  const gx = 22;
  const gy = 13;
  const cells = makeCells(rng, gx, gy, 1.0);
  const fine = makeFbm(rng, 48, 2);
  const ax = tile / gx;
  const ay = tile / gy;
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      // distorce o domínio para as lascas não ficarem todas na mesma direção
      const w = fine(v, u) - 0.5;
      const vr = voronoi(cells, (u + w * 0.02) * gx, (v + w * 0.03) * gy, ax, ay);
      const r0 = cells.rnd[vr.id * 4];
      const r1 = cells.rnd[vr.id * 4 + 1];
      const r2 = cells.rnd[vr.id * 4 + 2];
      const f = fine(u, v);
      const inside = sstep(0.0015, 0.006, vr.edge);
      const tone = 0.5 + 0.6 * r0;
      const lum = tone * (0.85 + 0.3 * f) * (0.28 + 0.72 * inside);
      const orange = r1 * 0.28;
      const o = (y * n + x) * 4;
      albedo[o] = byte(cr * lum * (1 + orange * 0.5));
      albedo[o + 1] = byte(cg * lum * (1 + orange));
      albedo[o + 2] = byte(cb * lum);
      albedo[o + 3] = 255;
      const ang = r2 * 6.2832;
      height[y * n + x] = inside * (0.006 + 0.008 * r1 + (vr.dx * Math.cos(ang) + vr.dy * Math.sin(ang)) * 0.35) + (f - 0.5) * 0.002;
    }
  }
  return { n, albedo, height, tile, gain: 1.2 };
}

/** Seixo branco: pedrinhas arredondadas, cada uma um domo, com sombra nos vãos. */
function genPebble(n, rng, hex) {
  const tile = 0.8;
  const [cr, cg, cb] = hexRgb(hex);
  const g = 15;
  const cells = makeCells(rng, g, g, 0.9);
  const fine = makeFbm(rng, 40, 2);
  const a = tile / g;
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      const vr = voronoi(cells, u * g, v * g, a, a);
      const r0 = cells.rnd[vr.id * 4];
      const r1 = cells.rnd[vr.id * 4 + 1];
      const f = fine(u, v);
      const e = vr.edge;
      const dome = Math.sqrt(clamp01(e / (a * 0.42)));
      const gap = sstep(0.0, 0.004, e);
      const tone = 0.86 + 0.18 * r0;
      const grey = r1 > 0.86 ? 0.82 : 1;
      const lum = tone * grey * (0.5 + 0.5 * gap) * (0.9 + 0.1 * dome) * (0.97 + 0.06 * f);
      const o = (y * n + x) * 4;
      albedo[o] = byte(cr * lum);
      albedo[o + 1] = byte(cg * lum);
      albedo[o + 2] = byte(cb * lum * (0.97 + 0.05 * r1));
      albedo[o + 3] = 255;
      height[y * n + x] = dome * (0.011 + 0.006 * r0);
    }
  }
  return { n, albedo, height, tile, gain: 1.15 };
}

/** Telha metálica trapezoidal: bandejas planas e nervuras a cada 25 cm (ao longo de v). */
function genRoof(n, rng, hex) {
  const tile = 1.0;
  const [cr, cg, cb] = hexRgb(hex);
  const streak = makeFbm(rng, 4, 3);
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x / n;
      const v = y / n;
      const f = (u * 4) % 1;
      const d = Math.abs(f - 0.5);
      const rib = 1 - sstep(0.1, 0.22, d);
      const s = streak(u * 0.5, v);
      const lum = (0.9 + 0.1 * s) * (0.92 + 0.1 * rib);
      const o = (y * n + x) * 4;
      albedo[o] = byte(cr * lum);
      albedo[o + 1] = byte(cg * lum);
      albedo[o + 2] = byte(cb * lum);
      albedo[o + 3] = 255;
      height[y * n + x] = rib * 0.035;
    }
  }
  return { n, albedo, height, tile, gain: 0.8 };
}

/** Ripado horizontal branco (5 ripas por metro) para versões de baixo detalhe dos portões. */
function genSlat(n, hex) {
  const tile = 1.0;
  const [cr, cg, cb] = hexRgb(hex);
  const albedo = new Uint8Array(n * n * 4);
  const height = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    const f = ((y / n) * 8) % 1;
    const slat = sstep(0.3, 0.36, f) * (1 - sstep(0.94, 1.0, f));
    for (let x = 0; x < n; x++) {
      const o = (y * n + x) * 4;
      const lum = 0.16 + 0.84 * slat;
      albedo[o] = byte(cr * lum);
      albedo[o + 1] = byte(cg * lum);
      albedo[o + 2] = byte(cb * lum);
      albedo[o + 3] = 255;
      height[y * n + x] = slat * 0.02;
    }
  }
  return { n, albedo, height, tile, gain: 0.6 };
}

/** Degradê radial suave (luz falsa de spot sobre o chão): alfa no canal A, branco no RGB. */
function genGlowSpot(n) {
  const data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const dx = (x + 0.5) / n - 0.5;
      const dy = (y + 0.5) / n - 0.5;
      const d = Math.sqrt(dx * dx + dy * dy) * 2;
      const a = Math.pow(clamp01(1 - d), 2.2);
      const o = (y * n + x) * 4;
      data[o] = data[o + 1] = data[o + 2] = 255;
      data[o + 3] = byte(a * 255);
    }
  }
  return data;
}

/** Facho de arandela: leque que abre para baixo (v = 1 é a lâmpada), alfa no canal A. */
function genGlowBeam(n) {
  const data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = 1 - (y + 0.5) / n; // 0 na lâmpada
      const half = 0.06 + v * 0.42;
      const across = Math.exp(-(u * u) / (half * half * 0.35));
      const along = Math.pow(clamp01(1 - v), 1.6) * sstep(0.0, 0.06, v);
      const o = (y * n + x) * 4;
      data[o] = data[o + 1] = data[o + 2] = 255;
      data[o + 3] = byte(across * along * 255);
    }
  }
  return data;
}

// ---------------------------------------------------------------------------------------------
// montagem das texturas three
// ---------------------------------------------------------------------------------------------

function dataTexture(THREE, data, n, srgb, tile, aniso) {
  const tex = new THREE.DataTexture(data, n, n, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = aniso;
  if (tile) tex.repeat.set(1 / tile, 1 / tile);
  tex.needsUpdate = true;
  return tex;
}

function toSet(THREE, gen, aniso, list) {
  const map = dataTexture(THREE, gen.albedo, gen.n, true, gen.tile, aniso);
  const normalMap = dataTexture(THREE, normalsFromHeight(gen.height, gen.n, gen.tile / gen.n, gen.gain), gen.n, false, gen.tile, aniso);
  list.push(map, normalMap);
  return { map, normalMap, tile: gen.tile };
}

const cache = new Map();

/**
 * Conjunto de texturas da casa.
 * @param THREE  módulo three
 * @param opts   { tier: 'low'|'mid'|'high', seed, colors (house.colors), anisotropy }
 * @returns { stone, stucco, paver, concrete, porcelain, wood, lawn, mulch, pebble, roof, slat: { map, normalMap, tile },
 *            glowSpot, glowBeam: Texture, dispose() }
 */
export function createHouseTextures(THREE, opts) {
  const o = opts || {};
  const tier = Object.prototype.hasOwnProperty.call(SIZES, o.tier) ? o.tier : "mid";
  const seed = (o.seed >>> 0) || 1;
  const c = o.colors || {};
  const aniso = Math.max(1, Math.min(8, o.anisotropy || (tier === "low" ? 1 : 4)));
  const key = [tier, seed, aniso, c.stone, c.stoneJoint, c.paver, c.concrete, c.door, c.lawn, c.mulch, c.pebble, c.roof, c.frame].join("|");
  let entry = cache.get(key);
  if (!entry) {
    const sz = SIZES[tier];
    const list = [];
    const R = (salt) => mulberry32(hashSeed(seed, "housetex:" + salt));
    const set = {
      stone: toSet(THREE, genStone(sz.big, R("stone"), c.stone || "#e2d8c6", c.stoneJoint || "#8f887c"), aniso, list),
      stucco: toSet(THREE, genStucco(sz.mid, R("stucco")), aniso, list),
      paver: toSet(THREE, genPaver(sz.big, R("paver"), c.paver || "#8c8a88"), aniso, list),
      concrete: toSet(THREE, genConcrete(sz.mid, R("concrete"), c.concrete || "#c9c5bc"), aniso, list),
      porcelain: toSet(THREE, genPorcelain(sz.mid, R("porcelain"), "#d9d3c8"), aniso, list),
      wood: toSet(THREE, genWood(sz.mid, R("wood"), c.door || "#6e3423"), aniso, list),
      lawn: toSet(THREE, genLawn(sz.mid, R("lawn"), c.lawn || "#3f8f2f"), aniso, list),
      mulch: toSet(THREE, genMulch(sz.mid, R("mulch"), c.mulch || "#6b2f22"), aniso, list),
      pebble: toSet(THREE, genPebble(sz.mid, R("pebble"), c.pebble || "#f1efe9"), aniso, list),
      roof: toSet(THREE, genRoof(sz.small, R("roof"), c.roof || "#b9c0c4"), aniso, list),
      slat: toSet(THREE, genSlat(sz.small, c.frame || "#f4f4f1"), aniso, list),
    };
    const spot = dataTexture(THREE, genGlowSpot(64), 64, false, 0, 1);
    const beam = dataTexture(THREE, genGlowBeam(64), 64, false, 0, 1);
    spot.wrapS = spot.wrapT = beam.wrapS = beam.wrapT = THREE.ClampToEdgeWrapping;
    list.push(spot, beam);
    set.glowSpot = spot;
    set.glowBeam = beam;
    entry = { set, list, refs: 0 };
    cache.set(key, entry);
  }
  entry.refs++;
  let released = false;
  return {
    ...entry.set,
    dispose() {
      if (released) return;
      released = true;
      entry.refs--;
      if (entry.refs <= 0) {
        for (const t of entry.list) t.dispose();
        cache.delete(key);
      }
    },
  };
}
