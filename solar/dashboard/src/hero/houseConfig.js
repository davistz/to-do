// Configuração da casa do herói 3D ("Casa Viva"), versão V2: a casa REAL do dono.
// Sem three.js aqui: este arquivo pode ser importado fora do chunk preguiçoso.
//
// O modelo (scene/house.js) é feito sob medida para esta casa; aqui ficam só as medidas, as cores,
// a grade de módulos e a orientação. Tudo em metros e graus.
//
// Sistema do lote (o mesmo de scene/house.js): origem no centro do lote, no nível do gramado;
// +Z aponta para a rua (frente), +X é a direita de quem olha a fachada a partir da rua, Y para cima.
// `orientationDeg` é o rumo (graus a partir do norte, sentido horário) para onde a fachada olha.
//
// Leitura da fachada, da esquerda para a direita (visto da rua):
//   corredor lateral (lot.passage) | volume alto (tall.width, com o pilar à direita) | volume baixo (low.width)
// O volume alto é um pórtico: laje/viga no topo (tall.slabHeight) alinhada ao pilar, parede de pedra recuada
// (tall.slabOverhang) com a janela alta. O volume baixo tem a garagem aberta colada ao pilar.

export const DEFAULT_HOUSE = {
  orientationDeg: 90,

  lot: {
    width: 10,
    depth: 20,
    street: 3.2, // faixa de rua (bloquete) desenhada à frente do lote
    garden: 4.6, // recuo frontal: da testada do lote até o plano da fachada (pilar)
    passage: 1.05, // largura do corredor lateral esquerdo (portão de ripas)
  },

  // Volume alto da esquerda (pórtico com a pedra e a janela).
  tall: {
    width: 4.2, // parede de pedra + pilar
    height: 5.7, // topo da laje/platibanda
    depth: 3.8, // profundidade do corpo alto (o resto da casa é baixo)
    slabOverhang: 0.55, // quanto laje e pilar avançam à frente da parede de pedra
    slabHeight: 1.15, // altura da viga/laje do topo
    slabSide: 0.55, // balanço da laje para a esquerda
    pier: 0.9, // largura do pilar da direita
  },

  // Volume baixo da direita e corpo dos fundos (mesma altura de platibanda).
  low: {
    width: 4.6, // do pilar até a divisa direita
    height: 3.7,
    depth: 12, // profundidade total da casa, da fachada aos fundos
  },

  // Garagem aberta (vão colado ao pilar).
  carport: { width: 4.4, height: 2.7, depth: 5 },

  // Janela alta de alumínio branco na parede de pedra.
  // Nos quadros do vídeo ela tem 2 folhas de largura por 5 de altura.
  window: {
    cols: 2,
    rows: 5,
    width: 1.5,
    height: 3.5,
    sill: 0.66, // altura do peitoril (topo do barrado de pedra)
    offset: 0.45, // distância da quina esquerda da parede de pedra
  },

  colors: {
    stucco: "#e6dfd2", // reboco greige claro
    stone: "#e9e0cf", // pedra irregular creme
    stoneJoint: "#b0a797", // rejunte
    frame: "#f4f4f1", // alumínio branco
    door: "#5f2e20", // madeira avermelhada
    concrete: "#c9c5bc", // lajes e faixas da entrada
    paver: "#9a9793", // bloquete da rua
    lawn: "#3f8f2f",
    mulch: "#63302a", // casca vermelha
    pebble: "#f1efe9", // seixo branco
    led: "#ffcf96", // branco quente ~2900 K
    glass: "#6f8796",
    roof: "#b9c0c4", // telha metálica
    neighbour: "#b4b0a8", // muro do vizinho
  },

  // Módulos fotovoltaicos (padrão 2 x 3 ≈ 3 kWp), no telhado metálico atrás das platibandas.
  panels: {
    rows: 2,
    cols: 3,
    panel: [1.13, 2.28], // largura x comprimento de um módulo
    portrait: true, // comprimento ao longo da subida do telhado
    tiltDeg: 8, // inclinação do conjunto (voltado para a frente da casa)
    offset: [0, 0], // deslocamento em metros sobre o telhado: [para a direita, para os fundos]
    gap: 0.025,
    roof: "rear", // rear = corpo dos fundos | low = sobre a garagem | tall = volume alto
  },

  // Palmeira jovem do gramado: x a partir do eixo do lote (negativo = esquerda), z à frente da fachada.
  palm: { x: -3.35, z: 1.55, height: 3.5 },

  // Câmera: azimute relativo à fachada (0 = de frente; negativo = pela esquerda), elevação e FOV vertical.
  camera: { azimuthDeg: -33, elevationDeg: 25, fov: 24, distScale: 1 },
};

