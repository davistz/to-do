// Base da maquete: laje flutuante sob o lote e a faixa de rua. Borda limpa e arredondada (cara de maquete de
// arquitetura), friso de sombra, depois terra em estratos e rocha afunilando por baixo. Fica um pouco ABAIXO do
// chão que a casa desenha (gramado, pisos, bloquete), para nunca brigar em profundidade com ele; onde a casa não
// cobre, aparece areia batida (laterais/fundo) e bloquete (faixa da rua). Escurece e ganha brilho quando chove.
//
// Tudo no referencial do lote (origem no centro do lote, +Z = rua, +X = direita de quem olha da rua); o grupo é
// posicionado em ctx.lot.centre e girado por ctx.lot.yaw.
import * as THREE from "three";
import { GeoBuilder, makeStyledMaterial, disposeObject, shade, mixHex, hashSeed, mulberry32 } from "./materials.js";

const num = (v, d) => (typeof v === "number" && Number.isFinite(v) ? v : d);

/** Contorno de retângulo arredondado: pontos { x, z, nx, nz } no sentido +X -> +Z, com subdivisão nos lados retos. */
function roundedRect(minX, maxX, minZ, maxZ, radius, cornerSegs, step) {
  const pts = [];
  const r = Math.min(radius, (maxX - minX) / 2 - 0.01, (maxZ - minZ) / 2 - 0.01);
  const straight = (x0, z0, x1, z1, nx, nz) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const n = Math.max(1, Math.round(len / step));
    for (let i = 0; i < n; i++) {
      const t = i / n;
      pts.push({ x: x0 + (x1 - x0) * t, z: z0 + (z1 - z0) * t, nx, nz });
    }
  };
  const corner = (cx, cz, a0) => {
    for (let i = 0; i < cornerSegs; i++) {
      const a = a0 + (i / cornerSegs) * (Math.PI / 2);
      pts.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, nx: Math.cos(a), nz: Math.sin(a) });
    }
  };
  straight(maxX, minZ + r, maxX, maxZ - r, 1, 0); // lado direito, indo para a rua
  corner(maxX - r, maxZ - r, 0);
  straight(maxX - r, maxZ, minX + r, maxZ, 0, 1); // frente (rua), indo para a esquerda
  corner(minX + r, maxZ - r, Math.PI / 2);
  straight(minX, maxZ - r, minX, minZ + r, -1, 0); // lado esquerdo, indo para o fundo
  corner(minX + r, minZ + r, Math.PI);
  straight(minX + r, minZ, maxX - r, minZ, 0, -1); // fundo
  corner(maxX - r, minZ + r, Math.PI * 1.5);
  return pts;
}

