// Paleta, tiers da cena, PRNG, pedaços de shader compartilhados, construtor de geometria e materiais base.
// Tudo procedural: nenhuma textura ou asset externo.
//
// Convenção de luz da cena (V2): o render é HDR linear. Superfícies iluminadas ficam abaixo de ~1.2;
// LEDs e pulsos de energia usam emissivo HDR (3 a 10) e é isso que o bloom pega (ver post.js).
import * as THREE from "three";

/** PRNG determinístico (a cena nunca usa Math.random). */
export function mulberry32(seed) {
  let a = seed >>> 0 || 0x9e3779b9;
  return function rng() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Mistura uma semente com um "sal" (texto ou número) para derivar PRNGs independentes. */
export function hashSeed(seed, salt) {
  let h = (seed >>> 0) ^ 0x811c9dc5;
  const s = String(salt);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  return h >>> 0;
}

/** Cores da cena (hex sRGB). `house.palette` pode sobrescrever qualquer chave. */
export const PALETTE = {
  // terreno
  sand: 0xecd9ab,
  sandDark: 0xd6bd86,
  grass: 0x86b556,
  grassDark: 0x5f9440,
  paving: 0xd9d0c0,
  pavingJoint: 0xa9a08f,
  sidewalk: 0xddd7cb,
  curb: 0xc4beb2,
  street: 0x5a5d66,
  streetLine: 0xf3ead0,
  soil: 0xb0723f,
  soilDark: 0x84512e,
  rock: 0x8a7d78,
  rockDark: 0x514a58,
  // casa
  wall: 0xf6ecd9,
  trim: 0xffffff,
  wood: 0x7a4e2d,
  woodLight: 0xa9794a,
  glass: 0x2b4f68,
  windowGlow: 0xffc46b,
  stone: 0xbdb5a8,
  stoneDark: 0x8f887d,
  metalDark: 0x4a4f57,
  roofCeramic: 0xcc6a3f,
  roofFibro: 0xbfc2c0,
  roofMetal: 0x8ea4b6,
  roofSlab: 0xd3cdc2,
  waterTank: 0x2f80d0,
  hammock: 0xe2574c,
  // energia
  panelCell: 0x13254d,
  panelCellLit: 0x3d9bff,
  panelFrame: 0xd5dbe1,
  energy: 0xffd24a,
  energyCore: 0xfff4c9,
  gold: 0xe9b93b,
  silver: 0xdadfe4,
  ghost: 0xc3c9d0,
  ledGreen: 0x3fe27a,
  ledRed: 0xff4a3d,
  // estados
  clay: 0xdcd0c0,
  grey: 0x9aa0a6,
  // vida
  palmTrunk: 0x9c7d5c,
  palmLeaf: 0x55a04a,
  palmLeafDark: 0x2f7039,
  coconut: 0x6b8f3a,
  cloud: 0xffffff,
  cloudShade: 0xb9c6d8,
  rain: 0xcfe2f5,
  lamp: 0xffd9a0,
  // casa real (V2)
  stucco: 0xe7e0d3,
  stuccoShade: 0xd8d1c3,
  stoneClad: 0xe3d9c6,
  stoneJoint: 0x9a958c,
  frame: 0xf4f4f1,
  door: 0x7b3f2a,
  concrete: 0xcfcac2,
  paver: 0x8b8d92,
  paverDark: 0x6f7177,
  lawn: 0x4c9a39,
  lawnDark: 0x2f7430,
  mulch: 0x6b2f22,
  pebble: 0xf1efe9,
  led: 0xffcf96, // branco quente ~2900 K
  // base da maquete (terrain.js)
  base: 0xd9cdb6,
  baseDark: 0xbfb096,
  slabEdge: 0xe9e4da,
};

/** Branco quente dos LEDs (~2900 K) em RGB linear, pronto para multiplicar por uma intensidade HDR. */
export const LED_WARM = [1.0, 0.62, 0.3];
/** Intensidade emissiva sugerida para um LED "herói" (acima do limiar do bloom à noite). */
export const LED_HDR = 6.0;

/** Monta a paleta final (números hex) com as sobrescritas da casa. */
export function makePalette(overrides) {
  const out = { ...PALETTE };
  if (overrides && typeof overrides === "object") {
    for (const k of Object.keys(overrides)) {
      const v = overrides[k];
      if (typeof v === "number") out[k] = v;
      else if (typeof v === "string" && v[0] === "#") {
        const c = new THREE.Color();
        try {
          c.set(v);
          out[k] = c.getHex();
        } catch {
          /* ignora cor inválida */
        }
      }
    }
  }
  return out;
}

/**
 * Orçamento por tier dentro da cena. O shell pode passar `opts.tierCfg` (ex.: TIERS de quality.js) para
 * sobrescrever campos. `detail`: 0 baixo, 1 médio, 2 alto.
 */
export const SCENE_TIERS = {
  low: {
    name: "low", detail: 0, maxDpr: 1.25, antialias: false, msaa: 0, shadowMapSize: 1024, shadowSoft: false,
    shadowRefreshDeg: 0.5, onDemand: true, fps: 30, ambientFps: 30, idleAfterS: 0, clouds: 4, rainDrops: 300,
    stars: 0.6, beads: 8, palmDetail: 0, bloom: false, hdr: false, envSize: 32,
  },
  mid: {
    name: "mid", detail: 1, maxDpr: 2, antialias: true, msaa: 4, shadowMapSize: 2048, shadowSoft: true,
    shadowRefreshDeg: 0.25, onDemand: false, fps: 60, ambientFps: 30, idleAfterS: 10, clouds: 7, rainDrops: 700,
    stars: 1, beads: 14, palmDetail: 1, bloom: true, hdr: true, envSize: 64,
  },
  high: {
    name: "high", detail: 2, maxDpr: 2, antialias: true, msaa: 4, shadowMapSize: 4096, shadowSoft: true,
    shadowRefreshDeg: 0.1, onDemand: false, fps: 60, ambientFps: 60, idleAfterS: 10, clouds: 11, rainDrops: 1400,
    stars: 1.5, beads: 22, palmDetail: 2, bloom: true, hdr: true, envSize: 64,
  },
};

/**
 * Orçamento final de um tier: SCENE_TIERS mesclado com o que o shell mandar (ex.: TIERS de quality.js).
 * `bloom`/`hdr` vêm sempre daqui (o adendo V2 liga bloom em mid e high), a menos que o shell os passe explícitos.
 */
export function resolveTier(tier, override) {
  const name = Object.prototype.hasOwnProperty.call(SCENE_TIERS, tier) ? tier : "mid";
  const out = { ...SCENE_TIERS[name] };
  if (override && typeof override === "object") {
    for (const k of Object.keys(override)) {
      const v = override[k];
      if (v !== undefined && v !== null) out[k] = v;
    }
    if (override.bloom === undefined) out.bloom = SCENE_TIERS[name].bloom;
    if (override.hdr === undefined) out.hdr = SCENE_TIERS[name].hdr;
    if (typeof out.msaa !== "number") out.msaa = out.antialias ? 4 : 0;
  }
  out.name = name;
  return out;
}

/** Uniforms compartilhados por todos os módulos (mesmos objetos {value}). */
export function createSharedUniforms(palette) {
  return {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0.3, 0.8, 0.5).normalize() },
    uLightDir: { value: new THREE.Vector3(0.3, 0.8, 0.5).normalize() },
    uLightColor: { value: new THREE.Color(1, 1, 1) },
    uDay: { value: 1 },
    uNight: { value: 0 },
    uLights: { value: 0 }, // luzes da casa acesas (0 de dia, 1 do anoitecer ao amanhecer)
    uFlash: { value: 0 }, // clarão de relâmpago
    uWet: { value: 0 },
    uShare: { value: 0 }, // potência / capacidade, já em tween
    uClay: { value: 0 },
    uGrey: { value: 0 },
    uClayColor: { value: new THREE.Color(palette.clay) },
  };
}

