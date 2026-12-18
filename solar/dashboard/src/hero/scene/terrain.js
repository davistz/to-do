// Chão do quarteirão: a casa no meio, um terreno vazio de grama de cada lado e a rua de bloquete na frente.
// Fica um pouco ABAIXO do chão que a casa desenha (gramado, pisos, bloquete), para nunca brigar em profundidade
// com ele. Escurece e ganha brilho quando chove; a borda se desfaz no céu.
//
// Tudo no referencial do lote (origem no centro do lote, +Z = rua, +X = direita de quem olha da rua); o grupo é
// posicionado em ctx.lot.centre e girado por ctx.lot.yaw.
import * as THREE from "three";
import { makeStyledMaterial, disposeObject } from "./materials.js";

const num = (v, d) => (typeof v === "number" && Number.isFinite(v) ? v : d);

export function buildTerrain(ctx) {
  const { house, palette, anchors } = ctx;
  const shared = ctx.uniforms;
  const group = new THREE.Group();
  group.name = "terrain";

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
  // --- chão ------------------------------------------------------------------------------------
  // Um plano só, pintado no shader: areia sob a casa, gramado nos dois terrenos vizinhos e no entorno, rua de
  // bloquete com meio-fio passando na frente dos três lotes. A borda se desfaz em transparência, para o céu
  // (que mostra a hora e o tempo) continuar aparecendo atrás do quarteirão.
  const STREET_W = 7.2;
  const NEIGHBOUR = lotW * 0.62; // largura visível de cada terreno vizinho
  const SIDE = lotW / 2 + NEIGHBOUR; // meio vão em X: o lote e um terreno de cada lado
  const zFront = lotD / 2;
  const halfX = SIDE + 1.0;
  const zMinG = -lotD / 2 - 2.0;
  const zMaxG = zFront + STREET_W + 2.5;
  const FADE = 4.5;
  const size = 90;
  const pos = [-size, topY, -size, size, topY, -size, size, topY, size, -size, topY, size];
  const topGeo = new THREE.BufferGeometry();
  topGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const nrm = new Float32Array(12);
  for (let i = 1; i < 12; i += 3) nrm[i] = 1;
  topGeo.setAttribute("normal", new THREE.BufferAttribute(nrm, 3));
  topGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(12).fill(1), 3));
  topGeo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(8), 2));
  topGeo.setAttribute("aux", new THREE.BufferAttribute(new Float32Array(16), 4));
  topGeo.setIndex([0, 2, 1, 0, 3, 2]);

  const topUniforms = {
    uLotRect: { value: new THREE.Vector4(-lotW / 2, -lotD / 2, lotW / 2, lotD / 2) },
    uBlock: { value: new THREE.Vector4(0, (zMinG + zMaxG) / 2, halfX, (zMaxG - zMinG) / 2) },
    uStreetW: { value: STREET_W },
    uSideX: { value: SIDE },
    uFade: { value: FADE },
    uBase: { value: new THREE.Color(palette.base || 0xd9cdb6) },
    uBaseDark: { value: new THREE.Color(palette.baseDark || 0xbfb096) },
    uStreet: { value: new THREE.Color(palette.paver || 0x8b8d92) },
    uStreetDark: { value: new THREE.Color(palette.paverDark || 0x6f7177) },
    uGrass: { value: new THREE.Color((house && house.colors && house.colors.lawn) || 0x4f8a3a) },
    uCurb: { value: new THREE.Color(palette.slabEdge || 0xe2ddd2) },
  };
  const topMat = makeStyledMaterial(
    shared,
    { roughness: 0.95 },
    {
      key: "terrain-ground-v3",
      clay: false,
      uniforms: topUniforms,
      fragmentPars: /* glsl */ `
uniform vec4 uLotRect;
uniform vec4 uBlock;
uniform float uStreetW;
uniform float uSideX;
uniform float uFade;
uniform vec3 uBase;
uniform vec3 uBaseDark;
uniform vec3 uStreet;
uniform vec3 uStreetDark;
uniform vec3 uGrass;
uniform vec3 uCurb;
float hStreet;
float hPuddle;
`,
      color: /* glsl */ `
vec2 p = vHPos.xz;
float n1 = heroFbm(p * 0.33);
float n2 = heroNoise(p * 2.4);
float n3 = heroNoise(p * 9.0);
float lotW = uLotRect.z - uLotRect.x;
float zF = uLotRect.w;
// areia batida sob a casa
vec3 sand = mix(uBaseDark, uBase, clamp(0.2 + 0.85 * n1 + 0.15 * n2, 0.0, 1.0)) * (0.94 + 0.1 * n3);
// gramado dos terrenos vazios: manchas largas, falhas de terra e fiapos
float patchy = heroFbm(p * 0.16 + 7.3);
vec3 g0 = mix(uGrass, vec3(dot(uGrass, vec3(0.3333))), 0.3) * vec3(0.86, 0.8, 0.7);
vec3 grass = g0 * (0.5 + 0.3 * n1 + 0.12 * n2 + 0.1 * n3);
grass = mix(grass, grass * vec3(1.12, 1.08, 0.72), smoothstep(0.5, 0.8, patchy) * 0.55);
grass = mix(grass, uBaseDark * 0.86, smoothstep(0.66, 0.84, heroFbm(p * 0.55 + 2.0)) * 0.5);
float inLot = step(uLotRect.x, p.x) * step(p.x, uLotRect.z) * step(uLotRect.y, p.y) * step(p.y, zF);
vec3 col = mix(grass, sand, inLot);
// divisas dos terrenos: uma fiada baixa de blocos no chão, só até o fundo dos lotes
float ax = abs(p.x);
float div = max(1.0 - smoothstep(0.05, 0.09, abs(ax - uSideX)), 0.0);
div = max(div, (1.0 - smoothstep(0.05, 0.09, abs(p.y - uLotRect.y))) * step(ax, uSideX));
div *= step(uLotRect.y - 0.09, p.y) * step(p.y, zF) * (1.0 - inLot);
col = mix(col, uCurb * (0.66 + 0.12 * n2), div * 0.7);
// rua de bloquete intertravado (some com a distância para não cintilar)
hStreet = smoothstep(-0.03, 0.03, p.y - zF) * (1.0 - smoothstep(-0.03, 0.03, p.y - zF - uStreetW));
vec2 q = p / vec2(0.22, 0.11);
q.x += 0.5 * floor(q.y);
vec2 qf = fract(q);
float id = heroHash(floor(q));
float fw = max(fwidth(q.x), fwidth(q.y));
float fade = 1.0 - smoothstep(0.3, 1.1, fw);
float joint = smoothstep(0.0, 0.1 + fw, min(min(qf.x, 1.0 - qf.x), min(qf.y, 1.0 - qf.y)));
vec3 pav = mix(uStreetDark, uStreet, 0.3 + 0.7 * mix(0.5, id, fade));
pav *= mix(1.0, 0.74 + 0.26 * joint, fade) * (0.93 + 0.12 * n1 + 0.05 * n2);
col = mix(col, pav, hStreet);
// meio-fio dos dois lados (na frente da casa o piso dela encosta direto na rua)
float curbNear = (1.0 - smoothstep(0.1, 0.14, abs(p.y - zF - 0.02))) * (1.0 - inLot) * step(lotW * 0.5, ax);
float curbFar = 1.0 - smoothstep(0.1, 0.14, abs(p.y - zF - uStreetW));
col = mix(col, uCurb * (0.86 + 0.1 * n2), max(curbNear, curbFar));
// molhado: escurece; poças seguem o ruído largo
hPuddle = uWet * smoothstep(0.42, 0.62, heroFbm(p * 0.7 + 4.1)) * hStreet;
col *= 1.0 - (0.22 + 0.16 * hStreet) * uWet;
col = mix(col, uClayColor * (0.74 + 0.3 * dot(col, vec3(0.3333))), uClay * 0.8);
diffuseColor.rgb = col;
// borda: o quarteirão se desfaz no céu
vec2 dq = abs(p - uBlock.xy) - uBlock.zw + 3.0;
float sd = length(max(dq, 0.0)) + min(max(dq.x, dq.y), 0.0) - 3.0;
float edgeN = (heroFbm(p * 0.45) - 0.5) * 2.2;
diffuseColor.a *= 1.0 - smoothstep(0.0, uFade, sd + edgeN);
`,
      rough: "roughnessFactor = mix(0.95, mix(0.55, 0.12, hPuddle), uWet * 0.85);",
    }
  );
  topMat.transparent = true;
  topMat.depthWrite = false;
  const top = new THREE.Mesh(topGeo, topMat);
  top.name = "terrain-top";
  top.receiveShadow = true;
  top.renderOrder = -5;
  top.userData.noBounds = true;
  group.add(top);

  if (ctx.lot) {
    group.position.copy(ctx.lot.centre);
    group.rotation.set(0, ctx.lot.yaw, 0);
  }

  return {
    object: group,
    /** Pegada no referencial do lote (o index usa para enquadrar a câmera e ajustar a sombra). */
    footprint: { minX: minX + 0.6, maxX: maxX - 0.8, minZ: minZ + 1.2, maxZ: maxZ - 1.6, topY, bottomY: topY - 0.2, cornerInset: 0 },
    update() {},
    dispose() {
      disposeObject(group);
    },
  };
}
