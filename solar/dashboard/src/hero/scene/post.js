// Pipeline de render por tier.
//   mid / high: cena -> alvo HDR (meio float, MSAA) -> bloom em meia resolução (pirâmide dual: reduz com 13 amostras,
//               amplia com tenda 3x3) com limiar, para só os emissivos HDR brilharem -> ACES + sRGB + vinheta + dither.
//   low:        render direto na tela (ACES + sRGB do próprio renderer), sem pós.
// O tone mapping é sempre o do renderer (ACES): no alvo HDR o three não o aplica; no quad final, sim. Assim o
// tier low e os demais têm a mesma curva de cor.
import * as THREE from "three";
import { GLSL_DITHER } from "./materials.js";

const MAX_LEVELS = 5;

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// Redução com 13 amostras (Jimenez). No primeiro nível aplica o limiar com joelho suave e a média de Karis
// (pesa pelo inverso da luminância) para um pixel muito forte não piscar.
const DOWN_FRAG = /* glsl */ `
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform vec3 uCurve; // limiar, joelho, 1 = primeiro nível
varying vec2 vUv;
vec3 tap(vec2 o) {
  return min(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(48.0));
}
float karis(vec3 c) {
  return 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
}
vec3 bright(vec3 c) {
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uCurve.x + uCurve.y, 0.0, 2.0 * uCurve.y);
  soft = soft * soft / (4.0 * uCurve.y + 1e-4);
  return c * max(soft, br - uCurve.x) / max(br, 1e-4);
}
void main() {
  vec3 a = tap(vec2(-2.0, 2.0));
  vec3 b = tap(vec2(0.0, 2.0));
  vec3 c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0));
  vec3 e = tap(vec2(0.0, 0.0));
  vec3 f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0));
  vec3 h = tap(vec2(0.0, -2.0));
  vec3 i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0));
  vec3 k = tap(vec2(1.0, 1.0));
  vec3 l = tap(vec2(-1.0, -1.0));
  vec3 m = tap(vec2(1.0, -1.0));
  vec3 col;
  if (uCurve.z > 0.5) {
    vec3 g0 = (j + k + l + m) * 0.25;
    vec3 g1 = (a + b + d + e) * 0.25;
    vec3 g2 = (b + c + e + f) * 0.25;
    vec3 g3 = (d + e + g + h) * 0.25;
    vec3 g4 = (e + f + h + i) * 0.25;
    float w0 = karis(g0) * 0.5;
    float w1 = karis(g1) * 0.125;
    float w2 = karis(g2) * 0.125;
    float w3 = karis(g3) * 0.125;
    float w4 = karis(g4) * 0.125;
    col = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
    col = bright(col);
  } else {
    col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  }
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;

// Ampliação com tenda 3x3, somada (blending aditivo) ao nível de cima.
const UP_FRAG = /* glsl */ `
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uGain;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 col = texture2D(tSrc, vUv).rgb * 4.0;
  col += (texture2D(tSrc, vUv + vec2(t.x, 0.0)).rgb + texture2D(tSrc, vUv - vec2(t.x, 0.0)).rgb
        + texture2D(tSrc, vUv + vec2(0.0, t.y)).rgb + texture2D(tSrc, vUv - vec2(0.0, t.y)).rgb) * 2.0;
  col += texture2D(tSrc, vUv + t).rgb + texture2D(tSrc, vUv - t).rgb
       + texture2D(tSrc, vUv + vec2(t.x, -t.y)).rgb + texture2D(tSrc, vUv + vec2(-t.x, t.y)).rgb;
  gl_FragColor = vec4(col * (uGain / 16.0), 1.0);
}
`;

const FINAL_FRAG = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uBloom;
uniform vec3 uVignette; // força, início, cor (0 = preto, 1 = azul noite)
uniform float uExposure;
varying vec2 vUv;
${GLSL_DITHER}
void main() {
  vec3 col = texture2D(tScene, vUv).rgb;
  col += texture2D(tBloom, vUv).rgb * uBloom;
  col = max(col, vec3(0.0)) * uExposure;
  vec2 q = vUv - 0.5;
  float v = smoothstep(uVignette.y, 1.05, dot(q, q) * 2.6);
  col *= 1.0 - uVignette.x * v;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += heroDither(gl_FragCoord.xy);
}
`;

/**
 * @param {THREE.WebGLRenderer} renderer
 * @param {{ tierCfg: object }} opts
 */
