/**
 * Níveis de qualidade do herói 3D e a escolha automática do nível.
 *
 * Sem three.js aqui: este arquivo fica no pacote principal e decide, antes de
 * carregar a cena, quanto o aparelho aguenta.
 *
 *   low   renderizador por software, economia de dados ou rebaixamento pelo governador
 *   mid   celulares (o padrão): bonito e leve
 *   high  computador com placa de vídeo de verdade
 */

/**
 * Tabela de níveis. Campos:
 *   detail          0 baixo, 1 médio, 2 alto (riqueza geral da geometria)
 *   dprMax          teto da densidade de pixels
 *   shadowMapSize   lado do mapa de sombras (px)
 *   shadowSoft      sombra suave (PCF suave) ou dura
 *   shadowRefreshDeg  a sombra só é refeita quando o Sol anda mais que isto (graus)
 *   msaa            amostras de antialiasing (0 = desligado; serve como booleano)
 *   palms           máximo de coqueiros/árvores desenhados
 *   palmDetail      0..2, riqueza das folhas
 *   clouds          máximo de nuvens
 *   rainStreaks     máximo de riscos de chuva
 *   stars           densidade de estrelas (multiplicador; 1 = padrão)
 *   beads           máximo de contas de luz no conduíte
 *   fps             quadros por segundo com a cena em movimento
 *   ambientFps      quadros por segundo em repouso
 *   idleAfterS      segundos sem interação até cair para ambientFps
 *   onDemand        true = sem laço contínuo, só desenha quando algo muda
 *   post            pós-processamento permitido (bloom sutil); só no nível alto
 *
 * `maxDpr`, `antialias` e `rainDrops` repetem `dprMax`, `msaa` e `rainStreaks`
 * com os nomes que a cena usa no orçamento interno (SCENE_TIERS em
 * scene/materials.js), para a tabela poder ser passada direto como `tierCfg`.
 */
function tier(cfg) {
  return Object.freeze({ ...cfg, maxDpr: cfg.dprMax, antialias: cfg.msaa > 0, rainDrops: cfg.rainStreaks });
}

export const TIERS = Object.freeze({
  low: tier({
    name: "low",
    detail: 0,
    dprMax: 1.25,
    shadowMapSize: 1024,
    shadowSoft: false,
    shadowRefreshDeg: 0.5,
    msaa: 0,
    palms: 3,
    palmDetail: 0,
    clouds: 4,
    rainStreaks: 300,
    stars: 0.6,
    beads: 8,
    fps: 30,
    ambientFps: 30,
    idleAfterS: 0,
    onDemand: true,
    post: false,
  }),
  mid: tier({
    name: "mid",
    detail: 1,
    dprMax: 2,
    shadowMapSize: 2048,
    shadowSoft: true,
    shadowRefreshDeg: 0.25,
    msaa: 4,
    palms: 5,
    palmDetail: 1,
    clouds: 7,
    rainStreaks: 700,
    stars: 1,
    beads: 14,
    fps: 60,
    ambientFps: 30,
    idleAfterS: 10,
    onDemand: false,
    post: false,
  }),
  high: tier({
    name: "high",
    detail: 2,
    dprMax: 2,
    shadowMapSize: 4096,
    shadowSoft: true,
    shadowRefreshDeg: 0.1,
    msaa: 4,
    palms: 8,
    palmDetail: 2,
    clouds: 11,
    rainStreaks: 1400,
    stars: 1.5,
    beads: 22,
    fps: 60,
    ambientFps: 60,
    idleAfterS: 10,
    onDemand: false,
    post: true,
  }),
});

export const TIER_NAMES = Object.freeze(["low", "mid", "high"]);

/** É um nome de nível válido? */
export function isTier(value) {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(TIERS, value);
}