// ---------------------------------------------------------------------------------------------
// GLSL compartilhado
// ---------------------------------------------------------------------------------------------

export const GLSL_NOISE = /* glsl */ `
float heroHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float heroNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = heroHash(i);
  float b = heroHash(i + vec2(1.0, 0.0));
  float c = heroHash(i + vec2(0.0, 1.0));
  float d = heroHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float heroFbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * heroNoise(p);
    p = p * 2.03 + vec2(17.1, 9.7);
    a *= 0.5;
  }
  return s;
}
`;

// Argila neutra (no_data) e cinza (collector_down) aplicados sobre diffuseColor.
export const GLSL_STATE_TINT = /* glsl */ `
vec3 heroClay(vec3 c, vec3 clay, float amount) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return mix(c, clay * (0.62 + 0.55 * l), amount);
}
vec3 heroGrey(vec3 c, float amount) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return mix(c, vec3(l * 0.85 + 0.06), amount);
}
`;

// ---------------------------------------------------------------------------------------------
// Construtor de geometria: faces planas (normais por face), cor por vértice, uv e aux (vec4).
// ---------------------------------------------------------------------------------------------

const _c = new THREE.Color();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _n = new THREE.Vector3();

function toLinearRGB(hexOrColor, out) {
  if (hexOrColor && hexOrColor.isColor) {
    out[0] = hexOrColor.r;
    out[1] = hexOrColor.g;
    out[2] = hexOrColor.b;
  } else {
    _c.set(hexOrColor);
    out[0] = _c.r;
    out[1] = _c.g;
    out[2] = _c.b;
  }
  return out;
}