export function createPost(renderer, { tierCfg }) {
  const canFloat =
    renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float");
  // sem alvo de meio float o pipeline ainda funciona em 8 bits (o bloom perde alcance, mas nada quebra)
  const hdrType = canFloat ? THREE.HalfFloatType : THREE.UnsignedByteType;
  const enabled = !!tierCfg.hdr;
  let bloomAllowed = !!tierCfg.bloom;
  let bloomOn = bloomAllowed;

  const tri = new THREE.BufferGeometry();
  tri.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const quad = new THREE.Mesh(tri, null);
  quad.frustumCulled = false;
  const quadScene = new THREE.Scene();
  quadScene.add(quad);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const mk = (fragmentShader, uniforms, extra) =>
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader,
      depthTest: false,
      depthWrite: false,
      fog: false,
      ...extra,
    });
  const downMat = mk(
    DOWN_FRAG,
    { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uCurve: { value: new THREE.Vector3(1, 0.5, 0) } },
    { toneMapped: false }
  );
  const upMat = mk(
    UP_FRAG,
    { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uGain: { value: 1 } },
    { toneMapped: false, blending: THREE.AdditiveBlending, transparent: true }
  );
  const finalMat = mk(FINAL_FRAG, {
    tScene: { value: null },
    tBloom: { value: null },
    uBloom: { value: 0 },
    uVignette: { value: new THREE.Vector3(0.16, 0.42, 0) },
    uExposure: { value: 1 },
  });

  let sceneRT = null;
  const levels = [];
  let width = 0;
  let height = 0;
  const params = { strength: 0.6, threshold: 1.0, knee: 0.5, spread: 0.92 };

  function disposeTargets() {
    if (sceneRT) sceneRT.dispose();
    sceneRT = null;
    for (const l of levels) l.dispose();
    levels.length = 0;
  }

  function allocate(w, h) {
    disposeTargets();
    width = w;
    height = h;
    if (!enabled || w < 2 || h < 2) return;
    const maxSamples = renderer.capabilities.maxSamples || 0;
    sceneRT = new THREE.WebGLRenderTarget(w, h, {
      type: hdrType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      samples: Math.min(tierCfg.msaa || 0, maxSamples),
    });
    sceneRT.texture.name = "hero-hdr";
    let lw = Math.max(2, Math.round(w / 2));
    let lh = Math.max(2, Math.round(h / 2));
    for (let i = 0; i < MAX_LEVELS; i++) {
      const rt = new THREE.WebGLRenderTarget(lw, lh, {
        type: hdrType,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
        stencilBuffer: false,
      });
      rt.texture.name = "hero-bloom-" + i;
      levels.push(rt);
      if (lw <= 12 || lh <= 12) break;
      lw = Math.max(2, Math.round(lw / 2));
      lh = Math.max(2, Math.round(lh / 2));
    }
  }

  function pass(material, target) {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(quadScene, quadCam);
  }

  function renderBloom() {
    // reduz
    let src = sceneRT;
    for (let i = 0; i < levels.length; i++) {
      downMat.uniforms.tSrc.value = src.texture;
      downMat.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
      downMat.uniforms.uCurve.value.set(params.threshold, params.knee, i === 0 ? 1 : 0);
      pass(downMat, levels[i]);
      src = levels[i];
    }
    // amplia somando
    const prevAuto = renderer.autoClear;
    renderer.autoClear = false;
    for (let i = levels.length - 1; i > 0; i--) {
      upMat.uniforms.tSrc.value = levels[i].texture;
      upMat.uniforms.uTexel.value.set(1 / levels[i].width, 1 / levels[i].height);
      upMat.uniforms.uGain.value = params.spread;
      pass(upMat, levels[i - 1]);
    }
    renderer.autoClear = prevAuto;
  }

  return {
    /** O pipeline HDR está ligado (mid/high)? */
    enabled,
    hdr: enabled && canFloat,
    get bloom() {
      return enabled && bloomOn;
    },
    /** Tamanho em pixels do buffer de desenho. Realoca os alvos só quando muda. */
    setSize(w, h) {
      w = Math.max(1, Math.floor(w));
      h = Math.max(1, Math.floor(h));
      if (w === width && h === height && (sceneRT || !enabled)) return;
      allocate(w, h);
    },
    /** Liga/desliga o bloom (o governador desliga quando os quadros ficam caros). */
    setBloom(on) {
      bloomOn = bloomAllowed && !!on;
    },
    /** @param {{ strength?: number, threshold?: number, knee?: number, vignette?: number, exposure?: number, night?: number }} p */
    setParams(p) {
      if (p.strength !== undefined) params.strength = p.strength;
      if (p.threshold !== undefined) params.threshold = p.threshold;
      if (p.knee !== undefined) params.knee = p.knee;
      if (p.vignette !== undefined) finalMat.uniforms.uVignette.value.x = p.vignette;
      if (p.exposure !== undefined) {
        finalMat.uniforms.uExposure.value = p.exposure;
      }
    },
    /** Desenha a cena. Devolve nada; `renderer.info` reflete só a passada da cena se o chamador ler em onScene. */
    render(scene, camera, onScene) {
      if (!enabled || !sceneRT) {
        renderer.setRenderTarget(null);
        renderer.render(scene, camera);
        if (onScene) onScene();
        return;
      }
      renderer.setRenderTarget(sceneRT);
      renderer.render(scene, camera);
      if (onScene) onScene();
      const doBloom = bloomOn && levels.length > 1 && params.strength > 0.001;
      if (doBloom) renderBloom();
      finalMat.uniforms.tScene.value = sceneRT.texture;
      finalMat.uniforms.tBloom.value = doBloom ? levels[0].texture : sceneRT.texture;
      finalMat.uniforms.uBloom.value = doBloom ? params.strength : 0;
      pass(finalMat, null);
    },
    /** Depois de webglcontextrestored: os alvos são recriados pelo three no próximo uso; só zera o que guardamos. */
    onContextRestored() {
      const w = width;
      const h = height;
      width = 0;
      height = 0;
      allocate(w, h);
    },
    dispose() {
      disposeTargets();
      tri.dispose();
      downMat.dispose();
      upMat.dispose();
      finalMat.dispose();
    },
  };
}