export function buildTerrain(ctx) {
  const { house, palette, anchors } = ctx;
  const shared = ctx.uniforms;
  const group = new THREE.Group();
  group.name = "terrain";
  const rng = mulberry32(hashSeed(ctx.seed || 1, "terrain"));

  // --- pegada ---------------------------------------------------------------------------------
  const lotW = num(house && house.lot && house.lot.width, 10);
  const lotD = num(house && house.lot && house.lot.depth, 20);
  const margin = (anchors && anchors.terrain) || {};
  const street = num(house && house.lot && house.lot.street, 3.2);
  let minX = -lotW / 2 - num(margin.left, 1.0);
  let maxX = lotW / 2 + num(margin.right, 1.4);
  let minZ = -lotD / 2 - num(margin.back, 0.8);
  let maxZ = lotD / 2 + num(margin.front, street + 0.45);
  let topY = -0.035;
  const hb = ctx.houseBounds; // caixa da casa no referencial do lote (o index calcula), opcional
  if (hb) {
    const rim = 0.45;
    minX = Math.min(minX, hb.minX - rim);
    maxX = Math.max(maxX, hb.maxX + rim);
    minZ = Math.min(minZ, hb.minZ - rim);
    maxZ = Math.max(maxZ, hb.maxZ + rim);
    topY = Math.max(-0.5, Math.min(topY, hb.minY - 0.02));
  }
  const cx = (minX + maxX) / 2;
  const cz = (minZ + maxZ) / 2;
  const span = Math.max(maxX - minX, maxZ - minZ);
  const depth = Math.min(4.2, Math.max(2.4, span * 0.14));
  const CORNER = 1.15;
  const outline = roundedRect(minX, maxX, minZ, maxZ, CORNER, ctx.tier === "low" ? 6 : 10, ctx.tier === "low" ? 2.4 : 1.3);
  const P = outline.length;

  // --- topo -----------------------------------------------------------------------------------
  const bevel = 0.09;
  const pos = [cx, topY, cz];
  for (let i = 0; i < P; i++) pos.push(outline[i].x - outline[i].nx * bevel, topY, outline[i].z - outline[i].nz * bevel);
  const idx = [];
  for (let i = 0; i < P; i++) idx.push(0, 1 + ((i + 1) % P), 1 + i); // normal para cima
  const topGeo = new THREE.BufferGeometry();
  topGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const nrm = new Float32Array(pos.length);
  for (let i = 1; i < nrm.length; i += 3) nrm[i] = 1;
  topGeo.setAttribute("normal", new THREE.BufferAttribute(nrm, 3));
  topGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(pos.length).fill(1), 3));
  topGeo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  topGeo.setAttribute("aux", new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 4), 4));
  topGeo.setIndex(idx);

  const topUniforms = {
    uLotRect: { value: new THREE.Vector4(-lotW / 2, -lotD / 2, lotW / 2, lotD / 2) },
    uBase: { value: new THREE.Color(palette.base || 0xd9cdb6) },
    uBaseDark: { value: new THREE.Color(palette.baseDark || 0xbfb096) },
    uStreet: { value: new THREE.Color(palette.paver || 0x8b8d92) },
    uStreetDark: { value: new THREE.Color(palette.paverDark || 0x6f7177) },
  };
  const topMat = makeStyledMaterial(
    shared,
    { roughness: 0.95 },
    {
      key: "terrain-top-v2",
      clay: false,
      uniforms: topUniforms,
      fragmentPars: /* glsl */ `
uniform vec4 uLotRect;
uniform vec3 uBase;
uniform vec3 uBaseDark;
uniform vec3 uStreet;
uniform vec3 uStreetDark;
float hStreet;
float hPuddle;
`,
      color: /* glsl */ `
vec2 p = vHPos.xz;
float n1 = heroFbm(p * 0.33);
float n2 = heroNoise(p * 2.4);
float n3 = heroNoise(p * 9.0);
// areia batida nas laterais e no fundo
vec3 sand = mix(uBaseDark, uBase, clamp(0.2 + 0.85 * n1 + 0.15 * n2, 0.0, 1.0)) * (0.94 + 0.1 * n3);
// faixa da rua: bloquete intertravado (some com a distância para não cintilar)
hStreet = smoothstep(-0.06, 0.06, p.y - uLotRect.w);
vec2 q = p / vec2(0.22, 0.11);
q.x += 0.5 * floor(q.y);
vec2 qf = fract(q);
float id = heroHash(floor(q));
float fw = max(fwidth(q.x), fwidth(q.y));
float fade = 1.0 - smoothstep(0.3, 1.1, fw);
float joint = smoothstep(0.0, 0.1 + fw, min(min(qf.x, 1.0 - qf.x), min(qf.y, 1.0 - qf.y)));
vec3 pav = mix(uStreetDark, uStreet, 0.3 + 0.7 * mix(0.5, id, fade));
pav *= mix(1.0, 0.74 + 0.26 * joint, fade) * (0.93 + 0.12 * n1 + 0.05 * n2);
vec3 col = mix(sand, pav, hStreet);
// molhado: escurece; poças seguem o ruído largo
hPuddle = uWet * smoothstep(0.42, 0.62, heroFbm(p * 0.7 + 4.1));
col *= 1.0 - (0.3 + 0.12 * hStreet) * uWet;
col = mix(col, uClayColor * (0.74 + 0.3 * dot(col, vec3(0.3333))), uClay * 0.8);
diffuseColor.rgb = col;
`,
      rough: "roughnessFactor = mix(0.95, mix(0.55, 0.12, hPuddle), uWet * 0.85);",
    }
  );
  const top = new THREE.Mesh(topGeo, topMat);
  top.name = "terrain-top";
  top.receiveShadow = true;
  group.add(top);

  // --- borda e miolo ---------------------------------------------------------------------------
  // Perfil de cima para baixo. `inset` (m, para dentro) vale para os anéis da laje; os de rocha escalam para o centro.
  const slabRings = [
    { inset: bevel, y: topY },
    { inset: 0.02, y: topY - 0.03 },
    { inset: 0, y: topY - 0.1 },
    { inset: 0, y: topY - 0.4 },
    { inset: 0.13, y: topY - 0.43 },
    { inset: 0.13, y: topY - 0.6 },
    { inset: 0.02, y: topY - 0.66 },
  ];
  const ROCK = 7;
  const yEarth = topY - 0.66;
  const ph1 = rng() * 6.28;
  const ph2 = rng() * 6.28;
  const ph3 = rng() * 6.28;
  const rings = [];
  for (const sr of slabRings) {
    const row = [];
    for (let i = 0; i < P; i++) {
      const o = outline[i];
      row.push(new THREE.Vector3(o.x - o.nx * sr.inset, sr.y, o.z - o.nz * sr.inset));
    }
    rings.push(row);
  }
  for (let j = 1; j <= ROCK; j++) {
    const t = j / ROCK;
    const y = yEarth - depth * Math.pow(t, 1.15);
    const s = Math.pow(Math.max(0, 1 - Math.pow(t, 1.7)), 0.6);
    const row = [];
    for (let i = 0; i < P; i++) {
      const o = outline[i];
      const a = (i / P) * Math.PI * 2;
      const lobes = 0.07 * Math.sin(a * 3 + ph1) + 0.05 * Math.sin(a * 7 + ph2) + 0.035 * Math.sin(a * 13 + ph3);
      let k = s * (1 + lobes * Math.min(1, t * 2.4)) + (rng() - 0.5) * 0.05 * Math.min(1, t * 3);
      if (j === ROCK) k = Math.max(0.03, 0.07 + (rng() - 0.5) * 0.04);
      const yy = y + (rng() - 0.5) * 0.5 * Math.min(1, t * 2.5);
      row.push(new THREE.Vector3(cx + (o.x - cx) * k, yy, cz + (o.z - cz) * k));
    }
    rings.push(row);
  }

  const edge = palette.slabEdge || 0xe9e4da;
  const soil = palette.soil;
  const soilDark = palette.soilDark;
  const ringColor = (j, i) => {
    const jit = 0.92 + (((i * 7919 + j * 104729) % 17) / 17) * 0.16;
    if (j <= 2) return edge;
    if (j === 3) return shade(edge, 0.97);
    if (j === 4 || j === 5) return shade(soilDark, 0.5);
    if (j === 6) return shade(mixHex(soil, palette.baseDark || soil, 0.35), jit);
    const t = (j - 6) / ROCK;
    if (t < 0.3) return shade(mixHex(soil, soilDark, 0.5), jit);
    return shade(mixHex(mixHex(soilDark, palette.rock, 0.6), palette.rockDark, Math.min(1, (t - 0.3) / 0.6)), jit);
  };

  const gb = new GeoBuilder();
  const R = rings.length;
  for (let j = 0; j < R - 1; j++) {
    for (let i = 0; i < P; i++) {
      const i2 = (i + 1) % P;
      const a = rings[j][i];
      const b = rings[j][i2];
      const c = rings[j + 1][i2];
      const d = rings[j + 1][i];
      const ca = ringColor(j, i);
      const cb = ringColor(j, i2);
      const cc = ringColor(j + 1, i2);
      const cd = ringColor(j + 1, i);
      // aux.x = 1 marca a parte "arquitetônica" (laje), 0 a parte natural
      const aux = [j < 6 ? 1 : 0, 0, 0, 0];
      // (a, b, c) é anti-horário visto de fora: o contorno anda de +X para +Z e os anéis descem
      if (j < 6 || (i + j) % 2 === 0) {
        gb.tri(a, b, c, ca, { colors: [ca, cb, cc], aux });
        gb.tri(a, c, d, ca, { colors: [ca, cc, cd], aux });
      } else {
        gb.tri(a, b, d, ca, { colors: [ca, cb, cd], aux });
        gb.tri(b, c, d, cb, { colors: [cb, cc, cd], aux });
      }
    }
  }
  const tip = new THREE.Vector3(cx, yEarth - depth - 0.45, cz);
  for (let i = 0; i < P; i++) gb.tri(rings[R - 1][i], rings[R - 1][(i + 1) % P], tip, palette.rockDark);

  // pedras soltas flutuando perto do miolo
  const ico = new THREE.IcosahedronGeometry(1, 0);
  const m4 = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const eul = new THREE.Euler();
  const nRocks = ctx.tier === "low" ? 3 : 7;
  for (let i = 0; i < nRocks; i++) {
    const o = outline[Math.floor(rng() * P)];
    const t = 0.35 + rng() * 0.55;
    // juntinhas do miolo: uma pedra grande longe da ilha parecia objeto perdido
    const k = Math.pow(Math.max(0, 1 - Math.pow(t, 1.7)), 0.6) * (0.9 + rng() * 0.1);
    const size = 0.14 + rng() * 0.3;
    eul.set(rng() * 3, rng() * 3, rng() * 3);
    quat.setFromEuler(eul);
    m4.compose(
      new THREE.Vector3(cx + (o.x - cx) * k, yEarth - depth * Math.pow(t, 1.15) - 0.2, cz + (o.z - cz) * k),
      quat,
      new THREE.Vector3(size * (0.8 + rng() * 0.6), size * (0.7 + rng() * 0.5), size * (0.8 + rng() * 0.6))
    );
    gb.addGeometry(ico, shade(mixHex(palette.rock, palette.rockDark, rng() * 0.7), 0.95 + rng() * 0.15), m4);
  }
  ico.dispose();

  const sideMat = makeStyledMaterial(
    shared,
    { roughness: 0.94, flatShading: true },
    {
      key: "terrain-side-v2",
      clay: false,
      color: /* glsl */ `
// estratos na parte natural: faixas horizontais levemente onduladas
float nat = 1.0 - vAux.x;
float sy = vHPos.y * 1.9 + heroNoise(vHPos.xz * 0.4) * 1.5;
float band = heroNoise(vec2(sy * 2.1, 3.7));
float fineS = heroNoise(vec2(sy * 9.0, vHPos.x * 0.7 + vHPos.z * 0.5));
diffuseColor.rgb *= 1.0 + nat * ((band - 0.5) * 0.36 + (fineS - 0.5) * 0.14);
// laje: grão fino de concreto
diffuseColor.rgb *= 1.0 + vAux.x * (heroNoise(vHPos.xz * 14.0 + vHPos.y * 9.0) - 0.5) * 0.05;
diffuseColor.rgb *= 1.0 - 0.18 * uWet;
diffuseColor.rgb = mix(diffuseColor.rgb, uClayColor * (0.5 + 0.5 * dot(diffuseColor.rgb, vec3(0.3333))), uClay * 0.6);
`,
    }
  );
  const side = new THREE.Mesh(gb.build(), sideMat);
  side.name = "terrain-side";
  side.castShadow = false;
  side.receiveShadow = true;
  group.add(side);

  if (ctx.lot) {
    group.position.copy(ctx.lot.centre);
    group.rotation.set(0, ctx.lot.yaw, 0);
  }

  return {
    object: group,
    /** Pegada no referencial do lote (o index usa para enquadrar a câmera e ajustar a sombra). */
    footprint: { minX, maxX, minZ, maxZ, topY, bottomY: tip.y, cornerInset: CORNER * (1 - Math.SQRT1_2) },
    update() {},
    dispose() {
      disposeObject(group);
    },
  };
}