/** Escurece/clareia uma cor hex (fator em espaço sRGB) e devolve hex. */
export function shade(hex, factor) {
  const c = new THREE.Color(hex);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l * factor)));
  return c.getHex();
}

/** Mistura duas cores hex em sRGB. */
export function mixHex(a, b, t) {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  const ar = ca.getHex();
  const br = cb.getHex();
  const r = ((ar >> 16) & 255) + ((((br >> 16) & 255) - ((ar >> 16) & 255)) * t);
  const g = ((ar >> 8) & 255) + ((((br >> 8) & 255) - ((ar >> 8) & 255)) * t);
  const bl = (ar & 255) + (((br & 255) - (ar & 255)) * t);
  return (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(bl);
}

export class GeoBuilder {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.uv = [];
    this.aux = [];
    this._rgb = [0, 0, 0];
    this._rgb2 = [0, 0, 0];
    this.auxDefault = [0, 0, 0, 0];
  }

  get vertexCount() {
    return this.pos.length / 3;
  }

  _push(p, n, rgb, uv, aux) {
    this.pos.push(p.x, p.y, p.z);
    this.nor.push(n.x, n.y, n.z);
    this.col.push(rgb[0], rgb[1], rgb[2]);
    this.uv.push(uv ? uv[0] : 0, uv ? uv[1] : 0);
    const a = aux || this.auxDefault;
    this.aux.push(a[0], a[1], a[2], a[3]);
  }

  /**
   * Triângulo a,b,c (anti-horário visto de fora). opts: { colors:[ca,cb,cc], uvs:[[u,v]x3], aux, auxs:[..x3], normal }
   */
  tri(a, b, c, color, opts) {
    const o = opts || {};
    let n = o.normal;
    if (!n) {
      _v1.subVectors(b, a);
      _v2.subVectors(c, a);
      n = _n.crossVectors(_v1, _v2).normalize();
    }
    const pts = [a, b, c];
    for (let i = 0; i < 3; i++) {
      const rgb = toLinearRGB(o.colors ? o.colors[i] : color, this._rgb);
      this._push(pts[i], n, rgb, o.uvs ? o.uvs[i] : null, o.auxs ? o.auxs[i] : o.aux);
    }
    return this;
  }

  /** Quadrilátero a,b,c,d (anti-horário visto de fora). Mesmas opções de tri (arrays com 4 itens). */
  quad(a, b, c, d, color, opts) {
    const o = opts || {};
    let n = o.normal;
    if (!n) {
      _v1.subVectors(b, a);
      _v2.subVectors(d, a);
      n = new THREE.Vector3().crossVectors(_v1, _v2).normalize();
    }
    const pick = (arr, i, j, k) => (arr ? [arr[i], arr[j], arr[k]] : undefined);
    this.tri(a, b, c, color, { normal: n, colors: pick(o.colors, 0, 1, 2), uvs: pick(o.uvs, 0, 1, 2), aux: o.aux, auxs: pick(o.auxs, 0, 1, 2) });
    this.tri(a, c, d, color, { normal: n, colors: pick(o.colors, 0, 2, 3), uvs: pick(o.uvs, 0, 2, 3), aux: o.aux, auxs: pick(o.auxs, 0, 2, 3) });
    return this;
  }

  /**
   * Caixa alinhada aos eixos, centrada em (cx,cy,cz) com tamanhos (sx,sy,sz).
   * opts: { bottom: fator de cor na base (AO falso), top: fator no topo, topColor, skip: 'tb...' (t,b,l,r,f,k), aux }
   */
  box(cx, cy, cz, sx, sy, sz, color, opts) {
    const o = opts || {};
    const x0 = cx - sx / 2, x1 = cx + sx / 2;
    const y0 = cy - sy / 2, y1 = cy + sy / 2;
    const z0 = cz - sz / 2, z1 = cz + sz / 2;
    const skip = o.skip || "";
    const cTop = o.top != null ? shade(color, o.top) : color;
    const cBot = o.bottom != null ? shade(color, o.bottom) : color;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const side = (a, b, c, d) => this.quad(a, b, c, d, color, { colors: [cBot, cBot, cTop, cTop], aux: o.aux });
    if (!skip.includes("f")) side(V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z1)); // +Z
    if (!skip.includes("k")) side(V(x1, y0, z0), V(x0, y0, z0), V(x0, y1, z0), V(x1, y1, z0)); // -Z
    if (!skip.includes("r")) side(V(x1, y0, z1), V(x1, y0, z0), V(x1, y1, z0), V(x1, y1, z1)); // +X
    if (!skip.includes("l")) side(V(x0, y0, z0), V(x0, y0, z1), V(x0, y1, z1), V(x0, y1, z0)); // -X
    if (!skip.includes("t")) this.quad(V(x0, y1, z1), V(x1, y1, z1), V(x1, y1, z0), V(x0, y1, z0), o.topColor != null ? o.topColor : cTop, { aux: o.aux });
    if (!skip.includes("b")) this.quad(V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1), cBot, { aux: o.aux });
    return this;
  }

  /** Cilindro/tronco de cone entre p0 e p1 (sem alocar por face além do necessário). */
  tube(p0, p1, r0, r1, segs, color, opts) {
    const o = opts || {};
    const axis = new THREE.Vector3().subVectors(p1, p0);
    const len = axis.length();
    if (len < 1e-6) return this;
    axis.multiplyScalar(1 / len);
    const ref = Math.abs(axis.y) > 0.92 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const bx = new THREE.Vector3().crossVectors(axis, ref).normalize();
    const by = new THREE.Vector3().crossVectors(axis, bx).normalize();
    const ring = (p, r, i) => {
      const a = (i / segs) * Math.PI * 2;
      return new THREE.Vector3()
        .copy(p)
        .addScaledVector(bx, Math.cos(a) * r)
        .addScaledVector(by, Math.sin(a) * r);
    };
    const nrm = (i) => {
      const a = (i / segs) * Math.PI * 2;
      return new THREE.Vector3().addScaledVector(bx, Math.cos(a)).addScaledVector(by, Math.sin(a));
    };
    const rgb = toLinearRGB(color, this._rgb2).slice();
    for (let i = 0; i < segs; i++) {
      const a0 = ring(p0, r0, i), a1 = ring(p0, r0, i + 1);
      const b0 = ring(p1, r1, i), b1 = ring(p1, r1, i + 1);
      if (o.smooth) {
        const n0 = nrm(i), n1 = nrm(i + 1);
        this._push(a0, n0, rgb, null, o.aux); this._push(b1, n1, rgb, null, o.aux); this._push(a1, n1, rgb, null, o.aux);
        this._push(a0, n0, rgb, null, o.aux); this._push(b0, n0, rgb, null, o.aux); this._push(b1, n1, rgb, null, o.aux);
      } else {
        this.quad(a0, b0, b1, a1, color, { aux: o.aux });
      }
      if (o.caps !== false) {
        if (r0 > 1e-5) this.tri(p0.clone(), a0, a1, color, { aux: o.aux });
        if (r1 > 1e-5) this.tri(p1.clone(), b1, b0, color, { aux: o.aux });
      }
    }
    return this;
  }

  /** Anexa uma BufferGeometry do three (não indexada ou indexada) com cor única e matriz opcional. */
  addGeometry(geo, color, matrix, aux) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const rgb = toLinearRGB(color, this._rgb2).slice();
    const nm = matrix ? new THREE.Matrix3().getNormalMatrix(matrix) : null;
    const vp = new THREE.Vector3();
    const vn = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      vp.fromBufferAttribute(p, i);
      vn.fromBufferAttribute(n, i);
      if (matrix) {
        vp.applyMatrix4(matrix);
        vn.applyMatrix3(nm).normalize();
      }
      this._push(vp, vn, rgb, null, aux);
    }
    if (g !== geo) g.dispose();
    return this;
  }

  build() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    geo.setAttribute("aux", new THREE.Float32BufferAttribute(this.aux, 4));
    geo.computeBoundingSphere();
    geo.computeBoundingBox();
    return geo;
  }
}