const PANEL_ROOFS = ["rear", "low", "tall"];
const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function isObj(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function num(v, fallback, min, max) {
  const n = typeof v === "string" && v.trim() !== "" ? Number(v) : v;
  if (typeof n !== "number" || !Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function int(v, fallback, min, max) {
  return Math.round(num(v, fallback, min, max));
}

function bool(v, fallback) {
  return typeof v === "boolean" ? v : fallback;
}

function color(v, fallback) {
  if (typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 0xffffff) {
    return "#" + Math.round(v).toString(16).padStart(6, "0");
  }
  if (typeof v === "string" && HEX.test(v.trim())) {
    let s = v.trim().toLowerCase();
    if (s.length === 4) s = "#" + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
    return s;
  }
  return fallback;
}

function pair(v, fallback, min, max) {
  if (!Array.isArray(v) || v.length < 2) return [fallback[0], fallback[1]];
  return [num(v[0], fallback[0], min, max), num(v[1], fallback[1], min, max)];
}

function wrapDeg360(v) {
  return ((v % 360) + 360) % 360;
}

function normalizeUnsafe(cfg) {
  const D = DEFAULT_HOUSE;
  const m = isObj(cfg) ? cfg : {};
  const pick = (k) => (isObj(m[k]) ? m[k] : {});
  const out = {};

  out.orientationDeg = wrapDeg360(num(m.orientationDeg, D.orientationDeg, -3600, 3600));

  // --- volumes -------------------------------------------------------------------------------
  const t = pick("tall");
  const tall = {
    width: num(t.width, D.tall.width, 3, 7),
    height: num(t.height, D.tall.height, 4, 8),
    depth: num(t.depth, D.tall.depth, 2, 9),
    slabOverhang: num(t.slabOverhang, D.tall.slabOverhang, 0.25, 1.4),
    slabHeight: num(t.slabHeight, D.tall.slabHeight, 0.5, 1.8),
    slabSide: num(t.slabSide, D.tall.slabSide, 0, 1.2),
    pier: num(t.pier, D.tall.pier, 0.4, 1.4),
  };
  tall.pier = Math.min(tall.pier, tall.width - 2.2);
  tall.slabHeight = Math.min(tall.slabHeight, tall.height - 3.2);

  const l = pick("low");
  const low = {
    width: num(l.width, D.low.width, 3, 8),
    height: num(l.height, D.low.height, 2.9, 5),
    depth: num(l.depth, D.low.depth, 7, 18),
  };
  // o volume baixo fica sempre abaixo da laje do pórtico
  low.height = Math.min(low.height, tall.height - tall.slabHeight - 0.3);
  tall.depth = Math.min(tall.depth, low.depth - 3);

  const c = pick("carport");
  const carport = {
    width: num(c.width, D.carport.width, 2.4, 7.5),
    height: num(c.height, D.carport.height, 2.1, 3.6),
    depth: num(c.depth, D.carport.depth, 3, 8),
  };
  carport.width = Math.min(carport.width, low.width - 0.18);
  carport.height = Math.min(carport.height, low.height - 0.5);
  carport.depth = Math.min(carport.depth, low.depth - 3);

  // --- lote ----------------------------------------------------------------------------------
  const lo = pick("lot");
  const lot = {
    width: num(lo.width, D.lot.width, 8, 24),
    depth: num(lo.depth, D.lot.depth, 14, 40),
    street: num(lo.street, D.lot.street, 1.5, 6),
    garden: num(lo.garden, D.lot.garden, 3.6, 8),
    passage: num(lo.passage, D.lot.passage, 0.8, 2.5),
  };
  // o lote nunca é mais estreito que a casa (corredor + volume alto + volume baixo)
  lot.width = Math.max(lot.width, lot.passage + tall.width + low.width + 0.15);
  // nem mais raso que jardim + casa + um mínimo de quintal
  lot.depth = Math.max(lot.depth, lot.garden + low.depth + 1.5);

  // --- janela --------------------------------------------------------------------------------
  const w = pick("window");
  const recessW = tall.width - tall.pier;
  const recessH = tall.height - tall.slabHeight;
  const win = {
    cols: int(w.cols, D.window.cols, 1, 4),
    rows: int(w.rows, D.window.rows, 1, 8),
    width: num(w.width, D.window.width, 0.6, 3.2),
    height: num(w.height, D.window.height, 1, 5),
    sill: num(w.sill, D.window.sill, 0.3, 1.4),
    offset: num(w.offset, D.window.offset, 0.15, 3),
  };
  win.width = Math.min(win.width, recessW - 1.25);
  win.offset = Math.min(win.offset, recessW - win.width - 1.0);
  win.height = Math.min(win.height, recessH - win.sill - 0.25);

  // --- cores ---------------------------------------------------------------------------------
  const cs = pick("colors");
  const colors = {};
  for (const k of Object.keys(D.colors)) colors[k] = color(cs[k], D.colors[k]);

  // --- módulos -------------------------------------------------------------------------------
  const p = pick("panels");
  const panels = {
    rows: int(p.rows, D.panels.rows, 1, 6),
    cols: int(p.cols, D.panels.cols, 1, 10),
    panel: pair(p.panel, D.panels.panel, 0.5, 2.6),
    portrait: bool(p.portrait, D.panels.portrait),
    tiltDeg: num(p.tiltDeg, D.panels.tiltDeg, 0, 25),
    offset: pair(p.offset, D.panels.offset, -8, 8),
    gap: num(p.gap, D.panels.gap, 0.005, 0.2),
    roof: PANEL_ROOFS.includes(p.roof) ? p.roof : D.panels.roof,
  };

  // --- palmeira e câmera ---------------------------------------------------------------------
  const pm = pick("palm");
  const palm = {
    x: num(pm.x, D.palm.x, -lot.width / 2 + 0.6, lot.width / 2 - 0.6),
    z: num(pm.z, D.palm.z, 0.6, lot.garden - 0.5),
    height: num(pm.height, D.palm.height, 1.5, 7),
  };

  const cm = pick("camera");
  const camera = {
    azimuthDeg: num(cm.azimuthDeg, D.camera.azimuthDeg, -180, 180),
    elevationDeg: num(cm.elevationDeg, D.camera.elevationDeg, 4, 70),
    fov: num(cm.fov, D.camera.fov, 10, 55),
    distScale: num(cm.distScale, D.camera.distScale, 0.5, 2.5),
  };

  out.lot = lot;
  out.tall = tall;
  out.low = low;
  out.carport = carport;
  out.window = win;
  out.colors = colors;
  out.panels = panels;
  out.palm = palm;
  out.camera = camera;
  // sobrescritas da paleta geral da cena (chaves de PALETTE em scene/materials.js), repassadas como vieram
  out.palette = {};
  if (isObj(m.palette)) {
    for (const k of Object.keys(m.palette).slice(0, 80)) {
      const col = color(m.palette[k], null);
      if (col) out.palette[k] = col;
    }
  }
  return out;
}

/** Cópia profunda da configuração padrão já normalizada (sempre um objeto novo). */
function defaults() {
  return normalizeUnsafe(null);
}

/**
 * Mescla `cfg` (parcial, vindo de SETTINGS.house ou de ?hero_house=) sobre DEFAULT_HOUSE, limita cada
 * medida a uma faixa segura e garante que as peças caibam umas nas outras. Nunca lança: entrada
 * estranha (null, texto, objeto cíclico, getters que estouram) devolve a casa padrão.
 */
export function normalizeHouse(cfg) {
  try {
    return normalizeUnsafe(cfg);
  } catch {
    return defaults();
  }
}
