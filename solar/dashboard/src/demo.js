/**
 * Dados fictícios gerados no navegador, no mesmo formato da API.
 * Usado na versão publicada como página estática (sem API nem banco),
 * ativada no build com VITE_DEMO=1.
 */
import { addDays } from "./format.js";
import { localParts, nowMs } from "./hero/clock.js";
import { SETTINGS } from "./settings.js";

const PEAK_W = 3000;
const START_MIN = 360; // 06:00
const END_MIN = 1080; // 18:00

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Dia e minuto de "agora" no fuso da usina (respeita ?hero_time, como o herói 3D). */
function now() {
  const parts = localParts(nowMs(), SETTINGS.place.timezone);
  return { today: parts.date, minute: Math.floor(parts.minute) };
}

const cache = new Map();

/** Amostras de 5 em 5 min de um dia; o dia de hoje para no horário atual. */
function dayPoints(date) {
  const { today, minute: nowMinute } = now();
  const limit = date === today ? nowMinute : date < today ? END_MIN : -1;
  const key = `${date}:${Math.floor(limit / 5)}`;
  if (cache.has(key)) return cache.get(key);

  const random = rng(Number(date.replaceAll("-", "")));
  const sky = 0.35 + 0.65 * random();
  const points = [];
  let energy = 0;
  for (let m = START_MIN; m <= Math.min(END_MIN, limit); m += 5) {
    const sun = Math.sin((Math.PI * (m - START_MIN)) / (END_MIN - START_MIN));
    const pac = PEAK_W * sky * sun ** 1.4 * (0.85 + 0.15 * random());
    const vpv = pac > 0 ? 290 + 40 * sun + 8 * random() - 4 : 0;
    energy += pac / 1000 / 12;
    points.push({
      time: `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`,
      minute: m,
      pac_w: Math.round(pac * 10) / 10,
      ppv_w: Math.round(pac * 10.3) / 10,
      vpv1_v: Math.round(vpv * 10) / 10,
      ipv1_a: vpv ? Math.round((pac * 103) / vpv) / 100 : 0,
      energy,
    });
  }
  cache.set(key, points);
  return points;
}

function dayEnergy(date) {
  const points = dayPoints(date);
  return points.length ? Math.round(points[points.length - 1].energy * 100) / 100 : null;
}

function daily(days) {
  const { today } = now();
  return Array.from({ length: days }, (_, i) => {
    const date = addDays(today, i - days + 1);
    const points = dayPoints(date);
    return {
      date,
      energy_kwh: dayEnergy(date),
      peak_pac_w: points.length ? Math.max(...points.map((p) => p.pac_w)) : null,
    };
  });
}

function monthEnergy(month, until) {
  let sum = 0;
  let days = 0;
  for (let date = `${month}-01`; date.startsWith(month) && date <= until; date = addDays(date, 1)) {
    sum += dayEnergy(date) ?? 0;
    days += 1;
  }
  return { month, energy_kwh: Math.round(sum * 10) / 10, days };
}

function monthly(months) {
  const { today } = now();
  const rows = [];
  let year = Number(today.slice(0, 4));
  let month = Number(today.slice(5, 7));
  for (let i = 0; i < months; i += 1) {
    rows.unshift(monthEnergy(`${year}-${String(month).padStart(2, "0")}`, today));
    month -= 1;
    if (month === 0) {
      month = 12;
      year -= 1;
    }
  }
  return rows;
}

const DEVICE = { sn: "DEMO0001", plant_name: "Usina demo", device_type: "min", model: "MIN 3000TL-X2 (demo)" };

function overview() {
  const { today, minute } = now();
  const points = dayPoints(today);
  const latest = points[points.length - 1] ?? dayPoints(addDays(today, -1)).at(-1);
  const latestDate = points.length ? today : addDays(today, -1);
  const months = monthly(12);
  return {
    demo: true,
    device: DEVICE,
    state: points.length && minute - latest.minute <= 15 && latest.pac_w > 0 ? "generating" : "idle",
    today,
    latest: { ...latest, ts: `${latestDate}T${latest.time}:00` },
    energy: {
      today_kwh: dayEnergy(today),
      month_kwh: months[months.length - 1].energy_kwh,
      total_kwh: 1500 + months.reduce((sum, m) => sum + m.energy_kwh, 0),
    },
    peak_today_w: points.length ? Math.max(...points.map((p) => p.pac_w)) : null,
    capacity_w: PEAK_W,
    collector: { last_run_at: `${today}T00:00:00`, ok: true, error: null },
  };
}

export async function demoGet(path, params) {
  switch (path) {
    case "devices":
      return [DEVICE];
    case "overview":
      return overview();
    case "day": {
      const date = params.date || now().today;
      return { date, points: dayPoints(date) };
    }
    case "daily":
      return daily(Number(params.days) || 30);
    case "monthly":
      return monthly(Number(params.months) || 12);
    default:
      throw new Error(`Rota demo desconhecida: ${path}`);
  }
}
