/**
 * Parâmetros de depuração do herói 3D, lidos da URL.
 *
 *   hero=off|poster          desliga o 3D (cartão antigo) ou mostra só o pôster
 *   hero_time=<ISO>          congela o relógio (com deslocamento, ex.: 2026-12-17T11:30:00-03:00)
 *   hero_snapshot=<cenário>  usa um cenário de fixtures.js em vez dos dados reais
 *   hero_tier=low|mid|high   força o nível de qualidade
 *   hero_dpr=<número>        força a densidade de pixels
 *   hero_freeze=1            sem laço de animação nem abertura; uTime = hero_t
 *   hero_t=<segundos>        tempo da animação quando congelado
 *   hero_cam=az,el,dist      câmera fixa (graus, graus, metros)
 *   hero_house=<base64 JSON> configuração da casa por cima da padrão
 *   hero_seed=<inteiro>      semente dos sorteios da cena
 *   hero_stats=1             mostra contadores de desenho
 *
 * A página é pública: qualquer valor estranho vira o padrão, nunca um erro.
 * Módulo puro: `location` só é consultado quando nenhum texto é passado.
 */
import { parseIsoInstant } from "./clock.js";

const TIER_NAMES = ["low", "mid", "high"];
const TRUE_WORDS = new Set(["1", "true", "on", "yes", "sim"]);
const MAX_HOUSE_CHARS = 20_000;
const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

/** Número finito escrito por extenso ("1.5", "-20"); null para vazio ou lixo. */
function number(text) {
  if (text == null) return null;
  const trimmed = String(text).trim();
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d{1,3})?$/i.test(trimmed)) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

function flag(text) {
  return text != null && TRUE_WORDS.has(String(text).trim().toLowerCase());
}

/** "az,el,dist" -> câmera dentro de limites sensatos, ou null. */
function camera(text) {
  if (text == null) return null;
  const parts = String(text).split(/[,;]/);
  if (parts.length !== 3) return null;
  const [az, el, dist] = parts.map(number);
  if (az == null || el == null || dist == null || dist <= 0) return null;
  return { az: ((az % 360) + 360) % 360, el: clamp(el, -10, 89.5), dist: clamp(dist, 1, 500) };
}

/** Semente inteira de 32 bits (decimal ou 0x...), ou null. */
function seed(text) {
  if (text == null) return null;
  const trimmed = String(text).trim();
  if (/^0x[0-9a-f]{1,8}$/i.test(trimmed)) return parseInt(trimmed, 16) >>> 0;
  if (!/^\d{1,10}$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return value <= 0xffffffff ? value >>> 0 : null;
}

function decodeBase64(text) {
  // Aceita base64 comum ou "url-safe", com ou sem "="; em URLs o "+" chega como espaço.
  const clean = text.replace(/\s/g, "+").replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
  if (!/^[A-Za-z0-9+/]+$/.test(clean) || clean.length % 4 === 1) return null;
  const binary = globalThis.atob(clean + "=".repeat((4 - (clean.length % 4)) % 4));
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

/** JSON em base64 (ou JSON puro) -> objeto simples, sem chaves perigosas; null se não for isso. */
function house(text) {
  if (text == null) return null;
  const raw = String(text).trim();
  if (!raw || raw.length > MAX_HOUSE_CHARS) return null;
  try {
    const json = raw.startsWith("{") ? raw : decodeBase64(raw);
    if (!json) return null;
    const value = JSON.parse(json, (key, inner) => (UNSAFE_KEYS.has(key) ? undefined : inner));
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function toParams(search) {
  if (search instanceof URLSearchParams) return search;
  let text = search;
  if (text === undefined) text = typeof globalThis.location === "object" ? globalThis.location?.search : "";
  if (typeof text !== "string") return new URLSearchParams();
  const queryAt = text.indexOf("?");
  return new URLSearchParams(queryAt >= 0 ? text.slice(queryAt + 1).split("#")[0] : text);
}

/**
 * Lê os parâmetros `hero*` de uma query string.
 * @param {string|URLSearchParams} [search] padrão: `location.search` (vazio fora do navegador)
 * @returns {{
 *   off: boolean, poster: boolean,
 *   time: number|null,        // epoch ms de hero_time
 *   snapshot: string|null,    // nome de cenário (confira em FIXTURES antes de usar)
 *   tier: 'low'|'mid'|'high'|null,
 *   dpr: number|null,         // 0.5..3
 *   freeze: boolean,
 *   t: number,                // segundos, 0 quando ausente
 *   cam: {az: number, el: number, dist: number}|null,
 *   house: object|null,
 *   seed: number|null,        // inteiro de 32 bits sem sinal
 *   stats: boolean
 * }}
 */
export function parseHeroParams(search) {
  let params;
  try {
    params = toParams(search);
  } catch {
    params = new URLSearchParams();
  }
  const get = (name) => {
    const value = params.get(name);
    return value == null || value.length > MAX_HOUSE_CHARS * 2 ? null : value;
  };

  const mode = (get("hero") ?? "").trim().toLowerCase();
  const snapshot = (get("hero_snapshot") ?? "").trim().toLowerCase();
  const tier = (get("hero_tier") ?? "").trim().toLowerCase();
  const dpr = number(get("hero_dpr"));
  const t = number(get("hero_t"));

  return {
    off: mode === "off" || mode === "0" || mode === "false",
    poster: mode === "poster",
    time: parseIsoInstant(get("hero_time")),
    snapshot: /^[a-z0-9][a-z0-9-]{0,39}$/.test(snapshot) ? snapshot : null,
    tier: TIER_NAMES.includes(tier) ? tier : null,
    dpr: dpr != null && dpr > 0 ? clamp(dpr, 0.5, 3) : null,
    freeze: flag(get("hero_freeze")),
    t: t != null ? clamp(t, 0, 3600) : 0,
    cam: camera(get("hero_cam")),
    house: house(get("hero_house")),
    seed: seed(get("hero_seed")),
    stats: flag(get("hero_stats")),
  };
}
