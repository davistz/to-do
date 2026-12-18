// Veículos da garagem em escala de maquete: um sedã compacto branco e uma moto vermelha, sem marcas nem emblemas.
// Ficam parados em anchors.carport (centro da vaga no piso, eixos do lote). Materiais padrão do three: recebem
// o Sol e as sombras da cena; à noite ganham um leve brilho próprio que acompanha os LEDs da garagem
// (uLedNight), já que a luz dos spots é pintada nos shaders da casa e não chega aqui.
import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Shape,
  Vector3,
} from "three";

const CAR = { length: 4.26, width: 1.72, wheelR: 0.31, frontAxle: 1.3, rearAxle: -1.23 };
const COLORS = {
  carBody: 0xe9ebee,
  glass: 0x1b2128,
  tyre: 0x17181a,
  rim: 0xb9bdc4,
  plate: 0xdfe2e6,
  trim: 0x24262a,
  lamp: 0xfff4d6,
  tail: 0xb3161b,
  motoRed: 0xc4161c,
  seat: 0x151515,
  engine: 0x5a5d63,
  chrome: 0xc9ccd2,
};

const isVec = (v) => !!v && v.isVector3 === true;

/** Interpolação cúbica monótona (Fritsch–Carlson) por pontos [s, valor]: curva suave, sem ondas entre os pontos. */
function curve(keys) {
  const n = keys.length;
  const xs = keys.map((k) => k[0]);
  const ys = keys.map((k) => k[1]);
  const d = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  const m = [d[0]];
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) m[i] = m[i + 1] = 0;
    else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        m[i] = (3 * a * d[i]) / h;
        m[i + 1] = (3 * b * d[i]) / h;
      }
    }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

const lerp = (a, b, t) => a + (b - a) * t;
const HALF = 12; // pontos da meia seção, do centro do assoalho (0) ao centro do teto (11)

/**
 * Sedã de três volumes: a carroceria é uma casca contínua (seções transversais ao longo do comprimento) e
 * vidros, faróis, lanternas e frisos são retalhos da mesma superfície, um fio acima dela. +Z = frente.
 */