// ---------------------------------------------------------------------------------------------
// Materiais base
// ---------------------------------------------------------------------------------------------

/**
 * MeshStandardMaterial "pintado": cor por vértice + estados globais (argila / molhado).
 * hooks: { vertexPars, vertex, fragmentPars, color (GLSL após color_fragment), normal (após normal_fragment_begin),
 *          rough (após roughnessmap_fragment), emissive (após emissivemap_fragment), uniforms }
 */
export function makeStyledMaterial(shared, params, hooks) {
  const h = hooks || {};
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0, ...params });
  const clayable = h.clay !== false;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uClay = shared.uClay;
    shader.uniforms.uClayColor = shared.uClayColor;
    shader.uniforms.uGrey = shared.uGrey;
    shader.uniforms.uWet = shared.uWet;
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uNight = shared.uNight;
    shader.uniforms.uDay = shared.uDay;
    if (shared.uLights) shader.uniforms.uLights = shared.uLights;
    if (shared.uShare) shader.uniforms.uShare = shared.uShare;
    if (shared.uFlash) shader.uniforms.uFlash = shared.uFlash;
    if (h.uniforms) Object.assign(shader.uniforms, h.uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
attribute vec4 aux;
varying vec4 vAux;
varying vec2 vHUv;
varying vec3 vHPos;
${h.vertexPars || ""}`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
vAux = aux;
vHUv = uv;
vHPos = position;
${h.vertex || ""}`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float uClay;
uniform vec3 uClayColor;
uniform float uGrey;
uniform float uWet;
uniform float uTime;
uniform float uNight;
uniform float uDay;
uniform float uLights;
uniform float uShare;
uniform float uFlash;
varying vec4 vAux;
varying vec2 vHUv;
varying vec3 vHPos;
${GLSL_NOISE}
${GLSL_STATE_TINT}
${h.fragmentPars || ""}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
${h.color || ""}
${clayable ? "diffuseColor.rgb = heroClay(diffuseColor.rgb, uClayColor, uClay);" : ""}`
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
${h.rough || ""}`
      )
      .replace(
        "#include <normal_fragment_begin>",
        `#include <normal_fragment_begin>
${h.normal || ""}`
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
${h.emissive || ""}`
      );
  };
  // Cada variação de hooks precisa de um programa próprio.
  const key = h.key || "styled";
  mat.customProgramCacheKey = () => "hero-" + key;
  return mat;
}

/** Base tangente a partir de derivadas de vHUv (WebGL2). Define heroT e heroB em espaço de visão. */
export const GLSL_TBN_FROM_UV = /* glsl */ `
vec3 hDpdx = dFdx(-vViewPosition);
vec3 hDpdy = dFdy(-vViewPosition);
vec2 hDuvdx = dFdx(vHUv);
vec2 hDuvdy = dFdy(vHUv);
float hDet = hDuvdx.x * hDuvdy.y - hDuvdx.y * hDuvdy.x;
float hSgn = hDet < 0.0 ? -1.0 : 1.0;
vec3 heroT = normalize((hDpdx * hDuvdy.y - hDpdy * hDuvdx.y) * hSgn + vec3(1e-6, 0.0, 0.0));
vec3 heroB = normalize((hDpdy * hDuvdx.x - hDpdx * hDuvdy.x) * hSgn + vec3(0.0, 1e-6, 0.0));
`;

export function disposeObject(root) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) m.dispose();
    }
  });
}

/** Ruído por pixel para quebrar faixas em degradês (some depois do tone mapping). Uso: rgb += heroDither(gl_FragCoord.xy). */
export const GLSL_DITHER = /* glsl */ `
vec3 heroDither(vec2 fragCoord) {
  float n = fract(52.9829189 * fract(dot(fragCoord, vec2(0.06711056, 0.00583715))));
  return vec3((n - 0.5) / 255.0);
}
`;

export const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
/** Aproximação exponencial independente da taxa de quadros (tau em segundos). */
export const damp = (a, b, tau, dt) => (tau <= 0 ? b : b + (a - b) * Math.exp(-dt / tau));
/** Diferença angular em graus no intervalo (-180, 180]. */
export const wrapDeg = (d) => {
  let x = ((d + 180) % 360 + 360) % 360 - 180;
  if (x === -180) x = 180;
  return x;
};