/** Nível imediatamente abaixo (o governador usa quando os quadros estão caros). */
export function demoteTier(tier) {
  return tier === "high" ? "mid" : "low";
}

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|lavapipe|swrast|software|microsoft basic render/i;
const MOBILE_GPU = /adreno|mali|powervr|videocore|tegra|apple a\d|vivante|maleoon|xclipse/i;
/** Vídeo integrado antigo da Intel: roda bem, mas sem folga para o nível alto. */
const WEAK_DESKTOP_GPU = /intel.*(u?hd graphics|gma|ironlake|sandybridge|ivybridge|bay ?trail)|mesa dri intel/i;
const MOBILE_UA = /android|iphone|ipad|ipod|mobile|silk|kindle|opera mini/i;
/** Constante da extensão WEBGL_debug_renderer_info. */
const UNMASKED_RENDERER_WEBGL = 0x9246;

/** Nome da placa de vídeo segundo o contexto WebGL ("" quando não dá para saber). */
export function rendererName(gl) {
  if (!gl || typeof gl.getParameter !== "function") return "";
  try {
    const extension = typeof gl.getExtension === "function" ? gl.getExtension("WEBGL_debug_renderer_info") : null;
    const unmasked = extension ? gl.getParameter(extension.UNMASKED_RENDERER_WEBGL ?? UNMASKED_RENDERER_WEBGL) : null;
    if (typeof unmasked === "string" && unmasked) return unmasked;
    // Firefox aposentou a extensão e entrega o nome direto em RENDERER.
    const plain = gl.getParameter(gl.RENDERER ?? 0x1f01);
    return typeof plain === "string" ? plain : "";
  } catch {
    return "";
  }
}

/** O nome indica desenho por software (SwiftShader, llvmpipe...)? */
export function isSoftwareRenderer(name) {
  return SOFTWARE_RENDERER.test(String(name ?? ""));
}

function navigatorInfo() {
  const nav = typeof globalThis.navigator === "object" && globalThis.navigator ? globalThis.navigator : {};
  const userAgent = typeof nav.userAgent === "string" ? nav.userAgent : "";
  return {
    saveData: Boolean(nav.connection?.saveData),
    hardwareConcurrency: Number(nav.hardwareConcurrency) || 0,
    // iPadOS se apresenta como Mac; a tela de toque denuncia.
    mobile: MOBILE_UA.test(userAgent) || (/macintosh/i.test(userAgent) && Number(nav.maxTouchPoints) > 1),
  };
}

/**
 * Escolhe o nível de qualidade.
 *
 * Ordem das regras: nível salvo válido (escolha anterior do governador ou do
 * usuário) > economia de dados > renderizador por software > celular > computador.
 *
 * @param {object} [options]
 * @param {WebGLRenderingContext|WebGL2RenderingContext|null} [options.gl] contexto já criado
 * @param {boolean} [options.saveData] padrão: navigator.connection.saveData
 * @param {number} [options.hardwareConcurrency] padrão: navigator.hardwareConcurrency
 * @param {string|null} [options.stored] nível salvo (por exemplo em localStorage)
 * @param {boolean} [options.mobile] padrão: deduzido do navegador e do nome da placa
 * @returns {'low'|'mid'|'high'}
 */
export function detectTier({ gl = null, saveData, hardwareConcurrency, stored = null, mobile } = {}) {
  if (isTier(stored)) return stored;

  const nav = navigatorInfo();
  if (saveData ?? nav.saveData) return "low";
  if (!gl) return "low";

  const name = rendererName(gl);
  if (isSoftwareRenderer(name)) return "low";

  let maxTexture = 0;
  try {
    maxTexture = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE ?? 0x0d33)) || 0;
  } catch {
    maxTexture = 0;
  }
  if (maxTexture > 0 && maxTexture < 4096) return "low";

  const cores = Number(hardwareConcurrency ?? nav.hardwareConcurrency) || 0;
  const isMobile = mobile ?? (nav.mobile || MOBILE_GPU.test(name));
  if (isMobile) return cores > 0 && cores <= 2 ? "low" : "mid";

  // Computador: placa fraca, poucos núcleos ou nome desconhecido ficam no nível do meio.
  if (!name || WEAK_DESKTOP_GPU.test(name)) return "mid";
  if (cores > 0 && cores < 4) return "mid";
  return "high";
}
