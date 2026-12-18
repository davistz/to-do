// A casa real do dono, modelada sob medida (V2): pórtico alto à esquerda com a laje em balanço, parede de pedra
// irregular recuada com a janela alta, volume baixo à direita com a garagem aberta, corpo dos fundos com
// platibandas e telha metálica, jardim da frente (gramado, canteiro curvo, lajes flutuantes, faixas de concreto),
// rua de bloquete e as luzes de LED que são a assinatura da fachada. Plantas NÃO são daqui (scene/garden.js usa
// as âncoras); módulos fotovoltaicos vêm de scene/panels.js, montados aqui sobre o telhado.
//
// REFERENCIAL DO LOTE (o grupo "house-lot" é posicionado em ctx.lot.centre e girado por ctx.lot.yaw; sem ctx.lot,
// rotation.y = π − orientationDeg): origem no centro do lote, y = 0 no nível do gramado,
//   +X = direita de quem olha a fachada a partir da rua, +Z = rua (frente), Y para cima, metros.
// Toda a geometria estática é assada nesse referencial e fundida por material (poucas chamadas de desenho); por
// isso `position`/`normal` dos vértices já são coordenadas do lote, e é nelas que os shaders calculam a luz
// falsa dos LEDs (fitas e spots analíticos, sem luzes de verdade).
//
// LUZES DA CASA: fator "noite" 0..1 a partir de state.sun.el (1 abaixo de −2°, 0 acima de +3°). Tudo passa por
// uniforms compartilhados, publicados em ctx.uniforms e em ctx.leds:
//   uLedNight {float}       0 de dia .. 1 à noite (escrito aqui a cada update)
//   uLedColor {Color}       branco quente (linear)
//   uLedBoost {Vector4}     multiplicador por grupo: x = moldura, y = linhas verticais, z = lajes, w = demais
//   uLedPulse {Vector4}     pulsos de dados sobre as linhas verticais e as bordas das lajes:
//                           x = amplitude HDR (0 = desligado), y = posição da cabeça em metros ao longo do
//                           caminho, z = espaçamento entre pulsos (m), w = largura do pulso (m)
//   uLedPulseColor {Color}  cor dos pulsos
// O caminho começa no topo das linhas (0 m), desce até o pé (ctx.leds.path.linesEnd) e segue por
// anchors.stepEdges até a quina da laje junto à rua (ctx.leds.path.length). scene/flow.js só precisa escrever
// em uLedPulse para os pulsos correrem por cima dos LEDs fixos.
import * as THREE from "three";
import { mulberry32, hashSeed } from "./materials.js";
import { createHouseTextures } from "./housetex.js";
import { buildPanels, layoutPanels, PANEL_LIFT } from "./panels.js";

const FL = 0.3; // piso da garagem e topo da laje de cima, acima do gramado
const SLAB_T = 0.09; // espessura das lajes flutuantes
const LOW_SLAB = 0.15; // topo da laje de baixo
const STREET_Y = -0.08; // topo do bloquete da rua
const BASE_Y = -0.2; // fundo das placas (a base da maquete, de terrain.js, fica logo abaixo)
const PLATE_Y = -0.03; // topo da placa do lote, sob gramado e canteiros
const BED_Y = -0.012; // casca
const PEBBLE_Y = -0.004; // seixo
const DEG = Math.PI / 180;

/** Intensidades emissivas HDR dos LEDs à noite (acima do limiar do bloom). */
export const LED_GAIN = { frame: 6, lines: 7, slabs: 6, cove: 3.2, spots: 9, sconce: 7, garden: 8, head: 3.5 };

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Fator "noite" das luzes da casa a partir da elevação do Sol em graus. */
export function ledNightFactor(sunElDeg) {
  const el = typeof sunElDeg === "number" && Number.isFinite(sunElDeg) ? sunElDeg : 45;
  return 1 - smooth(-2, 3, el);
}

// ---------------------------------------------------------------------------------------------
// Medidas derivadas (referencial do lote)
// ---------------------------------------------------------------------------------------------

/** Todas as cotas da casa no referencial do lote, a partir da configuração normalizada. */
export function houseLayout(H) {
  const W = H.lot.width;
  const D = H.lot.depth;
  const g = H.lot.garden;
  const s = g / 4.6;
  const zFront = D / 2;
  const zF = zFront - g; // plano da fachada: frente do pilar e da laje
  const nW = 0.15; // muro do vizinho
  const xN = -W / 2 + nW;
  const xL1 = W / 2; // a casa encosta na divisa direita; o que sobra é o corredor lateral esquerdo
  const xT1 = xL1 - H.low.width;
  const xT0 = xT1 - H.tall.width;
  const Ht = H.tall.height;
  const yS = Ht - H.tall.slabHeight; // fundo da laje do pórtico
  const Hl = H.low.height;
  const yC = H.carport.height; // fundo da viga / forro da garagem
  const zs = zF - H.tall.slabOverhang; // face da parede de pedra
  const zTb = zF - H.tall.depth; // fundo do volume alto
  const xP0 = xT1 - H.tall.pier; // face interna do pilar
  const xS0 = xT0 - H.tall.slabSide;
  const xS1 = Math.min(xT1 + 0.4, xL1 - 0.4);
  const zLowFront = zF - 0.08;
  const zCarBack = zLowFront - H.carport.depth;
  const zBack = zF - H.low.depth;
  const wallT = Math.max(0.18, H.low.width - H.carport.width);
  const cx0 = xT1;
  const cx1 = xL1 - wallT;
  const corW = Math.min(2.0, (cx1 - cx0) * 0.44);
  const xCor = cx1 - corW; // pátio descoberto atrás do portão da garagem
  const xDoor0 = cx0 + 0.1; // painel de madeira (porta pivotante) ocupa o resto da parede de fundo
  const doorW = xCor - 0.03 - xDoor0;
  const wx0 = xT0 + H.window.offset;
  const wx1 = wx0 + H.window.width;
  const wy0 = H.window.sill;
  const wy1 = wy0 + H.window.height;
  const recessW = xP0 - xT0;
  const xl1 = Math.min(xP0 - 0.5, Math.max(wx1 + 0.5, xT0 + recessW * 0.79));
  const xl2 = xl1 + 0.2;
  const baseX1 = Math.min(wx1 + 0.45, xl1 - 0.25);
  // lajes flutuantes: A (de cima) em frente ao pilar, B (de baixo) deslocada para a esquerda, junto à rua
  const xUL = xP0 - 0.8;
  const xUR = xT1 + 0.3;
  const zU0 = zF;
  const zU1 = zF + 0.41 * g;
  const xLL = xP0 - 1.9;
  const xLR = xP0 + 0.5;
  const zL0 = zU1 - 0.25;
  const zL1 = zFront - 0.4;
  const xD0 = xT1 + 0.55; // faixas de concreto da entrada de carros
  const xD1 = cx1 - 0.3;
  const yDeck = Hl - 0.45; // laje de cobertura do corpo baixo (dentro da platibanda)
  const yDeckT = Ht - 0.3;
  const zGate = zs - 1.65; // portão de ripas do corredor lateral
  const padX = xN + 0.85;
  const padZ = zF + 0.8 * g;
  return {
    W, D, g, s, zFront, zF, nW, xN, xL1, xT1, xT0, Ht, yS, Hl, yC, zs, zTb, xP0, xS0, xS1, zLowFront,
    zCarBack, zBack, wallT, cx0, cx1, corW, xCor, doorW, xDoor0, wx0, wx1, wy0, wy1, recessW, xl1, xl2, baseX1,
    xUL, xUR, zU0, zU1, xLL, xLR, zL0, zL1, xD0, xD1, yDeck, yDeckT, zGate, padX, padZ, padR: 0.5,
    street: H.lot.street,
  };
}

// ---------------------------------------------------------------------------------------------
// Construtor de geometria por material (UV em metros)
// ---------------------------------------------------------------------------------------------

class Batch {
  constructor() {
    this.p = [];
    this.n = [];
    this.uv = [];
  }

  /** Quadrilátero a,b,c,d; `hint` aponta para fora (a ordem é invertida se preciso). UV planar em metros. */
  face(a, b, c, d, hint, uvs) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;
    let q = [a, b, c, d];
    let t = uvs;
    if (hint && nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) {
      q = [a, d, c, b];
      if (uvs) t = [uvs[0], uvs[3], uvs[2], uvs[1]];
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
    const order = [0, 1, 2, 0, 2, 3];
    for (let k = 0; k < 6; k++) {
      const i = order[k];
      const v = q[i];
      this.p.push(v[0], v[1], v[2]);
      this.n.push(nx, ny, nz);
      if (t) this.uv.push(t[i][0], t[i][1]);
      else if (ay >= ax && ay >= az) this.uv.push(v[0], v[2]);
      else if (ax >= az) this.uv.push(v[2], v[1]);
      else this.uv.push(v[0], v[1]);
    }
    return this;
  }

  /** Caixa alinhada aos eixos. skip: letras das faces a omitir — l (−x) r (+x) b (−y) t (+y) k (−z) f (+z). */
  box(x0, y0, z0, x1, y1, z1, skip) {
    const s = skip || "";
    if (!s.includes("f")) this.face([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]);
    if (!s.includes("k")) this.face([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1]);
    if (!s.includes("r")) this.face([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0]);
    if (!s.includes("l")) this.face([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]);
    if (!s.includes("t")) this.face([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0]);
    if (!s.includes("b")) this.face([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]);
    return this;
  }

  /** Rampa: topo inclinado de (zA, yA) a (zB, yB), laterais até yBot. */
  ramp(x0, x1, zA, yA, zB, yB, yBot) {
    this.face([x0, yB, zB], [x1, yB, zB], [x1, yA, zA], [x0, yA, zA], [0, 1, 0]);
    this.face([x0, yBot, zA], [x0, yBot, zB], [x0, yB, zB], [x0, yA, zA], [-1, 0, 0]);
    this.face([x1, yBot, zB], [x1, yBot, zA], [x1, yA, zA], [x1, yB, zB], [1, 0, 0]);
    this.face([x0, yBot, zB], [x1, yBot, zB], [x1, yB, zB], [x0, yB, zB], [0, 0, 1]);
    this.face([x1, yBot, zA], [x0, yBot, zA], [x0, yA, zA], [x1, yA, zA], [0, 0, -1]);
    return this;
  }