function buildSedan(add, mat, wheel) {
  const car = new Group();
  const L = CAR.length / 2;
  const bottom = curve([[-L, 0.36], [-1.95, 0.27], [-1.6, 0.2], [1.7, 0.2], [2.0, 0.23], [L, 0.27]]);
  const belt = curve([[-L, 0.94], [-2.04, 1.0], [-1.45, 1.02], [-0.6, 0.985], [0.6, 0.94], [0.9, 0.925], [1.5, 0.87], [1.95, 0.79], [L, 0.71]]);
  const cabin = curve([[-1.45, 0], [-0.86, 0.39], [-0.3, 0.465], [0.12, 0.47], [0.9, 0]]);
  const widthAt = curve([[-L, 0.7], [-1.95, 0.81], [-1.3, 0.86], [1.2, 0.86], [1.8, 0.8], [2.04, 0.74], [L, 0.66]]);
  const roofAt = (s) => belt(s) + (s > -1.45 && s < 0.9 ? Math.max(0, cabin(s)) : 0);

  /** Meia seção em s: 12 pontos [x, y]. */
  const half = (s) => {
    const yB = bottom(s);
    const yS = belt(s);
    const yR = roofAt(s);
    const w = widthAt(s);
    const c = Math.min(1, (yR - yS) / 0.4);
    const wt = lerp(w * 0.86, 0.6, c);
    const pts = [
      [0, yB],
      [w * 0.8, yB],
      [w * 0.97, yB + 0.07],
      [w, yB + 0.2],
      [w, lerp(yB, yS, 0.62)],
      [w * 0.985, yS - 0.07],
      [w * 0.95, yS],
    ];
    for (let i = 1; i <= 3; i++) pts.push([lerp(w * 0.93, wt, i / 3), lerp(yS, yR, i / 3)]);
    pts.push([wt * 0.6, yR + 0.016], [0, yR + 0.022]);
    return pts;
  };
  /** Ponto da superfície: s no comprimento, u na meia seção (0..11), side ±1. */
  const surf = (s, u, side, out) => {
    const pts = half(s);
    const i = Math.min(HALF - 2, Math.max(0, Math.floor(u)));
    const t = u - i;
    return out.set(side * lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t), s);
  };

  // --- casca ---------------------------------------------------------------
  const NS = 80;
  const ring = HALF * 2 - 2;
  const pos = [];
  const idx = [];
  for (let j = 0; j <= NS; j++) {
    const s = lerp(-L, L, j / NS);
    const pts = half(s);
    for (let k = 0; k < HALF; k++) pos.push(pts[k][0], pts[k][1], s);
    for (let k = HALF - 2; k >= 1; k--) pos.push(-pts[k][0], pts[k][1], s);
  }
  for (let j = 0; j < NS; j++)
    for (let k = 0; k < ring; k++) {
      const a = j * ring + k;
      const b = j * ring + ((k + 1) % ring);
      idx.push(a, b, a + ring, b, b + ring, a + ring);
    }
  // tampas planas (vértices próprios, para a face não arredondar junto com a lateral)
  for (const [j, flip] of [[0, false], [NS, true]]) {
    const base = pos.length / 3;
    const s = j === 0 ? -L : L;
    let cy = 0;
    for (let k = 0; k < ring; k++) {
      pos.push(pos[(j * ring + k) * 3], pos[(j * ring + k) * 3 + 1], s);
      cy += pos[(j * ring + k) * 3 + 1] / ring;
    }
    pos.push(0, cy, s);
    for (let k = 0; k < ring; k++) {
      const a = base + k;
      const b = base + ((k + 1) % ring);
      if (flip) idx.push(a, b, base + ring);
      else idx.push(a, base + ring, b);
    }
  }
  const shell = new BufferGeometry();
  shell.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  shell.setIndex(idx);
  shell.computeVertexNormals();
  const paint = mat("carBody", { roughness: 0.28, metalness: 0.15 });
  add(car, shell, paint);

  // --- retalhos sobre a casca ---------------------------------------------
  const P = new Vector3();
  const A = new Vector3();
  const B = new Vector3();
  const N = new Vector3();
  const patch = (material, s0, s1, u0, u1, side, lift = 0.007, ns = 10, nu = 4) => {
    const p = [];
    const n = [];
    const ix = [];
    for (let j = 0; j <= ns; j++)
      for (let k = 0; k <= nu; k++) {
        const s = lerp(s0, s1, j / ns);
        const u = lerp(u0, u1, k / nu);
        surf(s, u, side, P);
        surf(s + 0.01, u, side, A).sub(P);
        surf(s, Math.min(HALF - 1, u + 0.05), side, B).sub(surf(s, Math.max(0, u - 0.05), side, N));
        N.crossVectors(B, A).multiplyScalar(side).normalize();
        if (N.x * P.x + N.y * (P.y - 0.7) < 0) N.negate();
        p.push(P.x + N.x * lift, P.y + N.y * lift, P.z + N.z * lift);
        n.push(N.x, N.y, N.z);
      }
    for (let j = 0; j < ns; j++)
      for (let k = 0; k < nu; k++) {
        const a = j * (nu + 1) + k;
        ix.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2);
      }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3));
    g.setAttribute("normal", new BufferAttribute(new Float32Array(n), 3));
    g.setIndex(ix);
    const mesh = add(car, g, material);
    mesh.castShadow = false;
    return mesh;
  };
  const glass = mat("glass", { roughness: 0.08, metalness: 0.6, side: DoubleSide });
  const dark = mat("trim", { roughness: 0.6, side: DoubleSide });
  const lamp = mat("lamp", { roughness: 0.15, metalness: 0.3, side: DoubleSide });
  const tail = mat("tail", { roughness: 0.25, side: DoubleSide });
  for (const side of [-1, 1]) {
    // vidros laterais (três, com as colunas entre eles), para-brisa e vigia
    patch(glass, -1.2, -0.72, 6.35, 8.78, side);
    patch(glass, -0.66, -0.04, 6.3, 8.8, side);
    patch(glass, 0.03, 0.72, 6.3, 8.8, side);
    patch(glass, 0.17, 0.86, 9.12, 11, side, 0.007, 10, 5);
    patch(glass, -1.41, -0.92, 9.12, 11, side, 0.007, 8, 5);
    // faróis puxados para trás, lanternas envolventes
    patch(lamp, 1.52, 2.1, 4.75, 6.7, side, 0.008, 8, 4);
    patch(dark, 1.5, 1.6, 5.4, 6.7, side, 0.009, 2, 3);
    patch(tail, -2.12, -1.62, 5.0, 6.25, side, 0.008, 8, 3);
    // recortes das portas e soleira
    for (const s of [-1.02, -0.34, 0.68]) patch(dark, s - 0.006, s + 0.006, 2.2, 6.25, side, 0.004, 1, 8);
    patch(dark, -0.9, 0.95, 1.05, 2.1, side, 0.006, 8, 2);
    // caixas de roda: disco escuro rente à lateral, com o pneu saindo um pouco
    for (const s of [CAR.frontAxle, CAR.rearAxle]) {
      const arch = new CylinderGeometry(0.365, 0.365, 0.03, 28);
      arch.rotateZ(Math.PI / 2);
      add(car, arch, mat("trim"), side * 0.851, CAR.wheelR + 0.02, s).castShadow = false;
      wheel(car, CAR.wheelR, 0.2, side * 0.775, s);
    }
    // retrovisores
    add(car, new BoxGeometry(0.16, 0.1, 0.07), paint, side * 0.93, 1.0, 0.66);
    add(car, new BoxGeometry(0.08, 0.03, 0.05), mat("trim"), side * 0.86, 0.97, 0.66);
    // maçanetas
    for (const s of [-0.48, 0.2]) add(car, new BoxGeometry(0.02, 0.025, 0.13), paint, side * 0.862, 0.86, s).castShadow = false;
    // lanterna continua na traseira; farol de neblina
    add(car, new BoxGeometry(0.2, 0.1, 0.02), tail, side * 0.5, 0.88, -L - 0.004);
    add(car, new BoxGeometry(0.14, 0.05, 0.02), dark, side * 0.5, 0.4, L + 0.003);
  }
  // grade hexagonal, entrada de ar e placas
  const hex = new Shape();
  [[-0.36, 0.63], [0.36, 0.63], [0.44, 0.52], [0.3, 0.41], [-0.3, 0.41], [-0.44, 0.52]].forEach(([x, y], i) => (i ? hex.lineTo(x, y) : hex.moveTo(x, y)));
  const grille = new ExtrudeGeometry(hex, { depth: 0.012, bevelEnabled: false });
  add(car, grille, mat("trim"), 0, 0, L - 0.004).castShadow = false;
  for (let i = 0; i < 4; i++) add(car, new BoxGeometry(0.62 + (i === 1 || i === 2 ? 0.14 : 0), 0.012, 0.01), mat("chrome", { roughness: 0.25, metalness: 0.8 }), 0, 0.45 + i * 0.048, L + 0.011).castShadow = false;
  add(car, new BoxGeometry(0.7, 0.06, 0.02), mat("trim"), 0, 0.345, L + 0.002);
  add(car, new BoxGeometry(0.36, 0.11, 0.012), mat("plate", { roughness: 0.5 }), 0, 0.52, L + 0.016).castShadow = false;
  add(car, new BoxGeometry(0.4, 0.12, 0.014), mat("plate", { roughness: 0.5 }), 0, 0.74, -L - 0.004).castShadow = false;
  add(car, new BoxGeometry(1.0, 0.1, 0.02), mat("trim"), 0, 0.5, -L - 0.002);
  // antena
  const antenna = new CylinderGeometry(0.006, 0.01, 0.2, 6);
  antenna.rotateX(-0.6);
  add(car, antenna, mat("trim"), 0, 1.52, -0.82).castShadow = false;
  return car;
}

