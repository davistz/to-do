import assert from "node:assert/strict";
import { test } from "node:test";
import { TIERS, TIER_NAMES, demoteTier, detectTier, isSoftwareRenderer, isTier, rendererName } from "./quality.js";

const UNMASKED_RENDERER_WEBGL = 0x9246;
const RENDERER = 0x1f01;
const MAX_TEXTURE_SIZE = 0x0d33;

/** Contexto WebGL de mentira: só o que detectTier consulta. */
function fakeGl({ renderer, masked = "WebKit WebGL", extension = true, maxTexture = 16384 } = {}) {
  return {
    RENDERER,
    MAX_TEXTURE_SIZE,
    getExtension: (name) => (extension && name === "WEBGL_debug_renderer_info" ? { UNMASKED_RENDERER_WEBGL } : null),
    getParameter(parameter) {
      if (parameter === UNMASKED_RENDERER_WEBGL) return renderer;
      if (parameter === RENDERER) return masked;
      if (parameter === MAX_TEXTURE_SIZE) return maxTexture;
      return null;
    },
  };
}
const desktop = { hardwareConcurrency: 8, saveData: false, mobile: false };
const phone = { hardwareConcurrency: 6, saveData: false, mobile: true };

const SWIFTSHADER = "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)";
const LLVMPIPE = "llvmpipe (LLVM 15.0.7, 256 bits)";
const NVIDIA = "ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 (0x00002503) Direct3D11 vs_5_0 ps_5_0, D3D11)";
const APPLE_M2 = "ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)";
const ADRENO = "Adreno (TM) 660";
const MALI = "Mali-G78 MP14";
const INTEL_UHD = "ANGLE (Intel, Intel(R) UHD Graphics 620 (0x00003EA0) Direct3D11 vs_5_0 ps_5_0, D3D11)";

test("TIERS: três níveis com todos os campos, crescendo de low para high", () => {
  assert.deepEqual(Object.keys(TIERS), ["low", "mid", "high"]);
  assert.deepEqual([...TIER_NAMES], ["low", "mid", "high"]);
  const required = ["dprMax", "shadowMapSize", "msaa", "palms", "clouds", "rainStreaks", "stars", "fps", "ambientFps", "post"];
  for (const name of TIER_NAMES) {
    const tier = TIERS[name];
    assert.equal(tier.name, name);
    for (const key of required) assert.ok(key in tier, `${name}.${key}`);
    for (const key of ["dprMax", "shadowMapSize", "msaa", "palms", "clouds", "rainStreaks", "stars", "fps", "ambientFps"]) {
      assert.ok(Number.isFinite(tier[key]) && tier[key] >= 0, `${name}.${key}=${tier[key]}`);
    }
    assert.equal(typeof tier.post, "boolean");
    assert.equal(typeof tier.onDemand, "boolean");
    assert.ok(tier.dprMax <= 2, "DPR nunca passa de 2");
    assert.ok(Number.isInteger(Math.log2(tier.shadowMapSize)), "mapa de sombras em potência de 2");
    // Apelidos usados pelo orçamento interno da cena.
    assert.equal(tier.maxDpr, tier.dprMax);
    assert.equal(tier.antialias, tier.msaa > 0);
    assert.equal(tier.rainDrops, tier.rainStreaks);
    assert.ok(Object.isFrozen(tier));
  }
  assert.ok(Object.isFrozen(TIERS));
  for (const key of ["dprMax", "shadowMapSize", "msaa", "palms", "clouds", "rainStreaks", "stars", "fps", "ambientFps"]) {
    assert.ok(TIERS.low[key] <= TIERS.mid[key] && TIERS.mid[key] <= TIERS.high[key], key);
  }
  // Regras do contrato.
  assert.equal(TIERS.low.dprMax, 1.25);
  assert.equal(TIERS.low.onDemand, true);
  assert.equal(TIERS.mid.dprMax, 2);
  assert.ok(TIERS.mid.msaa > 0 && TIERS.mid.shadowMapSize >= 1024 && TIERS.mid.shadowMapSize <= 2048);
  assert.equal(TIERS.mid.ambientFps, 30);
  assert.equal(TIERS.mid.idleAfterS, 10);
  assert.equal(TIERS.mid.shadowRefreshDeg, 0.25);
  assert.equal(TIERS.high.fps, 60);
  assert.deepEqual([TIERS.low.post, TIERS.mid.post, TIERS.high.post], [false, false, true]);
});

test("renderizador por software cai para low", () => {
  for (const renderer of [SWIFTSHADER, LLVMPIPE, "Mesa softpipe", "Microsoft Basic Render Driver", "Software Rasterizer"]) {
    assert.equal(detectTier({ gl: fakeGl({ renderer }), ...desktop }), "low", renderer);
    assert.equal(isSoftwareRenderer(renderer), true, renderer);
  }
  assert.equal(isSoftwareRenderer(NVIDIA), false);
  assert.equal(isSoftwareRenderer(""), false);
  assert.equal(isSoftwareRenderer(null), false);
});

