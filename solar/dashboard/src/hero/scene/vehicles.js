// Veículos da garagem em escala de maquete: um hatch compacto e uma moto vermelha, sem marcas nem emblemas.
// Ficam parados em anchors.carport (centro da vaga no piso, eixos do lote). Materiais padrão do three: recebem
// o Sol e as sombras da cena; à noite ganham um leve brilho próprio que acompanha os LEDs da garagem
// (uLedNight), já que a luz dos spots é pintada nos shaders da casa e não chega aqui.
import {
  BoxGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Shape,
  Vector3,
} from "three";

const CAR = { length: 3.94, width: 1.68, wheelR: 0.3 };
const COLORS = {
  carBody: 0xe9ebee,
  glass: 0x1b2128,
  tyre: 0x17181a,
  rim: 0xb9bdc4,
  trim: 0x24262a,
  lamp: 0xfff4d6,
  tail: 0xb3161b,
  motoRed: 0xc4161c,
  seat: 0x151515,
  engine: 0x5a5d63,
  chrome: 0xc9ccd2,
};

const isVec = (v) => !!v && v.isVector3 === true;

/** Perfil lateral (comprimento s, altura y) extrudado na largura; devolve geometria com +Z = frente. */
function profile(points, width) {
  const shape = new Shape();
  points.forEach(([s, y], i) => (i ? shape.lineTo(s, y) : shape.moveTo(s, y)));
  shape.closePath();
  const geo = new ExtrudeGeometry(shape, { depth: width, bevelEnabled: false });
  geo.rotateY(-Math.PI / 2);
  geo.translate(width / 2, 0, 0);
  return geo;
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
    const tyre = new CylinderGeometry(r, r, w, 20);
    tyre.rotateZ(Math.PI / 2);
    add(parent, tyre, mat("tyre", { roughness: 0.9 }), x, r, z);
    const rim = new CylinderGeometry(r * 0.58, r * 0.58, w * 1.06, 14);
    rim.rotateZ(Math.PI / 2);
    add(parent, rim, mat("rim", { roughness: 0.35, metalness: 0.6 }), x, r, z);
  };

  // --- hatch compacto ------------------------------------------------------
  const car = new Group();
  const L = CAR.length / 2;
  const W = CAR.width;
  const body = mat("carBody", { roughness: 0.32, metalness: 0.25 });
  add(car, profile([[-L, 0.24], [L - 0.06, 0.24], [L, 0.42], [L - 0.04, 0.66], [L - 0.3, 0.8], [0.92, 0.93], [-L + 0.12, 0.97], [-L, 0.8]], W), body);
  add(car, profile([[0.9, 0.92], [0.3, 1.41], [-1.12, 1.44], [-L + 0.14, 0.96]], W - 0.16), mat("glass", { roughness: 0.12, metalness: 0.5 }));
  add(car, profile([[0.36, 1.4], [0.28, 1.46], [-1.1, 1.49], [-1.2, 1.43]], W - 0.14), body);
  // colunas na cor do carro, por cima do vidro
  for (const s of [-0.38, -1.02]) add(car, new BoxGeometry(W - 0.13, 0.5, 0.09), body, 0, 1.18, s);
  add(car, new BoxGeometry(W + 0.02, 0.16, 0.5), mat("trim", { roughness: 0.7 }), 0, 0.33, L - 0.22);
  add(car, new BoxGeometry(W + 0.02, 0.14, 0.3), mat("trim"), 0, 0.33, -L + 0.14);
  for (const side of [-1, 1]) {
    add(car, new BoxGeometry(0.4, 0.13, 0.1), mat("lamp", { roughness: 0.2 }), side * (W / 2 - 0.26), 0.7, L - 0.1);
    add(car, new BoxGeometry(0.3, 0.2, 0.08), mat("tail", { roughness: 0.3 }), side * (W / 2 - 0.2), 0.86, -L + 0.03);
    add(car, new BoxGeometry(0.08, 0.07, 0.16), body, side * (W / 2 + 0.05), 0.98, 0.72);
    for (const s of [1.24, -1.22]) wheel(car, CAR.wheelR, 0.2, side * (W / 2 - 0.09), s);
  }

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