  /** Polígono horizontal (pontos [x, z]) na altura y, olhando para cima. */
  poly(pts, y) {
    const contour = pts.map((q) => new THREE.Vector2(q[0], q[1]));
    const tris = THREE.ShapeUtils.triangulateShape(contour, []);
    for (const tri of tris) {
      let a = pts[tri[0]];
      let b = pts[tri[1]];
      const c = pts[tri[2]];
      // normal para cima: (b − a) × (c − a) com y positivo
      const cy = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]);
      if (cy < 0) {
        const tmp = a;
        a = b;
        b = tmp;
      }
      for (const v of [a, b, c]) {
        this.p.push(v[0], y, v[1]);
        this.n.push(0, 1, 0);
        this.uv.push(v[0], v[1]);
      }
    }
    return this;
  }

  /** Cilindro vertical: lateral e tampa de cima. */
  cyl(cx, cz, r, y0, y1, seg) {
    const top = [];
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const p0 = [cx + Math.cos(a0) * r, cz + Math.sin(a0) * r];
      const p1 = [cx + Math.cos(a1) * r, cz + Math.sin(a1) * r];
      const am = (a0 + a1) / 2;
      this.face([p0[0], y0, p0[1]], [p1[0], y0, p1[1]], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]], [Math.cos(am), 0, Math.sin(am)]);
      top.push(p0);
    }
    this.poly(top, y1);
    return this;
  }

  get count() {
    return this.p.length / 3;
  }

  geometry() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    return geo;
  }
}

/** Fitas e pontos de LED: posição, normal e aLed = (ganho HDR, coordenada do caminho em metros ou −1, grupo). */
class LedBatch {
  constructor() {
    this.p = [];
    this.led = [];
  }

  _quad(a, b, c, d, gain, group, pa, pb) {
    const pts = [a, b, c, a, c, d];
    const path = [pa, pb, pb, pa, pb, pa];
    for (let i = 0; i < 6; i++) {
      this.p.push(pts[i][0], pts[i][1], pts[i][2]);
      this.led.push(gain, path[i], group);
    }
  }

  /** Fita plana de a até b, com `width`, deitada no plano de normal `n`. path: coordenada em a e em b (ou −1). */
  ribbon(a, b, width, n, gain, group, pathA, pathB) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    let sx = n[1] * dz - n[2] * dy;
    let sy = n[2] * dx - n[0] * dz;
    let sz = n[0] * dy - n[1] * dx;
    const len = Math.hypot(sx, sy, sz) || 1;
    const h = width / 2 / len;
    sx *= h;
    sy *= h;
    sz *= h;
    const pa = pathA === undefined ? -1 : pathA;
    const pb = pathB === undefined ? pa : pathB;
    this._quad(
      [a[0] - sx, a[1] - sy, a[2] - sz],
      [b[0] - sx, b[1] - sy, b[2] - sz],
      [b[0] + sx, b[1] + sy, b[2] + sz],
      [a[0] + sx, a[1] + sy, a[2] + sz],
      gain, group, pa, pb
    );
    return this;
  }

  /** Disco pequeno (spot embutido) no plano de normal n (eixo principal). */
  disc(c, r, n, gain, group) {
    const seg = 10;
    const ref = Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let ux = ref[1] * n[2] - ref[2] * n[1];
    let uy = ref[2] * n[0] - ref[0] * n[2];
    let uz = ref[0] * n[1] - ref[1] * n[0];
    const ul = Math.hypot(ux, uy, uz) || 1;
    ux /= ul; uy /= ul; uz /= ul;
    const vx = n[1] * uz - n[2] * uy;
    const vy = n[2] * ux - n[0] * uz;
    const vz = n[0] * uy - n[1] * ux;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const p0 = [c[0] + (Math.cos(a0) * ux + Math.sin(a0) * vx) * r, c[1] + (Math.cos(a0) * uy + Math.sin(a0) * vy) * r, c[2] + (Math.cos(a0) * uz + Math.sin(a0) * vz) * r];
      const p1 = [c[0] + (Math.cos(a1) * ux + Math.sin(a1) * vx) * r, c[1] + (Math.cos(a1) * uy + Math.sin(a1) * vy) * r, c[2] + (Math.cos(a1) * uz + Math.sin(a1) * vz) * r];
      for (const v of [c, p0, p1]) {
        this.p.push(v[0], v[1], v[2]);
        this.led.push(gain, -1, group);
      }
    }
    return this;
  }

  geometry() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    geo.setAttribute("aLed", new THREE.Float32BufferAttribute(this.led, 3));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    return geo;
  }
}

/** Catmull-Rom 2D por pontos de controle [x, z]; devolve uma polilinha suave. */
function spline(ctrl, perSeg) {
  const out = [];
  const n = ctrl.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)];
    const p1 = ctrl[i];
    const p2 = ctrl[i + 1];
    const p3 = ctrl[Math.min(n - 1, i + 2)];
    for (let k = 0; k < perSeg; k++) {
      const t = k / perSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(ctrl[n - 1].slice());
  return out;
}

/** Desloca uma polilinha [x, z] para o lado direito de quem a percorre. */
function offsetLine(line, dist) {
  const out = [];
  for (let i = 0; i < line.length; i++) {
    const a = line[Math.max(0, i - 1)];
    const b = line[Math.min(line.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz) || 1;
    out.push([line[i][0] + (dz / len) * dist, line[i][1] - (dx / len) * dist]);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// GLSL: luz falsa dos LEDs sobre as superfícies (emissivo = albedo × cor do LED × fator)
// ---------------------------------------------------------------------------------------------

const GLOW_PRIMS = /* glsl */ `
float hLedSeg(vec3 p, vec3 n, vec3 a, vec3 b, float pw, float rg) {
  vec3 ab = b - a;
  vec3 q = a + ab * clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0) - p;
  float d = length(q);
  float w = 1.0 - smoothstep(rg * 0.4, rg, d);
  float ndl = clamp((dot(n, q) / max(d, 1e-4) + 0.3) / 1.3, 0.0, 1.0);
  return pw * w * ndl / (d + 0.07);
}
float hLedPoint(vec3 p, vec3 n, vec3 o, float pw, float rg) {
  vec3 q = o - p;
  float d = length(q);
  float w = 1.0 - smoothstep(rg * 0.35, rg, d);
  float ndl = clamp((dot(n, q) / max(d, 1e-4) + 0.5) / 1.5, 0.0, 1.0);
  return pw * w * ndl / (0.05 + d * d);
}
float hLedSpot(vec3 p, vec3 n, vec3 o, vec3 dir, float cosOut, float pw, float rg) {
  vec3 q = o - p;
  float d = length(q);
  vec3 l = q / max(d, 1e-4);
  float cone = smoothstep(cosOut, cosOut + 0.3, dot(-l, dir));
  float w = 1.0 - smoothstep(rg * 0.5, rg, d);
  float ndl = clamp((dot(n, l) + 0.3) / 1.3, 0.0, 1.0);
  return pw * cone * w * ndl / (0.3 + d * d);
}
`;

const gf = (x) => (Math.round(x * 1e4) / 1e4).toFixed(4);
const gv = (a) => `vec3(${gf(a[0])}, ${gf(a[1])}, ${gf(a[2])})`;

/** Corpo GLSL de hLedGlow(p, n) para uma zona: lista de luzes + caixa de corte + preenchimento opcional. */
function glowBody(zone) {
  let s = "";
  if (zone.bounds) {
    s += `if (any(lessThan(p, ${gv(zone.bounds.min)})) || any(greaterThan(p, ${gv(zone.bounds.max)}))) return vec3(0.0);\n`;
  }
  s += "float g = 0.0;\n";
  for (const L of zone.lights) {
    if (L.type === "seg") s += `g += hLedSeg(p, n, ${gv(L.a)}, ${gv(L.b)}, ${gf(L.power)}, ${gf(L.range)});\n`;
    else if (L.type === "point") s += `g += hLedPoint(p, n, ${gv(L.o)}, ${gf(L.power)}, ${gf(L.range)});\n`;
    else if (L.type === "spot") s += `g += hLedSpot(p, n, ${gv(L.o)}, ${gv(L.dir)}, ${gf(L.cos)}, ${gf(L.power)}, ${gf(L.range)});\n`;
  }
  if (zone.fill) {
    const b = zone.fill;
    s += `{
  vec3 lo = smoothstep(${gv(b.min)} - vec3(0.02), ${gv(b.min)} + vec3(0.02), p);
  vec3 hi = 1.0 - smoothstep(${gv(b.max)} - vec3(0.02, 0.02, ${gf(b.soft)}), ${gv(b.max)} + vec3(0.02, 0.02, ${gf(b.soft)}), p);
  g += ${gf(b.amount)} * lo.x * lo.y * lo.z * hi.x * hi.y * hi.z;
}\n`;
  }
  s += "return uLedColor * (min(g, 2.2) * uLedNight);\n";
  return s;
}

/**
 * Acrescenta a um MeshStandardMaterial: argila (no_data) e a luz falsa dos LEDs de uma zona.
 * opts: { key, clay (peso 0..1), glow (corpo GLSL ou "") }
 */
function patchSurface(mat, U, opts) {
  const glow = opts.glow || "";
  const clay = opts.clay === undefined ? 1 : opts.clay;
  mat.customProgramCacheKey = () => "hero-house|" + opts.key;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uLedNight = U.uLedNight;
    shader.uniforms.uLedColor = U.uLedColor;
    shader.uniforms.uHouseClay = U.uHouseClay;
    shader.uniforms.uHouseClayColor = U.uHouseClayColor;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vHousePos;\nvarying vec3 vHouseNrm;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvHousePos = position;\nvHouseNrm = normal;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float uLedNight;
uniform vec3 uLedColor;
uniform float uHouseClay;
uniform vec3 uHouseClayColor;
varying vec3 vHousePos;
varying vec3 vHouseNrm;
${glow ? GLOW_PRIMS + "\nvec3 hLedGlow(vec3 p, vec3 n) {\n" + glow + "}\n" : ""}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{
  float hLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.rgb = mix(diffuseColor.rgb, uHouseClayColor * (0.6 + 0.55 * hLum), uHouseClay * ${gf(clay)});
}`
      );
    if (glow) {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
if (uLedNight > 0.003) totalEmissiveRadiance += diffuseColor.rgb * hLedGlow(vHousePos, normalize(vHouseNrm));`
      );
    }
  };
  return mat;
}

