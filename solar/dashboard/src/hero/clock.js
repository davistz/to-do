/**
 * Relógio do herói 3D e contas de data no fuso da usina.
 *
 * Tudo que responde "que dia/minuto é agora" passa por aqui e usa o fuso
 * configurado em SETTINGS.place.timezone, nunca o do navegador. O relógio pode
 * ser congelado com `?hero_time=<ISO>` para gerar imagens reprodutíveis.
 *
 * Módulo puro: não importa nada que precise de navegador.
 */
import { SETTINGS } from "../settings.js";

const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;

const formatters = new Map();

function formatterFor(tz) {
  let formatter = formatters.get(tz);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    formatters.set(tz, formatter);
  }
  return formatter;
}

function plantTz(tz) {
  return tz || SETTINGS.place.timezone;
}

const pad = (n) => String(n).padStart(2, "0");

/** Campos de calendário de um instante no fuso `tz` (sempre inteiros). */
function wallClock(epochMs, tz) {
  const out = { year: 0, month: 0, day: 0, hour: 0, minute: 0, second: 0 };
  for (const part of formatterFor(plantTz(tz)).formatToParts(epochMs)) {
    if (part.type in out) out[part.type] = Number(part.value);
  }
  // Alguns motores antigos devolvem 24 para a meia-noite mesmo com h23.
  if (out.hour === 24) out.hour = 0;
  return out;
}

/** Diferença entre o horário local do fuso e o UTC, em minutos (leste positivo). */
export function tzOffsetMin(epochMs, tz) {
  const w = wallClock(epochMs, tz);
  const asUtc = Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute, w.second);
  return Math.round((asUtc - Math.floor(epochMs / 1000) * 1000) / MINUTE_MS);
}

/**
 * Data e minuto do dia de um instante, no fuso da usina.
 * @returns {{date: string, minute: number, year: number, month: number, day: number}}
 *   `minute` é fracionário (segundos e milissegundos entram na conta).
 */
export function localParts(epochMs, tz) {
  const ms = Number.isFinite(epochMs) ? epochMs : 0;
  const w = wallClock(ms, tz);
  const millis = ((ms % 1000) + 1000) % 1000;
  return {
    date: `${String(w.year).padStart(4, "0")}-${pad(w.month)}-${pad(w.day)}`,
    minute: w.hour * 60 + w.minute + w.second / 60 + millis / MINUTE_MS,
    year: w.year,
    month: w.month,
    day: w.day,
  };
}

/** Instante (epoch ms) em que o relógio da usina marca `minute` do dia `date` ("YYYY-MM-DD"). */
export function epochAt(date, minute, tz) {
  const [year, month, day] = String(date).split("-").map(Number);
  const wall = Date.UTC(year, (month || 1) - 1, day || 1) + (Number(minute) || 0) * MINUTE_MS;
  // Duas passadas resolvem as bordas de horário de verão de fusos que o têm.
  let epoch = wall - tzOffsetMin(wall, tz) * MINUTE_MS;
  epoch = wall - tzOffsetMin(epoch, tz) * MINUTE_MS;
  return epoch;
}

/** Quantos dias tem o mês (1 a 12) do ano dado. */
export function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Dias inteiros de calendário entre duas datas ISO (b - a). */
export function daysBetween(a, b) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / DAY_MS);
}

/** minuto do dia (pode ser fracionário) -> "HH:MM" */
export function minuteLabel(minute) {
  const m = Math.max(0, Math.min(1439, Math.floor(Number(minute) || 0)));
  return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
}

const HAS_ZONE = /(?:[zZ]|[+-]\d{2}(?::?\d{2})?)$/;
const LOCAL_ISO = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?)?$/;

/**
 * Lê um instante ISO 8601. Com deslocamento ("-03:00", "Z") vale o deslocamento;
 * sem ele, o texto é lido como horário da usina. Devolve epoch ms ou null.
 */
export function parseIsoInstant(value, tz) {
  if (value == null) return null;
  // Em URLs o "+" do deslocamento chega como espaço.
  const text = String(value)
    .trim()
    .replace(/ (\d{2}(?::?\d{2})?)$/, "+$1");
  if (!text || text.length > 40) return null;
  if (HAS_ZONE.test(text) && text.includes("T")) {
    const ms = Date.parse(text.replace(/([+-]\d{2})(\d{2})$/, "$1:$2").replace(/([+-]\d{2})$/, "$1:00"));
    return Number.isFinite(ms) ? ms : null;
  }
  const match = LOCAL_ISO.exec(text);
  if (!match) return null;
  const [, y, mo, d, h = "12", mi = "0", s = "0"] = match;
  if (Number(mo) < 1 || Number(mo) > 12 || Number(d) < 1 || Number(d) > 31 || Number(h) > 23 || Number(mi) > 59) {
    return null;
  }
  const ms = epochAt(`${y}-${mo}-${d}`, Number(h) * 60 + Number(mi) + Number(s) / 60, tz);
  return Number.isFinite(ms) ? ms : null;
}

/** Valor de `?hero_time=` em epoch ms, ou null quando ausente ou ilegível. */
export function parseHeroTime(search, tz) {
  try {
    const params = new URLSearchParams(search ?? "");
    return parseIsoInstant(params.get("hero_time"), tz);
  } catch {
    return null;
  }
}

// undefined = ainda não leu a URL; null = sem hero_time; número = relógio congelado.
let override;

/** Instante fixado por `?hero_time=`, ou null. A URL é lida uma única vez. */
export function heroTimeOverride() {
  if (override === undefined) {
    const search = typeof globalThis.location === "object" ? globalThis.location?.search : "";
    override = parseHeroTime(search || "");
  }
  return override;
}

/** Fixa (número) ou solta (null) o relógio. Para testes e para a bancada de desenvolvimento. */
export function setClockOverride(epochMs) {
  override = Number.isFinite(epochMs) ? epochMs : null;
}

/** "Agora" do herói: o instante de `?hero_time=` quando presente, senão o relógio real. */
export function nowMs() {
  return heroTimeOverride() ?? Date.now();
}