export function buildVehicles(ctx) {
  const object = new Group();
  object.name = "vehicles";
  const spot = ctx.anchors && ctx.anchors.carport;
  const noop = { object, update() {}, setTheme() {}, dispose() {} };
  if (!spot || !isVec(spot.centre) || !isVec(spot.right) || !isVec(spot.street)) return noop;
  // Garagem estreita demais para os dois: melhor nada do que veículo atravessando parede.
  if (spot.width < 3.2 || spot.depth < 4.2) return noop;

  const geos = [];
  const mats = {};
  const mat = (name, opts = {}) => {
    if (!mats[name]) {
      mats[name] = new MeshStandardMaterial({ color: COLORS[name], roughness: 0.55, metalness: 0.1, ...opts });
      mats[name].emissive.setHex(COLORS[name]);
      mats[name].emissiveIntensity = 0;
    }
    return mats[name];
  };
  const add = (parent, geo, material, x = 0, y = 0, z = 0) => {
    geos.push(geo);
    const mesh = new Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const wheel = (parent, r, w, x, z) => {
    const tyre = new CylinderGeometry(r, r, w, 28);
    tyre.rotateZ(Math.PI / 2);
    add(parent, tyre, mat("tyre", { roughness: 0.9 }), x, r, z);
    const rimMat = mat("rim", { roughness: 0.3, metalness: 0.7 });
    const well = new CylinderGeometry(r * 0.68, r * 0.68, w * 1.02, 24);
    well.rotateZ(Math.PI / 2);
    add(parent, well, mat("trim"), x, r, z).castShadow = false;
    // cinco raios duplos e a calota central
    for (let i = 0; i < 5; i++) {
      const spoke = new BoxGeometry(w * 1.06, r * 1.34, r * 0.2);
      spoke.rotateX((i * Math.PI) / 5);
      add(parent, spoke, rimMat, x, r, z).castShadow = false;
    }
    const lip = new CylinderGeometry(r * 0.7, r * 0.7, w * 1.03, 24, 1, true);
    lip.rotateZ(Math.PI / 2);
    add(parent, lip, rimMat, x, r, z).castShadow = false;
    const hub = new CylinderGeometry(r * 0.2, r * 0.2, w * 1.1, 12);
    hub.rotateZ(Math.PI / 2);
    add(parent, hub, rimMat, x, r, z).castShadow = false;
  };

  // --- sedã compacto branco -------------------------------------------------
  const car = buildSedan(add, mat, wheel);
  const W = CAR.width;

  // --- moto vermelha -------------------------------------------------------
  const moto = new Group();
  const red = mat("motoRed", { roughness: 0.3, metalness: 0.2 });
  const dark = mat("trim");
  const R = 0.3;
  wheel(moto, R, 0.1, 0, 0.66);
  wheel(moto, R, 0.11, 0, -0.64);
  add(moto, new BoxGeometry(0.3, 0.24, 0.5), red, 0, 0.86, 0.14); // tanque
  add(moto, new BoxGeometry(0.26, 0.1, 0.62), mat("seat", { roughness: 0.85 }), 0, 0.84, -0.38);
  add(moto, new BoxGeometry(0.2, 0.12, 0.3), red, 0, 0.83, -0.78); // rabeta
  add(moto, new BoxGeometry(0.06, 0.07, 0.08), mat("tail"), 0, 0.82, -0.95);
  add(moto, new BoxGeometry(0.26, 0.3, 0.36), mat("engine", { roughness: 0.5, metalness: 0.5 }), 0, 0.47, 0.06);
  add(moto, new BoxGeometry(0.22, 0.14, 0.5), dark, 0, 0.68, -0.2); // quadro e laterais
  add(moto, new BoxGeometry(0.14, 0.04, 0.42), red, 0, R * 2 + 0.05, 0.66); // paralama dianteiro
  add(moto, new BoxGeometry(0.13, 0.04, 0.4), dark, 0, R * 2 + 0.06, -0.66);
  add(moto, new BoxGeometry(0.24, 0.24, 0.16), red, 0, 0.98, 0.5); // carenagem do farol
  add(moto, new BoxGeometry(0.16, 0.14, 0.04), mat("lamp"), 0, 0.99, 0.59);
  for (const side of [-1, 1]) {
    const fork = new CylinderGeometry(0.022, 0.022, 0.82, 8);
    fork.rotateX(0.42);
    add(moto, fork, mat("chrome", { roughness: 0.25, metalness: 0.8 }), side * 0.085, 0.67, 0.5);
  }
  const bar = new CylinderGeometry(0.018, 0.018, 0.68, 8);
  bar.rotateZ(Math.PI / 2);
  add(moto, bar, dark, 0, 1.08, 0.36);
  const pipe = new CylinderGeometry(0.045, 0.055, 0.7, 10);
  pipe.rotateX(Math.PI / 2 - 0.12);
  add(moto, pipe, mat("chrome"), 0.17, 0.42, -0.5);
  moto.rotation.z = -0.13; // apoiada no descanso lateral

  // --- posição na vaga -------------------------------------------------------
  const half = spot.width / 2;
  car.position.set(half - 0.32 - W / 2, 0, -0.1);
  moto.position.set(-half + 0.8, 0, spot.depth / 2 - 1.25);
  moto.rotation.y = 0.1;
  object.add(car, moto);

  const up = new Vector3(0, 1, 0);
  object.matrixAutoUpdate = false;
  object.matrix.copy(new Matrix4().makeBasis(spot.right, up, spot.street).setPosition(spot.centre));
  object.updateMatrixWorld(true);

  const list = Object.values(mats);
  const uNight = ctx.uniforms && ctx.uniforms.uLedNight;
  let last = -1;
  return {
    object,
    update() {
      const night = uNight ? uNight.value : 0;
      if (Math.abs(night - last) < 0.01) return;
      last = night;
      for (let i = 0; i < list.length; i++) list[i].emissiveIntensity = 0.16 * night;
      mats.lamp.emissiveIntensity = 0.16 * night;
    },
    setTheme() {},
    dispose() {
      geos.forEach((g) => g.dispose());
      list.forEach((m) => m.dispose());
    },
  };
}