/** Material das fitas de LED: sem iluminação, HDR à noite, difusor claro de dia, pulsos de dados por cima. */
function makeLedMaterial(U) {
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  mat.customProgramCacheKey = () => "hero-house|led";
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uLedNight = U.uLedNight;
    shader.uniforms.uLedColor = U.uLedColor;
    shader.uniforms.uLedBoost = U.uLedBoost;
    shader.uniforms.uLedPulse = U.uLedPulse;
    shader.uniforms.uLedPulseColor = U.uLedPulseColor;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 aLed;\nvarying vec3 vLed;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLed = aLed;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float uLedNight;
uniform vec3 uLedColor;
uniform vec4 uLedBoost;
uniform vec4 uLedPulse;
uniform vec3 uLedPulseColor;
varying vec3 vLed;`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{
  float hBoost = vLed.z < 0.5 ? uLedBoost.x : (vLed.z < 1.5 ? uLedBoost.y : (vLed.z < 2.5 ? uLedBoost.z : uLedBoost.w));
  vec3 hOn = uLedColor * (vLed.x * hBoost);
  vec3 hOff = vec3(0.56, 0.55, 0.52);
  vec3 hCol = mix(hOff, hOn, uLedNight);
  if (vLed.y >= 0.0 && uLedPulse.x > 0.0) {
    float hS = max(uLedPulse.z, 0.05);
    float hQ = mod(vLed.y - uLedPulse.y, hS);
    hQ = min(hQ, hS - hQ);
    float hW = max(uLedPulse.w, 0.01);
    hCol += uLedPulseColor * (uLedPulse.x * exp(-(hQ * hQ) / (hW * hW)));
  }
  diffuseColor.rgb = hCol;
}`
      );
  };
  return mat;
}

/** Vidro: reflexo falso do céu (degradê + Fresnel) e interior em paralaxe com a luminária quadrada do teto. */
function makeGlassMaterial(U, colors, room) {
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(colors.glass).multiplyScalar(0.16), roughness: 0.08, metalness: 0 });
  mat.customProgramCacheKey = () => "hero-house|glass";
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uLedNight = U.uLedNight;
    shader.uniforms.uLedColor = U.uLedColor;
    shader.uniforms.uGlassZenith = U.uGlassZenith;
    shader.uniforms.uGlassHorizon = U.uGlassHorizon;
    shader.uniforms.uHouseClay = U.uHouseClay;
    shader.uniforms.uHouseClayColor = U.uHouseClayColor;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vHousePos;\nvarying vec3 vGlassView;")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