test("celular fica em mid; celular fraco em low", () => {
  assert.equal(detectTier({ gl: fakeGl({ renderer: "Apple GPU" }), ...phone }), "mid");
  assert.equal(detectTier({ gl: fakeGl({ renderer: ADRENO }), ...phone }), "mid");
  // Sem saber que é celular, o nome da placa denuncia.
  assert.equal(detectTier({ gl: fakeGl({ renderer: ADRENO }), hardwareConcurrency: 8, saveData: false, mobile: undefined }), "mid");
  assert.equal(detectTier({ gl: fakeGl({ renderer: MALI }), hardwareConcurrency: 8, saveData: false }), "mid");
  assert.equal(detectTier({ gl: fakeGl({ renderer: MALI }), ...phone, hardwareConcurrency: 2 }), "low");
});

test("computador com placa de verdade vai para high; integrada antiga ou poucos núcleos, mid", () => {
  assert.equal(detectTier({ gl: fakeGl({ renderer: NVIDIA }), ...desktop }), "high");
  assert.equal(detectTier({ gl: fakeGl({ renderer: APPLE_M2 }), ...desktop }), "high");
  assert.equal(detectTier({ gl: fakeGl({ renderer: "Apple GPU" }), ...desktop }), "high");
  assert.equal(detectTier({ gl: fakeGl({ renderer: INTEL_UHD }), ...desktop }), "mid");
  assert.equal(detectTier({ gl: fakeGl({ renderer: NVIDIA }), ...desktop, hardwareConcurrency: 2 }), "mid");
  // Placa desconhecida: não arrisca o nível alto.
  assert.equal(detectTier({ gl: fakeGl({ renderer: "", masked: "" }), ...desktop }), "mid");
});

test("economia de dados e nível salvo têm prioridade", () => {
  const gl = fakeGl({ renderer: NVIDIA });
  assert.equal(detectTier({ gl, ...desktop, saveData: true }), "low");
  assert.equal(detectTier({ gl, ...desktop, stored: "low" }), "low");
  assert.equal(detectTier({ gl, ...desktop, stored: "mid" }), "mid");
  assert.equal(detectTier({ gl: fakeGl({ renderer: SWIFTSHADER }), ...desktop, stored: "high" }), "high");
  assert.equal(detectTier({ gl, ...desktop, saveData: true, stored: "high" }), "high");
  // Valor salvo estragado é ignorado.
  for (const stored of ["ultra", "", null, undefined, 3, {}, "constructor", "toString"]) {
    assert.equal(detectTier({ gl, ...desktop, stored }), "high", String(stored));
  }
});

test("sem a extensão usa RENDERER; contexto ausente ou quebrado não derruba nada", () => {
  // Firefox: sem WEBGL_debug_renderer_info, o nome vem em RENDERER.
  assert.equal(detectTier({ gl: fakeGl({ extension: false, masked: LLVMPIPE }), ...desktop }), "low");
  assert.equal(detectTier({ gl: fakeGl({ extension: false, masked: "NVIDIA GeForce GTX 980, or similar" }), ...desktop }), "high");
  assert.equal(rendererName(fakeGl({ renderer: NVIDIA })), NVIDIA);
  assert.equal(rendererName(fakeGl({ extension: false, masked: "ANGLE (Intel)" })), "ANGLE (Intel)");
  assert.equal(rendererName(null), "");
  assert.equal(rendererName({}), "");

  assert.equal(detectTier({ gl: null, ...desktop }), "low");
  assert.equal(detectTier({ ...desktop }), "low");
  assert.ok(isTier(detectTier()));
  assert.ok(isTier(detectTier({})));
  const throwing = {
    getExtension() {
      throw new Error("contexto perdido");
    },
    getParameter() {
      throw new Error("contexto perdido");
    },
  };
  assert.equal(rendererName(throwing), "");
  assert.ok(isTier(detectTier({ gl: throwing, ...desktop })));
  // Textura máxima pequena demais: aparelho muito limitado.
  assert.equal(detectTier({ gl: fakeGl({ renderer: NVIDIA, maxTexture: 2048 }), ...desktop }), "low");
});

test("isTier e demoteTier", () => {
  assert.equal(isTier("low"), true);
  assert.equal(isTier("high"), true);
  assert.equal(isTier("ultra"), false);
  assert.equal(isTier("constructor"), false);
  assert.equal(isTier(null), false);
  assert.equal(demoteTier("high"), "mid");
  assert.equal(demoteTier("mid"), "low");
  assert.equal(demoteTier("low"), "low");
});
