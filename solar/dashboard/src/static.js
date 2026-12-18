/**
 * Lê os arquivos JSON gravados por `solar-collector snapshot` (branch de dados
 * do repositório) e devolve as mesmas respostas da API. Ativado no build com
 * VITE_DATA_URL apontando para a pasta desses arquivos.
 */
import { addDays } from "./format.js";
import { nowMs } from "./hero/clock.js";

const BASE = (import.meta.env.VITE_DATA_URL || "").replace(/\/?$/, "/");
const FRESH_SAMPLE_MS = 30 * 60_000;
// A coleta roda a cada 5 min de dia e 20 min à noite; só acusa coletor parado depois de 45 min.
const COLLECTOR_TIMEOUT_MS = 45 * 60_000;

/** Hora local (0–24, com fração) no fuso da usina. */
function hourIn(tz, ms) {
  const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .format(new Date(ms))
    .split(":")
    .map(Number);
  return h + m / 60;
}

/** Lançado quando a branch de dados ainda não tem nenhuma coleta. */
export class NoDataYet extends Error {}

async function file(name) {
  const response = await fetch(`${BASE}${name}`, { cache: "no-cache" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Erro ${response.status} ao ler ${name}`);
  return response.json();
}

async function latestFile() {
  const latest = await file("latest.json");
  if (!latest) throw new NoDataYet("Nenhuma coleta gravada ainda");
  return latest;
}

function todayIn(tz) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(nowMs());
}

function dailyRows(daily, today, days) {
  return Array.from({ length: days }, (_, i) => {
    const date = addDays(today, i - days + 1);
    return { date, energy_kwh: daily[date]?.energy_kwh ?? null, peak_pac_w: daily[date]?.peak_pac_w ?? null };
  });
}

function monthlyRows(daily, today, months) {
  const rows = [];
  let year = Number(today.slice(0, 4));
  let month = Number(today.slice(5, 7));
  for (let i = 0; i < months; i += 1) {
    const key = `${year}-${String(month).padStart(2, "0")}`;
    const values = Object.entries(daily)
      .filter(([date, d]) => date.startsWith(key) && d.energy_kwh != null)
      .map(([, d]) => d.energy_kwh);
    rows.unshift({
      month: key,
      energy_kwh: values.length ? values.reduce((a, b) => a + b, 0) : null,
      days: values.length,
    });
    month -= 1;
    if (month === 0) {
      month = 12;
      year -= 1;
    }
  }
  return rows;
}

async function overview() {
  const [meta, daily] = await Promise.all([latestFile(), file("daily.json")]);
  const today = todayIn(meta.tz);
  // "Agora" passa pelo relógio do herói: ?hero_time vale também para os dados.
  const now = nowMs();
  const { latest = null, collector = null } = meta;

  const collectorOk =
    collector?.ok && now - new Date(collector.last_run_at).getTime() <= COLLECTOR_TIMEOUT_MS;
  const hour = hourIn(meta.tz, now);
  const isDaytime = hour >= 5.5 && hour < 18;
  let state = "idle";
  if (!latest) state = "no_data";
  // De noite o inversor dorme e não há o que perder: coleta atrasada só vira alerta com Sol.
  else if (!collectorOk && isDaytime) state = "collector_down";
  else if (now - new Date(latest.ts).getTime() <= FRESH_SAMPLE_MS && latest.pac_w > 0) state = "generating";

  return {
    device: meta.device ?? { sn: "—", plant_name: null, model: null },
    state,
    today,
    latest,
    energy: {
      today_kwh: daily?.[today]?.energy_kwh ?? null,
      month_kwh: monthlyRows(daily ?? {}, today, 1)[0].energy_kwh,
      total_kwh: meta.total_kwh ?? null,
    },
    peak_today_w: daily?.[today]?.peak_pac_w ?? null,
    capacity_w: meta.capacity_w ?? null,
    collector,
  };
}

export async function staticGet(path, params) {
  const meta = await latestFile();
  const today = todayIn(meta.tz);
  switch (path) {
    case "devices":
      return meta.device ? [meta.device] : [];
    case "overview":
      return overview();
    case "day": {
      const date = params.date || today;
      return (await file(`days/${date}.json`)) ?? { date, points: [] };
    }
    case "daily":
      return dailyRows((await file("daily.json")) ?? {}, today, Number(params.days) || 30);
    case "monthly":
      return monthlyRows((await file("daily.json")) ?? {}, today, Number(params.months) || 12);
    default:
      throw new Error(`Rota desconhecida: ${path}`);
  }
}