vHousePos = position;
vec3 hGW = (modelMatrix * vec4(position, 1.0)).xyz;
// direção de visão no referencial do lote (modelMatrix só tem rotação e translação)
vGlassView = (hGW - cameraPosition) * mat3(modelMatrix);`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float uLedNight;
uniform vec3 uLedColor;
uniform vec3 uGlassZenith;
uniform vec3 uGlassHorizon;
uniform float uHouseClay;
uniform vec3 uHouseClayColor;
varying vec3 vHousePos;
varying vec3 vGlassView;`
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
{
  vec3 vd = normalize(vGlassView);
  float cosT = clamp(-vd.z, 0.0, 1.0);
  float fres = pow(1.0 - cosT, 3.0);
  vec3 r = vec3(vd.x, vd.y, -vd.z);
  vec3 sky = mix(uGlassHorizon, uGlassZenith, smoothstep(0.0, 0.7, r.y));
  sky = mix(uGlassHorizon * 0.3, sky, smoothstep(-0.3, 0.03, r.y));
  float refl = mix(0.5, 0.95, fres);
  // interior: caixa da sala em paralaxe
  vec3 bmin = ${gv(room.min)};
  vec3 bmax = ${gv(room.max)};
  vec3 rd = vec3(vd.x, vd.y, min(vd.z, -0.05));
  vec3 inv = 1.0 / (rd + vec3(1e-5));
  vec3 tf = max((bmin - vHousePos) * inv, (bmax - vHousePos) * inv);
  float t = min(tf.x, min(tf.y, tf.z));
  vec3 hp = vHousePos + rd * t;
  vec3 lamp = ${gv(room.lamp)};
  float ld = distance(hp, lamp);
  float lit = 1.0 / (1.0 + 0.3 * ld * ld);
  vec3 icol = vec3(0.86, 0.8, 0.72);
  float panel = 0.0;
  if (tf.y <= tf.x && tf.y <= tf.z) {
    if (rd.y > 0.0) {
      icol = vec3(0.93, 0.91, 0.87);
      vec2 dq = abs(hp.xz - lamp.xz);
      panel = (1.0 - smoothstep(${gf(room.lampHalf)} - 0.02, ${gf(room.lampHalf)} + 0.02, max(dq.x, dq.y)));
    } else {
      icol = vec3(0.5, 0.4, 0.31);
    }
  }
  float hOn = uLedNight * uLedNight;
  vec3 interior = icol * (uLedColor * (lit * 0.36 * hOn) + uGlassHorizon * 0.1 * (1.0 - hOn));
  interior += mix(vec3(0.5), uLedColor * 5.0, hOn) * panel * mix(0.25, 1.0, hOn);
  vec3 glass = sky * refl * 0.85 + interior * (1.0 - refl) * vec3(0.9, 0.97, 0.94);
  totalEmissiveRadiance += glass * (1.0 - uHouseClay) + uHouseClayColor * 0.25 * uHouseClay;
}`
      );
  };
  return mat;
}

// ---------------------------------------------------------------------------------------------
// Casa
// ---------------------------------------------------------------------------------------------

export function buildHouse(ctx) {
  const H = ctx.house;
  const L = houseLayout(H);
  const tier = ctx.tier === "low" || ctx.tier === "high" ? ctx.tier : "mid";
  const detail = tier === "low" ? 0 : tier === "high" ? 2 : 1;
  const colors = H.colors;
  const seed = (ctx.seed >>> 0) || 1;
  const rng = mulberry32(hashSeed(seed, "house"));
  const anchors = ctx.anchors || (ctx.anchors = {});
  const shared = ctx.uniforms || (ctx.uniforms = { uTime: { value: 0 } });

  // --- uniforms compartilhados ---------------------------------------------------------------
  const ledColor = new THREE.Color(colors.led);
  const ledMax = Math.max(ledColor.r, ledColor.g, ledColor.b, 1e-3);
  ledColor.multiplyScalar(1 / ledMax);
  const U = {
    uLedNight: shared.uLedNight || { value: 0 },
    uLedColor: shared.uLedColor || { value: ledColor },
    uLedBoost: shared.uLedBoost || { value: new THREE.Vector4(1, 1, 1, 1) },
    uLedPulse: shared.uLedPulse || { value: new THREE.Vector4(0, 0, 1.6, 0.18) },
    uLedPulseColor: shared.uLedPulseColor || { value: new THREE.Color(1.0, 0.82, 0.45) },
    uHouseClay: shared.uHouseClay || { value: 0 },
    uHouseClayColor: shared.uHouseClayColor || { value: (shared.uClayColor && shared.uClayColor.value ? shared.uClayColor.value.clone() : new THREE.Color(0xdcd0c0)) },
    uGlassZenith: { value: new THREE.Color(0.2, 0.4, 0.8) },
    uGlassHorizon: { value: new THREE.Color(0.7, 0.8, 0.95) },
  };
  U.uLedColor.value.copy(ledColor);
  for (const k of ["uLedNight", "uLedColor", "uLedBoost", "uLedPulse", "uLedPulseColor", "uHouseClay", "uHouseClayColor"]) shared[k] = U[k];

  // só os membros usados: passar o namespace inteiro impediria o tree-shaking do three no build
  const THREE_TEX = {
    DataTexture: THREE.DataTexture,
    ClampToEdgeWrapping: THREE.ClampToEdgeWrapping,
    LinearFilter: THREE.LinearFilter,
    LinearMipmapLinearFilter: THREE.LinearMipmapLinearFilter,
    NoColorSpace: THREE.NoColorSpace,
    RGBAFormat: THREE.RGBAFormat,
    RepeatWrapping: THREE.RepeatWrapping,
    SRGBColorSpace: THREE.SRGBColorSpace,
    UnsignedByteType: THREE.UnsignedByteType,
  };
  const tex = createHouseTextures(THREE_TEX, { tier, seed, colors, anisotropy: ctx.maxAnisotropy ? Math.min(8, ctx.maxAnisotropy) : undefined });

  // --- lotes de geometria por material -------------------------------------------------------
  const B = {};
  const batch = (name) => B[name] || (B[name] = new Batch());
  const led = new LedBatch();
  const decal = new Batch();

  const {
    W, D, g, s, zFront, zF, xN, xL1, xT1, xT0, Ht, yS, Hl, yC, zs, zTb, xP0, xS0, xS1, zLowFront, zCarBack,
    zBack, cx0, cx1, xCor, xDoor0, wx0, wx1, wy0, wy1, xl1, xl2, baseX1, xUL, xUR, zU0, zU1, xLL, xLR, zL0, zL1,
    xD0, xD1, yDeck, yDeckT, zGate, padX, padZ, padR,
  } = L;
  const xLot0 = -W / 2;
  const zLot0 = -D / 2;
  const PT = 0.15; // espessura das platibandas

  // =========================== volume alto (pórtico) ===========================
  const stuccoA = batch("stuccoA");
  const stone = batch("stone");
  const frame = batch("frame");
  const zBodyFront = zs - 0.2;
  // corpo e pilar; a coroa (laje do pórtico) cobre o volume inteiro, com balanço à esquerda e à direita,
  // e guarda a telha atrás de platibandas
  stuccoA.box(xT0, 0, zTb, xT1, yS, zBodyFront, "bt");
  stuccoA.box(xP0, 0, zBodyFront, xT1, yS, zF, "bkt");
  stuccoA.box(xS0, yS, zTb, xS1, yDeckT, zF);
  stuccoA.box(xS0, yDeckT, zF - PT, xS1, Ht, zF, "b");
  stuccoA.box(xS0, yDeckT, zTb, xS1, Ht, zTb + PT, "b");
  stuccoA.box(xS0, yDeckT, zTb + PT, xS0 + PT, Ht, zF - PT, "bfk");
  stuccoA.box(xS1 - PT, yDeckT, zTb + PT, xS1, Ht, zF - PT, "bfk");

  // parede de pedra em volta da janela (quatro panos) e barrado saliente com capa
  stone.box(xT0, 0, zBodyFront, wx0, yS, zs, "kb");
  stone.box(wx1, 0, zBodyFront, xP0, yS, zs, "kbr");
  stone.box(wx0, wy1, zBodyFront, wx1, yS, zs, "kblr");
  stone.box(wx0, 0, zBodyFront, wx1, wy0, zs, "kblr");
  stone.box(xT0 - 0.07, 0, zs - 0.75, baseX1, wy0 - 0.05, zs + 0.09, "bk");
  stuccoA.box(xT0 - 0.09, wy0 - 0.05, zs - 0.77, baseX1 + 0.02, wy0, zs + 0.11);

  // janela: moldura de alumínio branco, montantes e travessas; vidro recuado
  const zGlass = zs - 0.1;
  const rv = 0.05; // guarnição
  frame.box(wx0, wy0, zBodyFront, wx0 + rv, wy1, zs + 0.014, "k");
  frame.box(wx1 - rv, wy0, zBodyFront, wx1, wy1, zs + 0.014, "k");
  frame.box(wx0 + rv, wy1 - rv, zBodyFront, wx1 - rv, wy1, zs + 0.014, "klr");
  frame.box(wx0 + rv, wy0, zBodyFront, wx1 - rv, wy0 + rv, zs + 0.014, "klr");
  const fx0 = wx0 + rv;
  const fx1 = wx1 - rv;
  const fy0 = wy0 + rv;
  const fy1 = wy1 - rv;
  const fz0 = zGlass - 0.03;
  const fz1 = zGlass + 0.035;
  const fw = 0.065;
  frame.box(fx0, fy0, fz0, fx0 + fw, fy1, fz1, "k");
  frame.box(fx1 - fw, fy0, fz0, fx1, fy1, fz1, "k");
  frame.box(fx0 + fw, fy1 - fw, fz0, fx1 - fw, fy1, fz1, "k");
  frame.box(fx0 + fw, fy0, fz0, fx1 - fw, fy0 + fw, fz1, "k");
  const cols = H.window.cols;
  const rows = H.window.rows;
  for (let i = 1; i < cols; i++) {
    const x = fx0 + ((fx1 - fx0) * i) / cols;
    frame.box(x - 0.04, fy0 + fw, fz0, x + 0.04, fy1 - fw, fz1, "ktb");
  }
  for (let j = 1; j < rows; j++) {
    const y = fy0 + ((fy1 - fy0) * j) / rows;
    frame.box(fx0 + fw, y - 0.03, fz0, fx1 - fw, y + 0.03, fz1 - 0.006, "klr");
  }
  batch("glass").face([fx0, fy0, zGlass], [fx1, fy0, zGlass], [fx1, fy1, zGlass], [fx0, fy1, zGlass], [0, 0, 1]);

  // telha do volume alto
  const roof = batch("roof");
  const tanT = Math.tan(3 * DEG);
  const yTallRoof = (z) => yDeckT + 0.04 + (zF - PT - z) * tanT;
  {
    const x0 = xS0 + PT + 0.02, x1 = xS1 - PT - 0.02, z0 = zTb + PT + 0.02, z1 = zF - PT - 0.02;
    roof.face([x0, yTallRoof(z1), z1], [x1, yTallRoof(z1), z1], [x1, yTallRoof(z0), z0], [x0, yTallRoof(z0), z0], [0, 1, 0]);
  }

  // =========================== volume baixo, garagem e corpo dos fundos ===========================
  const stuccoB = batch("stuccoB");
  // corpo dos fundos (dois blocos) — a face da frente do primeiro é a parede de fundo da garagem
  stuccoB.box(xT0, 0, zBack, xCor, yDeck, zCarBack, "b");
  stuccoB.box(xT0, 0, zCarBack, xT1, yDeck, zTb, "bk");
  // garagem: parede direita, viga da frente, forro com rebaixo, viga sobre o portão
  stuccoB.box(cx1, PLATE_Y, zCarBack, xL1, Hl, zLowFront, "b");
  stuccoB.box(cx0, yC, zLowFront - 0.25, cx1, Hl, zLowFront, "r");
  const yTray = yC + 0.09;
  const zCeil1 = zLowFront - 0.25;
  stuccoB.box(cx0, yTray, zCarBack, cx1, yDeck, zCeil1, "lrfk");
  const bw = 0.5; // moldura do rebaixo
  stuccoB.box(cx0, yC, zCarBack, cx0 + bw, yTray, zCeil1, "tlfk");
  stuccoB.box(cx1 - bw, yC, zCarBack, cx1, yTray, zCeil1, "trfk");
  stuccoB.box(cx0 + bw, yC, zCarBack, cx1 - bw, yTray, zCarBack + bw, "tlrk");
  stuccoB.box(cx0 + bw, yC, zCeil1 - bw, cx1 - bw, yTray, zCeil1, "tlrf");
  stuccoB.box(xCor, yC, zCarBack - PT, cx1, Hl, zCarBack, "r");
  // platibandas do corpo baixo
  stuccoB.box(xT0, yDeck, zBack, xCor, Hl, zBack + PT, "b");
  stuccoB.box(xT0, yDeck, zBack + PT, xT0 + PT, Hl, zTb, "bk");
  stuccoB.box(xCor - PT, yDeck, zBack + PT, xCor, Hl, zCarBack, "bk");
  stuccoB.box(xT1, yDeck, zCarBack - PT, xCor - PT, Hl, zCarBack, "br");
  stuccoB.box(xT1 - PT, yDeck, zCarBack - PT, xT1, Hl, zTb, "b");
  // muros de divisa: direita (corredor e fundos) e fundos
  stuccoB.box(cx1, PLATE_Y, zLot0 + PT, xL1, 2.5, zCarBack, "b");
  stuccoB.box(xLot0, PLATE_Y, zLot0, xL1, 2.2, zLot0 + PT, "b");
  // muro baixo escalonado da divisa direita, no jardim
  {
    const x0 = xL1 - 0.14;
    const len = zFront - zLowFront;
    const z1 = zLowFront + len * 0.34;
    const z2 = zLowFront + len * 0.67;
    stuccoB.box(x0, PLATE_Y, zLowFront, xL1, 1.15, z1, "bk");
    stuccoB.box(x0, PLATE_Y, z1, xL1, 0.8, z2, "bk");
    stuccoB.box(x0, PLATE_Y, z2, xL1, 0.45, zFront, "bk");
  }

  // telhas: corpo dos fundos (plano único subindo para o fundo) e garagem (cai para a direita)
  const tanR = Math.tan(2 * DEG);
  const zRef = zTb - PT - 0.02;
  const yRearRoof = (z) => yDeck + 0.05 + (zRef - z) * tanR;
  {
    const zb = zBack + PT + 0.02;
    const xa0 = xT0 + PT + 0.02, xa1 = xT1 - PT - 0.02;
    roof.face([xa0, yRearRoof(zRef), zRef], [xa1, yRearRoof(zRef), zRef], [xa1, yRearRoof(zb), zb], [xa0, yRearRoof(zb), zb], [0, 1, 0]);
    const zf = zCarBack - PT - 0.02;
    const xb1 = xCor - PT - 0.02;
    roof.face([xa1, yRearRoof(zf), zf], [xb1, yRearRoof(zf), zf], [xb1, yRearRoof(zb), zb], [xa1, yRearRoof(zb), zb], [0, 1, 0]);
  }
  const tanC = Math.tan(2.5 * DEG);
  const yCarRoof = (x) => yDeck + 0.04 + (cx1 - x) * tanC;
  {
    const x0 = cx0 + 0.02, x1 = cx1 - 0.02, z0 = zCarBack + 0.02, z1 = zCeil1 - 0.02;
    // nervuras ao longo da queda (x): u = z, v = x
    roof.face(
      [x0, yCarRoof(x0), z1], [x1, yCarRoof(x1), z1], [x1, yCarRoof(x1), z0], [x0, yCarRoof(x0), z0], [0, 1, 0],
      [[z1, x0], [z1, x1], [z0, x1], [z0, x0]]
    );
  }

  // porta de madeira e puxador; piso de porcelanato; piso do corredor
  const wood = batch("wood");
  wood.box(xDoor0, FL, zCarBack, xCor - 0.03, yC, zCarBack + 0.045, "kb");
  const fixture = batch("fixture");
  {
    // folha pivotante à direita do painel: friso escuro e puxador vertical
    const doorW = L.doorW;
    const leafW = Math.min(1.25, doorW - 0.3);
    const xLeaf = xCor - 0.03 - leafW;
    if (doorW > leafW + 0.35) batch("dark").box(xLeaf - 0.006, FL, zCarBack + 0.04, xLeaf + 0.006, yC, zCarBack + 0.047, "kbt");
    fixture.box(xLeaf + 0.13, FL + 0.55, zCarBack + 0.045, xLeaf + 0.165, FL + 1.75, zCarBack + 0.105, "k");
  }
  // pátio descoberto atrás do portão: muro de fundo
  const zYard = zCarBack - Math.min(2.8, (zCarBack - zBack) * 0.45);
  stuccoB.box(xCor, PLATE_Y, zYard - PT, cx1, 2.35, zYard, "bl");
  batch("porcelain").box(cx0, PLATE_Y, zCarBack, cx1, FL, zLowFront, "bk");
  const concrete = batch("concrete");
  concrete.box(xCor, PLATE_Y, zBack, cx1, FL, zCarBack, "bf");

  // portões de ripas (alumínio branco)
  const slatGate = (x0, x1, z, y0, y1, facing) => {
    const t = 0.03;
    const z0 = z - t / 2;
    const z1 = z + t / 2;
    frame.box(x0, y0, z0 - 0.01, x0 + 0.05, y1, z1 + 0.01, "b");
    frame.box(x1 - 0.05, y0, z0 - 0.01, x1, y1, z1 + 0.01, "b");
    frame.box(x0 + 0.05, y1 - 0.05, z0, x1 - 0.05, y1, z1, "lr");
    frame.box(x0 + 0.05, y0, z0, x1 - 0.05, y0 + 0.05, z1, "lr");
    const pitch = 0.118;
    const n = Math.max(2, Math.floor((y1 - y0 - 0.14) / pitch));
    const start = y0 + 0.07 + (y1 - y0 - 0.14 - n * pitch) / 2 + 0.02;
    for (let i = 0; i < n; i++) {
      const y = start + i * pitch;
      frame.box(x0 + 0.05, y, z0 + 0.004, x1 - 0.05, y + 0.072, z1 - 0.004, facing > 0 ? "lrk" : "lr");
    }
  };
  slatGate(xN, xT0, zGate, 0.02, 1.55, 1);
  slatGate(xCor + 0.02, cx1 - 0.02, zCarBack - 0.06, FL + 0.03, FL + 1.25, 0);

  // =========================== vizinho (dica) ===========================
  // Muro alto só ao lado da casa; no jardim ele desce em degraus para não esconder o gramado da câmera padrão.
  const neighbour = batch("neighbour");
  {
    const zHigh = zGate + 0.35;
    const zMid = Math.min(zFront - 1.6, zs + 0.9);
    neighbour.box(xLot0, PLATE_Y, zLot0 + PT, xN, 2.55, zHigh, "b");
    neighbour.box(xLot0, PLATE_Y, zHigh, xN, 1.25, zMid, "bk");
    neighbour.box(xLot0, PLATE_Y, zMid, xN, 0.42, zFront - 0.6, "bk");
  }

  // =========================== chão ===========================
  const lawn = batch("lawn");
  const mulch = batch("mulch");
  const pebble = batch("pebble");
  const dark = batch("dark");
  // placa do lote (as laterais fazem a guia junto à rua)
  concrete.box(xLot0, BASE_Y, zLot0, xL1, PLATE_Y, zFront, "b");
  // piso do corredor lateral atrás do portão e quintal dos fundos
  concrete.poly([[xN, zBack - 1.1], [xT0, zBack - 1.1], [xT0, zGate], [xN, zGate]], 0);
  concrete.poly([[xT0, zBack - 1.1], [xCor, zBack - 1.1], [xCor, zBack], [xT0, zBack]], 0);
  lawn.poly([[xN, zLot0 + PT], [cx1, zLot0 + PT], [cx1, zBack - 1.1], [xN, zBack - 1.1]], 0);

  // canteiro curvo: curva gramado/casca, do barrado de pedra até a rua
  const curve = spline(
    [
      [baseX1, zs],
      [baseX1 - 0.4, zF + 0.25 * s],
      [xUL - 0.9, zF + 1.1 * s],
      [xLL - 0.6, zF + 2.0 * s],
      [xLL - 1.05, zF + 3.0 * s],
      [xLL - 0.95, zF + 3.9 * s],
      [xLL - 0.7, zFront],
    ],
    detail === 0 ? 4 : 8
  );
  const lawnPoly = [[xN, zFront], ...curve.slice().reverse(), [xT0, zs], [xT0, zGate], [xN, zGate]];
  lawn.poly(lawnPoly, 0);
  const bedPoly = [...curve, [xD0, zFront], [xD0, zLowFront], [xT1, zLowFront], [xT1, zF], [xP0, zF], [xP0, zs]];
  mulch.poly(bedPoly, BED_Y);
  // seixo branco por dentro, deixando uma faixa de casca junto ao gramado, à rua e às faixas da garagem
  {
    const inner = offsetLine(curve, 0.34).filter((q) => q[1] > zF + 0.45 * s && q[1] < zFront - 0.32);
    const pebPoly = [
      ...inner,
      [xD0 - 0.26, zFront - 0.32],
      [xD0 - 0.26, zU1 + 0.28],
      [xUL + 0.3, zU1 + 0.28],
      [xUL + 0.3, zF + 0.45 * s],
    ];
    if (inner.length >= 2) pebble.poly(pebPoly, PEBBLE_Y);
  }
  // faixa de casca junto ao muro baixo da direita
  mulch.poly([[xD1, zLowFront], [xL1 - 0.14, zLowFront], [xL1 - 0.14, zFront], [xD1, zFront]], BED_Y);

  // lajes flutuantes com base recuada escura
  concrete.box(xUL, FL - SLAB_T, zU0, xUR, FL, zU1);
  dark.box(xUL + 0.24, PLATE_Y, zU0, xUR - 0.24, FL - SLAB_T, zU1 - 0.26, "bkt");
  concrete.box(xLL, LOW_SLAB - SLAB_T, zL0, xLR, LOW_SLAB, zL1);
  dark.box(xLL + 0.2, PLATE_Y, zL0 + 0.1, xLR - 0.2, LOW_SLAB - SLAB_T, zL1 - 0.2, "bt");

  // entrada de carros: quatro faixas de concreto com juntas de grama, em rampa suave até a garagem
  {
    const len = zFront - zLowFront;
    const joint = 0.15;
    const strip = (len - 4 * joint) / 4;
    const y0 = FL;
    const y1 = -0.02;
    const yAt = (z) => y0 + ((z - zLowFront) / len) * (y1 - y0);
    let z = zLowFront;
    for (let i = 0; i < 4; i++) {
      lawn.ramp(xD0, xD1, z, yAt(z) - 0.02, z + joint, yAt(z + joint) - 0.02, PLATE_Y);
      z += joint;
      concrete.ramp(xD0, xD1, z, yAt(z), z + strip, yAt(z + strip), PLATE_Y);
      z += strip;
    }
  }

  // rua de bloquete: placa da largura da base da maquete, com os cantos da frente arredondados
  const tm = { left: 1.5, right: 2.6, back: 1.3, front: L.street };
  {
    const sx0 = xLot0 - tm.left + 0.09;
    const sx1 = xL1 + tm.right - 0.09;
    const sz1 = zFront + L.street - 0.09;
    const r = Math.min(1.06, L.street - 0.2);
    const pts = [[sx0, zFront], [sx1, zFront]];
    const cs = detail === 0 ? 5 : 9;
    for (let i = 0; i <= cs; i++) {
      const a = (i / cs) * (Math.PI / 2);
      pts.push([sx1 - r + Math.cos(a) * r, sz1 - r + Math.sin(a) * r]);
    }
    for (let i = 0; i <= cs; i++) {
      const a = Math.PI / 2 + (i / cs) * (Math.PI / 2);
      pts.push([sx0 + r + Math.cos(a) * r, sz1 - r + Math.sin(a) * r]);
    }
    const paver = batch("paver");
    paver.poly(pts, STREET_Y);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      if (i === 0) continue; // a borda junto ao lote fica coberta pela placa do lote
      const mx = (a[0] + b[0]) / 2 - (sx0 + sx1) / 2;
      const mz = (a[1] + b[1]) / 2 - zFront;
      paver.face([a[0], BASE_Y, a[1]], [b[0], BASE_Y, b[1]], [b[0], STREET_Y, b[1]], [a[0], STREET_Y, a[1]], [mx, 0, mz + 0.01]);
    }
    // fecha a borda de trás fora da largura do lote
    paver.face([sx0, BASE_Y, zFront], [xLot0, BASE_Y, zFront], [xLot0, STREET_Y, zFront], [sx0, STREET_Y, zFront], [0, 0, -1]);
    paver.face([xL1, BASE_Y, zFront], [sx1, BASE_Y, zFront], [sx1, STREET_Y, zFront], [xL1, STREET_Y, zFront], [0, 0, -1]);
  }

  // base redonda das moedas, no gramado
  concrete.cyl(padX, padZ, padR + 0.05, 0, 0.03, detail === 0 ? 16 : 28);
  stone.cyl(padX, padZ, padR, 0.03, 0.055, detail === 0 ? 16 : 28);

  // =========================== LEDs ===========================
  const G = LED_GAIN;
  // moldura: fita no forro da laje, junto à pedra, que vira a quina e segue para trás pelo beiral esquerdo
  const zStrip = zs + 0.14;
  const xSide = xT0 - Math.min(0.24, (xT0 - xS0) * 0.45);
  const sideLen = Math.min(2.3, zF - zTb - 0.5);
  const stripA = [xSide, yS - 0.004, zStrip];
  const stripB = [xP0 - 0.02, yS - 0.004, zStrip];
  const sideEnd = [xSide, yS - 0.004, zStrip - sideLen];
  led.ribbon(stripA, stripB, 0.04, [0, -1, 0], G.frame, 0);
  led.ribbon([stripA[0], yS - 0.022, zStrip], [stripB[0], yS - 0.022, zStrip], 0.026, [0, 0, 1], G.frame, 0);
  led.ribbon([xSide, yS - 0.004, zStrip + 0.02], sideEnd, 0.04, [0, -1, 0], G.frame, 0);
  led.ribbon([xSide, yS - 0.022, zStrip + 0.02], [xSide, yS - 0.022, sideEnd[2]], 0.026, [-1, 0, 0], G.frame, 0);
  // duas linhas verticais na pedra, do fundo da laje ao chão
  const zLine = zs + 0.012;
  const lineTop = yS - 0.01;
  const lineBot = 0.03;
  const lineLen = lineTop - lineBot;
  for (const x of [xl1, xl2]) {
    frame.box(x - 0.024, lineBot, zs, x + 0.024, lineTop, zs + 0.008, "kb"); // perfil de alumínio do LED
    led.ribbon([x, lineTop, zLine], [x, lineBot, zLine], 0.03, [0, 0, 1], G.lines, 1, 0, lineLen);
  }
  // fita na verga da janela
  const headA = [fx0 + 0.02, fy1 - 0.004, zs - 0.03];
  const headB = [fx1 - 0.02, fy1 - 0.004, zs - 0.03];
  led.ribbon(headA, headB, 0.03, [0, -1, 0], G.head, 3);
  led.ribbon([headA[0], fy1 - 0.02, zs - 0.012], [headB[0], fy1 - 0.02, zs - 0.012], 0.022, [0, 0, 1], G.head, 3);

  // lajes: faixa de luz logo abaixo da borda. Caminho da energia: pé das linhas -> laje A -> laje B -> quina da rua
  const yUA = FL - SLAB_T;
  const yUB = LOW_SLAB - SLAB_T;
  const foot = [(xl1 + xl2) / 2, lineBot, zs + 0.02];
  const sA0 = [xUL, yUA - 0.016, zU0 + 0.02];
  const sA1 = [xUL, yUA - 0.016, zU1];
  const sB0 = [xLL, yUB - 0.016, zL0];
  const sB1 = [xLL, yUB - 0.016, zL1];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const pFoot = lineLen;
  const pA0 = pFoot + dist(foot, sA0);
  const pA1 = pA0 + dist(sA0, sA1);
  const pB0 = pA1 + dist(sA1, sB0);
  const pB1 = pB0 + dist(sB0, sB1);
  const edge = (a, b, n, pa, pb) => {
    const o = 0.035; // recuo sob a borda
    led.ribbon([a[0] - n[0] * o, a[1], a[2] - n[2] * o], [b[0] - n[0] * o, b[1], b[2] - n[2] * o], 0.032, n, G.slabs, 2, pa, pb);
  };
  // laje A: esquerda, frente, direita
  edge(sA0, sA1, [-1, 0, 0], pA0, pA1);
  edge(sA1, [xUR, sA1[1], zU1], [0, 0, 1], pA1, pA1 + (xUR - xUL));
  edge([xUR, sA1[1], zU1], [xUR, sA1[1], zU0 + 0.02], [1, 0, 0], pA1 + (xUR - xUL), pA1 + (xUR - xUL) + (zU1 - zU0));
  // laje B: trás (trecho exposto), esquerda, frente, direita
  edge([xUL, sB0[1], zL0], sB0, [0, 0, -1], pA1 + dist(sA1, [xUL, sB0[1], zL0]), pB0);
  edge(sB0, sB1, [-1, 0, 0], pB0, pB1);
  edge(sB1, [xLR, sB1[1], zL1], [0, 0, 1], pB1, pB1 + (xLR - xLL));
  edge([xLR, sB1[1], zL1], [xLR, sB1[1], zU1 + 0.02], [1, 0, 0], pB1 + (xLR - xLL), pB1 + (xLR - xLL) + (zL1 - zU1));

  // garagem: sanca de LED no rebaixo e spots embutidos na moldura
  const yCove = yC + 0.045;
  led.ribbon([cx0 + bw + 0.004, yCove, zCarBack + bw], [cx0 + bw + 0.004, yCove, zCeil1 - bw], 0.03, [1, 0, 0], G.cove, 3);
  led.ribbon([cx1 - bw - 0.004, yCove, zCarBack + bw], [cx1 - bw - 0.004, yCove, zCeil1 - bw], 0.03, [-1, 0, 0], G.cove, 3);
  led.ribbon([cx0 + bw, yCove, zCarBack + bw + 0.004], [cx1 - bw, yCove, zCarBack + bw + 0.004], 0.03, [0, 0, 1], G.cove, 3);
  led.ribbon([cx0 + bw, yCove, zCeil1 - bw - 0.004], [cx1 - bw, yCove, zCeil1 - bw - 0.004], 0.03, [0, 0, -1], G.cove, 3);
  const carSpots = [];
  {
    const depth = zCeil1 - zCarBack;
    for (let i = 0; i < 3; i++) {
      const z = zCarBack + depth * (0.2 + 0.3 * i);
      carSpots.push([cx1 - 0.25, yC - 0.003, z], [cx0 + 0.25, yC - 0.003, z]);
    }
    for (const c of carSpots) {
      fixture.cyl(c[0], c[2], 0.06, yC - 0.006, yC - 0.001, 10);
      led.disc(c, 0.04, [0, -1, 0], G.spots, 3);
    }
  }

  // arandelas: caixinha escura com luz para cima e para baixo + facho falso na parede
  const sconces = [];
  const addSconce = (x, y, z, nx) => {
    const d = 0.055;
    const xa = nx > 0 ? x : x - d;
    fixture.box(xa, y - 0.06, z - 0.035, xa + d, y + 0.06, z + 0.035);
    const xc = x + nx * d * 0.5;
    led.ribbon([xc, y - 0.062, z - 0.025], [xc, y - 0.062, z + 0.025], 0.04, [0, -1, 0], G.sconce, 3);
    led.ribbon([xc, y + 0.062, z - 0.025], [xc, y + 0.062, z + 0.025], 0.04, [0, 1, 0], G.sconce, 3);
    const xd = x + nx * 0.006;
    const hw = 0.3;
    decal.face([xd, y - 1.25, z - hw], [xd, y - 1.25, z + hw], [xd, y - 0.04, z + hw], [xd, y - 0.04, z - hw], [nx, 0, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    decal.face([xd, y + 0.04, z - hw * 0.8], [xd, y + 0.04, z + hw * 0.8], [xd, y + 0.6, z + hw * 0.8], [xd, y + 0.6, z - hw * 0.8], [nx, 0, 0], [[0, 1], [1, 1], [1, 0], [0, 0]]);
    sconces.push([x + nx * 0.03, y, z]);
  };
  {
    // muro do vizinho, ao longo do corredor lateral
    const n = 6;
    for (let i = 0; i < n; i++) addSconce(xN, 1.95, zGate - 0.55 - i * 1.4, 1);
    // parede direita da garagem e muro do corredor dos fundos
    addSconce(cx1, FL + 1.75, zCarBack + (zCeil1 - zCarBack) * 0.42, -1);
    // muro de fundo do pátio (visto por cima do portão de ripas)
    const yw = FL + 1.5;
    for (const fx of [0.3, 0.72]) {
      const x = xCor + (cx1 - xCor) * fx;
      const d = 0.055;
      fixture.box(x - 0.035, yw - 0.06, zYard, x + 0.035, yw + 0.06, zYard + d);
      led.ribbon([x - 0.025, yw - 0.062, zYard + d * 0.5], [x + 0.025, yw - 0.062, zYard + d * 0.5], 0.04, [0, -1, 0], G.sconce, 3);
      led.ribbon([x - 0.025, yw + 0.062, zYard + d * 0.5], [x + 0.025, yw + 0.062, zYard + d * 0.5], 0.04, [0, 1, 0], G.sconce, 3);
      const zd = zYard + 0.006;
      const hw = 0.3;
      decal.face([x - hw, yw - 1.25, zd], [x + hw, yw - 1.25, zd], [x + hw, yw - 0.04, zd], [x - hw, yw - 0.04, zd], [0, 0, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      decal.face([x - hw * 0.8, yw + 0.04, zd], [x + hw * 0.8, yw + 0.04, zd], [x + hw * 0.8, yw + 0.6, zd], [x - hw * 0.8, yw + 0.6, zd], [0, 0, 1], [[0, 1], [1, 1], [1, 0], [0, 0]]);
      sconces.push([x, yw, zYard + 0.03]);
    }
  }

  // espetos de jardim no canteiro
  const gardenSpots = [];
  {
    const pick = (t) => curve[Math.min(curve.length - 1, Math.round(t * (curve.length - 1)))];
    const inward = offsetLine(curve, 0.16);
    const ix = (t) => inward[Math.min(inward.length - 1, Math.round(t * (inward.length - 1)))];
    void pick;
    for (const t of [0.2, 0.52, 0.86]) {
      const q = ix(t);
      gardenSpots.push([q[0], 0.1, q[1]]);
    }
    gardenSpots.push([(xLR + xD0) / 2 + 0.05, 0.1, zFront - 0.75]);
    for (const c of gardenSpots) {
      fixture.cyl(c[0], c[2], 0.035, BED_Y, c[1], 8);
      led.disc([c[0], c[1] + 0.003, c[2]], 0.026, [0, 1, 0], G.garden, 3);
    }
  }

  // =========================== zonas de luz falsa ===========================
  const zoneFacade = {
    bounds: { min: [xS0 - 0.9, -0.3, zTb - 0.4], max: [xS1 + 0.3, Ht, zF + 2.2] },
    lights: [
      { type: "seg", a: [xl1, lineBot, zs + 0.03], b: [xl1, lineTop, zs + 0.03], power: 0.12, range: 1.5 },
      { type: "seg", a: [xl2, lineBot, zs + 0.03], b: [xl2, lineTop, zs + 0.03], power: 0.12, range: 1.5 },
      { type: "seg", a: [stripA[0], yS - 0.05, zStrip], b: [stripB[0], yS - 0.05, zStrip], power: 0.25, range: 1.7 },
      { type: "seg", a: [xSide, yS - 0.05, zStrip], b: [xSide, yS - 0.05, sideEnd[2]], power: 0.16, range: 1.5 },
      { type: "seg", a: [headA[0], fy1 - 0.03, zs - 0.03], b: [headB[0], fy1 - 0.03, zs - 0.03], power: 0.07, range: 0.7 },
    ],
  };
  const slabLight = (a, b) => ({ type: "seg", a, b, power: 0.2, range: 1.15 });
  const zoneGround = {
    bounds: { min: [xLL - 2.6, -0.3, zs - 0.3], max: [xD0 + 1.4, 0.6, zFront + 1.6] },
    lights: [
      slabLight([xUL - 0.02, yUA - 0.02, zU0], [xUL - 0.02, yUA - 0.02, zU1]),
      slabLight([xUL, yUA - 0.02, zU1 + 0.02], [xUR, yUA - 0.02, zU1 + 0.02]),
      slabLight([xUR + 0.02, yUA - 0.02, zU1], [xUR + 0.02, yUA - 0.02, zU0]),
      slabLight([xLL - 0.02, yUB - 0.02, zL0], [xLL - 0.02, yUB - 0.02, zL1]),
      slabLight([xLL, yUB - 0.02, zL1 + 0.02], [xLR, yUB - 0.02, zL1 + 0.02]),
      slabLight([xLR + 0.02, yUB - 0.02, zL1], [xLR + 0.02, yUB - 0.02, zU1]),
      { type: "seg", a: [(xl1 + xl2) / 2, 0.05, zs + 0.04], b: [(xl1 + xl2) / 2, 1.2, zs + 0.04], power: 0.16, range: 1.3 },
      ...gardenSpots.map((c) => ({ type: "point", o: [c[0], c[1] + 0.06, c[2]], power: 0.1, range: 1.1 })),
    ],
  };
  const zoneCarport = {
    bounds: { min: [cx0 - 0.4, -0.3, zCarBack - 4.6], max: [xL1 + 0.1, Hl, zLowFront + 2.4] },
    lights: [
      ...carSpots.map((c) => ({ type: "spot", o: [c[0], c[1] - 0.02, c[2]], dir: [0, -1, 0], cos: 0.42, power: 1.25, range: 3.6 })),
      { type: "seg", a: [cx0 + bw + 0.05, yCove, zCarBack + bw], b: [cx0 + bw + 0.05, yCove, zCeil1 - bw], power: 0.07, range: 2.2 },
      { type: "seg", a: [cx1 - bw - 0.05, yCove, zCarBack + bw], b: [cx1 - bw - 0.05, yCove, zCeil1 - bw], power: 0.07, range: 2.2 },
    ],
    fill: { min: [cx0 - 0.05, -0.1, zCarBack - 0.05], max: [cx1 + 0.05, yTray + 0.05, zLowFront + 0.3], soft: 0.9, amount: 0.2 },
  };

  // =========================== materiais ===========================
  const mats = {};
  const std = (key, params, opts) => {
    const m = new THREE.MeshStandardMaterial(params);
    patchSurface(m, U, { key, ...opts });
    mats[key] = m;
    return m;
  };
  const ns = (v) => new THREE.Vector2(v, v);
  const glowFacade = glowBody(zoneFacade);
  const glowGround = glowBody(zoneGround);
  const glowCarport = glowBody(zoneCarport);
  const stuccoParams = (hex) => ({ color: hex, map: tex.stucco.map, normalMap: tex.stucco.normalMap, normalScale: ns(0.45), roughness: 0.93, metalness: 0 });
  std("stuccoA", stuccoParams(colors.stucco), { glow: glowFacade });
  std("stuccoB", stuccoParams(colors.stucco), { glow: glowCarport });
  std("neighbour", stuccoParams(colors.neighbour), { glow: "" });
  std("stone", { color: 0xffffff, map: tex.stone.map, normalMap: tex.stone.normalMap, normalScale: ns(0.75), roughness: 0.86, metalness: 0 }, { glow: glowFacade });
  std("frame", { color: colors.frame, roughness: 0.42, metalness: 0.12 }, { glow: glowFacade });
  std("wood", { color: 0xffffff, map: tex.wood.map, normalMap: tex.wood.normalMap, normalScale: ns(0.6), roughness: 0.55, metalness: 0 }, { glow: glowCarport });
  std("porcelain", { color: 0xffffff, map: tex.porcelain.map, normalMap: tex.porcelain.normalMap, normalScale: ns(0.3), roughness: 0.32, metalness: 0 }, { glow: glowCarport });
  std("concrete", { color: 0xffffff, map: tex.concrete.map, normalMap: tex.concrete.normalMap, normalScale: ns(0.5), roughness: 0.84, metalness: 0 }, { glow: glowGround });
  std("paver", { color: 0xffffff, map: tex.paver.map, normalMap: tex.paver.normalMap, normalScale: ns(0.9), roughness: 0.9, metalness: 0 }, { glow: glowGround });
  std("lawn", { color: 0xffffff, map: tex.lawn.map, normalMap: tex.lawn.normalMap, normalScale: ns(0.7), roughness: 0.95, metalness: 0 }, { glow: glowGround, clay: 0.4 });
  std("mulch", { color: 0xffffff, map: tex.mulch.map, normalMap: tex.mulch.normalMap, normalScale: ns(1.0), roughness: 0.95, metalness: 0 }, { glow: glowGround, clay: 0.4 });
  std("pebble", { color: 0xffffff, map: tex.pebble.map, normalMap: tex.pebble.normalMap, normalScale: ns(1.0), roughness: 0.62, metalness: 0 }, { glow: glowGround, clay: 0.4 });
  std("roof", { color: 0xffffff, map: tex.roof.map, normalMap: tex.roof.normalMap, normalScale: ns(1.0), roughness: 0.48, metalness: 0.12 }, { glow: "" });
  std("dark", { color: 0x191817, roughness: 1, metalness: 0 }, { glow: "", clay: 0 });
  std("fixture", { color: 0x2a2a2d, roughness: 0.5, metalness: 0.3 }, { glow: "", clay: 0 });
  const roomDepth = Math.min(3.2, zBodyFront - zTb - 0.3);
  mats.glass = makeGlassMaterial(U, colors, {
    min: [xT0 + 0.25, FL, zGlass - roomDepth],
    max: [xP0 - 0.1, yS - 0.25, zGlass + 0.5],
    lamp: [(wx0 + wx1) / 2 + 0.15, yS - 0.27, zGlass - Math.min(1.5, roomDepth * 0.5)],
    lampHalf: 0.36,
  });
  mats.led = makeLedMaterial(U);
  mats.decal = new THREE.MeshBasicMaterial({
    map: tex.glowBeam,
    color: 0x000000,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  // =========================== malhas ===========================
  const root = new THREE.Group();
  root.name = "house";
  const lotGroup = new THREE.Group();
  lotGroup.name = "house-lot";
  const yaw = ctx.lot && typeof ctx.lot.yaw === "number" ? ctx.lot.yaw : Math.PI - H.orientationDeg * DEG;
  lotGroup.rotation.y = yaw;
  if (ctx.lot && ctx.lot.centre) lotGroup.position.set(ctx.lot.centre.x, 0, ctx.lot.centre.z);
  root.add(lotGroup);

  const NO_CAST = { lawn: 1, mulch: 1, pebble: 1, paver: 1, porcelain: 1, glass: 1, dark: 1 };
  const geos = [];
  for (const name of Object.keys(B)) {
    if (!B[name].count) continue;
    const geo = B[name].geometry();
    geos.push(geo);
    const mesh = new THREE.Mesh(geo, mats[name]);
    mesh.name = "house-" + name;
    mesh.castShadow = !NO_CAST[name];
    mesh.receiveShadow = name !== "glass";
    lotGroup.add(mesh);
  }
  {
    const geo = led.geometry();
    geos.push(geo);
    const mesh = new THREE.Mesh(geo, mats.led);
    mesh.name = "house-leds";
    lotGroup.add(mesh);
    const dgeo = decal.geometry();
    geos.push(dgeo);
    const dmesh = new THREE.Mesh(dgeo, mats.decal);
    dmesh.name = "house-sconce-beams";
    dmesh.renderOrder = 2;
    lotGroup.add(dmesh);
  }
  // a rua acompanha a base da maquete: não entra na caixa da casa que o index mede
  const paverMesh = lotGroup.getObjectByName("house-paver");
  // a rua inteira é desenhada pelo chão do quarteirão (terrain.js); o trecho da casa ficaria com emenda
  if (paverMesh) {
    paverMesh.userData.noBounds = true;
    paverMesh.visible = false;
  }
  root.updateMatrixWorld(true);

  // =========================== âncoras (mundo) ===========================
  const P = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(lotGroup.matrixWorld);
  const Pv = (a) => P(a[0], a[1], a[2]);
  const Dir = (x, y, z) => new THREE.Vector3(x, y, z).transformDirection(lotGroup.matrixWorld);
  const flat = (x, z) => {
    const v = P(x, 0, z);
    return { x: v.x, z: v.z };
  };

  // painéis: plano de montagem inclinado para a frente da casa, sobre o telhado escolhido
  const pc = H.panels;
  const tilt = pc.tiltDeg * DEG;
  let region;
  if (pc.roof === "tall") region = { x0: xS0 + 0.4, x1: xS1 - 0.4, z0: zTb + 0.4, z1: zF - PT - 0.35, y: (x, z) => yTallRoof(z) };
  else if (pc.roof === "low") region = { x0: cx0 + 0.35, x1: cx1 - 0.35, z0: zCarBack + 0.35, z1: zCeil1 - 0.35, y: (x) => yCarRoof(x) };
  else region = { x0: xT0 + 0.42, x1: xCor - 0.42, z0: zBack + 0.45, z1: zCarBack - 0.45, y: (x, z) => yRearRoof(z) };
  const regW = Math.max(0.5, region.x1 - region.x0);
  const regL = Math.max(0.5, region.z1 - region.z0);
  const pl = layoutPanels(pc, regW, regL / Math.cos(tilt));
  const planL = pl.height * Math.cos(tilt);
  const ax0 = Math.min(region.x1 - pl.width, Math.max(region.x0, region.x0 + pc.offset[0]));
  const az0 = Math.min(region.z1 - planL, Math.max(region.z0, region.z0 - pc.offset[1]));
  const az1 = az0 + planL; // borda baixa (frente)
  const yLowEdge = Math.max(region.y(ax0, az1), region.y(ax0 + pl.width, az1)) + 0.16;
  const mountY = (z) => yLowEdge + ((az1 - z) / Math.cos(tilt)) * Math.sin(tilt);
  const pcx = ax0 + pl.width / 2;
  const pcz = (az0 + az1) / 2;
  const pcy = mountY(pcz);
  const uAxis = Dir(1, 0, 0);
  const vAxis = Dir(0, Math.sin(tilt), -Math.cos(tilt));
  const normal = Dir(0, Math.cos(tilt), Math.sin(tilt));
  anchors.roofPlane = { origin: P(pcx, pcy, pcz), uAxis, vAxis, normal, size: [pl.width, pl.height], roof: pc.roof };
  anchors.panelLayout = pl;
  anchors.panelCentre = P(pcx, pcy + PANEL_LIFT, pcz);
  anchors.panelCorners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) =>
    anchors.roofPlane.origin.clone().addScaledVector(uAxis, (a * pl.width) / 2).addScaledVector(vAxis, (b * pl.height) / 2).addScaledVector(normal, PANEL_LIFT)
  );
  anchors.panelLegs = [];
  for (const fx of [0.04, 0.5, 0.96]) {
    for (const fv of [0.03, 0.5, 0.97]) {
      const x = ax0 + pl.width * fx;
      const z = az1 - planL * fv;
      const top = mountY(z) + PANEL_LIFT - 0.05;
      const bottom = region.y(x, z) + 0.01;
      if (top - bottom > 0.06) anchors.panelLegs.push({ top: P(x, top, z), bottom: P(x, bottom, z) });
    }
  }

  anchors.ledLines = [
    [P(xl1, lineTop, zLine), P(xl1, lineBot, zLine)],
    [P(xl2, lineTop, zLine), P(xl2, lineBot, zLine)],
  ];
  anchors.ledFrame = [Pv(stripB), Pv(stripA), Pv(sideEnd)];
  anchors.stepEdges = [Pv(foot), Pv(sA0), Pv(sA1), Pv(sB0), Pv(sB1), P(xLR, sB1[1], zL1)];
  anchors.stepSlabs = [
    { min: P(xUL, FL - SLAB_T, zU0), max: P(xUR, FL, zU1), y: FL },
    { min: P(xLL, LOW_SLAB - SLAB_T, zL0), max: P(xLR, LOW_SLAB, zL1), y: LOW_SLAB },
  ];
  anchors.coinTray = P(padX, 0.055, padZ);
  anchors.coinPad = { centre: anchors.coinTray, radius: padR };
  anchors.sidewalk = { from: P(xLot0 + 0.7, STREET_Y, zFront + 0.6), to: P(xL1 - 0.7, STREET_Y, zFront + 0.6) };
  anchors.inverter = P(cx0 + 0.005, FL + 1.45, zLowFront - 1.35);
  anchors.inverterNormal = Dir(1, 0, 0);
  // Vaga da garagem, para os veículos: centro no piso, eixos do lote e medidas livres.
  anchors.carport = {
    centre: P((cx0 + cx1) / 2, FL, zLowFront - H.carport.depth / 2),
    right: Dir(1, 0, 0),
    street: Dir(0, 0, 1),
    width: cx1 - cx0,
    depth: H.carport.depth,
  };
  anchors.door = P((xDoor0 + xCor) / 2, (FL + yC) / 2, zCarBack + 0.05);
  anchors.doorSize = [xCor - 0.03 - xDoor0, yC - FL];
  anchors.windows = [{ centre: P((wx0 + wx1) / 2, (wy0 + wy1) / 2, zGlass), size: [wx1 - wx0, wy1 - wy0], normal: Dir(0, 0, 1) }];
  anchors.carportSpots = carSpots.map(Pv);
  anchors.gardenSpots = gardenSpots.map(Pv);
  anchors.sconces = sconces.map(Pv);
  const palmX = Math.min(Math.max(H.palm.x, xN + 0.7), xUL - 1.2);
  const palmZ = zF + Math.min(H.palm.z, g - 0.6);
  anchors.palm = { ...flat(palmX, palmZ), height: H.palm.height };
  anchors.flowerPatch = { ...flat(palmX, palmZ), r: 0.5 };
  anchors.bushes = [
    { ...flat(xUL - 0.42, zF + 0.6 * s), r: 0.22 },
    { ...flat(xUL - 0.52, zF + 1.35 * s), r: 0.25 },
    { ...flat(xLL - 0.42, zF + 2.45 * s), r: 0.28 },
    { ...flat(xLL - 0.5, zF + 3.4 * s), r: 0.3 },
  ];
  anchors.shrubs = [
    { ...flat(xl1 - 0.16, zs + 0.3), kind: "yellow" },
    { ...flat(xl2 + 0.05, zs + 0.34), kind: "yellow" },
    { ...flat(xl2 + 0.38, zs + 0.28), kind: "red" },
    { ...flat((xLR + xD0) / 2 - 0.1, zU1 + 0.75), kind: "green" },
    { ...flat((xLR + xD0) / 2 + 0.05, zU1 + 1.45), kind: "green" },
    { ...flat((xLR + xD0) / 2 - 0.12, zU1 + 2.05), kind: "green" },
    { ...flat(xL1 - 0.33, zLowFront + 0.7), kind: "green" },
    { ...flat(xL1 - 0.33, zLowFront + 1.5), kind: "green" },
    { ...flat(xL1 - 0.33, zLowFront + 2.3), kind: "green" },
    { ...flat(xL1 - 0.33, zLowFront + 3.1), kind: "green" },
    { ...flat(xN + 0.3, zs + 0.5), kind: "green" },
    { ...flat(xN + 0.32, zs - 0.4), kind: "green" },
  ];
  anchors.lawn = lawnPoly.map((q) => P(q[0], 0, q[1]));
  anchors.bed = bedPoly.map((q) => P(q[0], BED_Y, q[1]));
  anchors.bedCurve = curve.map((q) => P(q[0], 0, q[1]));
  {
    const a = P(xLot0, 0, zLot0);
    const b = P(xL1, 0, zFront);
    anchors.lotMin = new THREE.Vector3(Math.min(a.x, b.x), 0, Math.min(a.z, b.z));
    anchors.lotMax = new THREE.Vector3(Math.max(a.x, b.x), 0, Math.max(a.z, b.z));
  }
  anchors.groundY = 0;
  anchors.lotYaw = yaw;
  anchors.terrain = tm; // margens da base da maquete em volta do lote (terrain.js); a rua cobre a faixa da frente
  anchors.street = { y: STREET_Y, depth: L.street };
  anchors.islandRadius = Math.hypot(W / 2 + tm.right, D / 2 + tm.front);
  anchors.boundsSphere = new THREE.Sphere(P(0.5 * (tm.right - tm.left), Ht / 2, 0.5 * (tm.front - tm.back)), Math.hypot(W / 2 + 2.1, D / 2 + 2.3, Ht / 2));
  anchors.facade = { centre: P((xS0 + xL1) / 2, 2.2, zF), normal: Dir(0, 0, 1), tallTop: Ht, lowTop: Hl };

  // caminho dos pulsos e intensidades, para scene/flow.js
  ctx.leds = {
    uniforms: U,
    gain: G,
    color: U.uLedColor.value,
    path: { linesEnd: pFoot, slabA: [pA0, pA1], slabB: [pB0, pB1], length: pB1 },
    night: 0,
  };

  // módulos fotovoltaicos (mundo): construídos aqui para a casa sair completa
  const panels = buildPanels(ctx);
  root.add(panels.object);
  anchors.panelsBuilt = true;

  // =========================== atualização ===========================
  const skyDayZ = new THREE.Color(0.16, 0.36, 0.78);
  const skyDayH = new THREE.Color(0.62, 0.76, 0.95);
  const skyDuskZ = new THREE.Color(0.1, 0.17, 0.36);
  const skyDuskH = new THREE.Color(0.52, 0.5, 0.56);
  const skyNightZ = new THREE.Color(0.012, 0.018, 0.045);
  const skyNightH = new THREE.Color(0.035, 0.045, 0.08);
  let clay = -1;
  let theme = ctx.theme || "light";
  void rng;

  return {
    object: root,
    panels: true,
    layout: L,
    update(state, t, dt) {
      const el = state && state.sun ? state.sun.el : 45;
      const night = ledNightFactor(el);
      U.uLedNight.value = night;
      ctx.leds.night = night;

      const cTarget = state && state.status === "no_data" ? 1 : 0;
      if (clay < 0 || !(dt > 0) || ctx.motion !== "full") clay = cTarget;
      else clay += (cTarget - clay) * Math.min(1, dt * 3.5);
      U.uHouseClay.value = clay;

      // céu refletido no vidro: usa o céu do engine quando existe; senão, três chaves por elevação do Sol
      const env = ctx.env;
      if (env && env.skyZenith && env.skyHorizon) {
        U.uGlassZenith.value.copy(env.skyZenith);
        U.uGlassHorizon.value.copy(env.skyHorizon);
      } else {
        const day = smooth(-4, 12, el);
        const deep = smooth(-4, -14, el);
        U.uGlassZenith.value.copy(skyDuskZ).lerp(skyDayZ, day).lerp(skyNightZ, deep);
        U.uGlassHorizon.value.copy(skyDuskH).lerp(skyDayH, day).lerp(skyNightH, deep);
      }

      // fachos das arandelas (aditivo): cor do LED × noite
      const k = 0.55 * night * (1 - clay);
      mats.decal.color.setRGB(U.uLedColor.value.r * k, U.uLedColor.value.g * k, U.uLedColor.value.b * k);
      mats.decal.visible = night > 0.004;

      panels.update(state, t, dt);
    },
    setTheme(next) {
      theme = next === "dark" ? "dark" : "light";
      return theme;
    },
    dispose() {
      panels.dispose();
      for (const geo of geos) geo.dispose();
      for (const k of Object.keys(mats)) mats[k].dispose();
      tex.dispose();
      if (ctx.leds && ctx.leds.uniforms === U) ctx.leds = null;
    },
  };
}
