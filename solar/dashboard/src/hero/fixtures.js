/**
 * Cenários fixos do herói 3D, para testes e capturas de tela (`?hero_snapshot=<nome>`).
 *
 * Cada cenário devolve as ENTRADAS de `deriveHeroState` de uma usina fictícia de
 * 3000 W em Barra dos Coqueiros: dia claro de ~17 kWh (~R$ 12,80), curva de
 * 5 em 5 minutos com nuvens passando e histórico desde 22/10/2026. Os números
 * são inventados, por isso a visão geral vem marcada com `demo: true`.
 *
 * Tudo é determinístico: sorteios com semente (mulberry32), sem Math.random e
 * sem relógio do sistema. Cada cenário traz o próprio clima; nada usa a rede.
 */
import { addDays } from "../format.js";
import { SETTINGS } from "../settings.js";
import { daysBetween, epochAt, minuteLabel, tzOffsetMin } from "./clock.js";
import { deriveHeroState, weatherFromOpenMeteo } from "./model.js";
import { sunTimes } from "./sun.js";

const PLACE = SETTINGS.place;
const TZ = PLACE.timezone;
const TARIFF = SETTINGS.tariff;
const CAPACITY_W = 3000;
const FIRST_DAY = "2026-10-22";
/** Dia sem coleta no histórico: vira "pegada pontilhada" na fileira do mês. */
const MISSING_DAY = "2026-12-06";
/** Energia de um dia de céu limpo em meados de dezembro. */
const CLEAR_KWH = 17;
/** O inversor só acorda acima disto. */
const WAKE_W = 6;
const STEP_MIN = 5;

/** Gerador pseudoaleatório com semente (mulberry32): mesma semente, mesma sequência. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const dateSeed = (date, salt = 0) => (Number(date.replaceAll("-", "")) ^ Math.imul(salt + 1, 0x9e3779b1)) >>> 0;
const round1 = (x) => Math.round(x * 10) / 10;
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (k) => k * k * (3 - 2 * k);
const ramp = (m, from, to) => smooth(Math.min(1, Math.max(0, (m - from) / (to - from))));

/** "2026-12-17", 690 -> "2026-12-17T11:30:00-03:00" */
function isoAt(date, minute) {
  const offset = tzOffsetMin(epochAt(date, minute, TZ), TZ);
  const sign = offset < 0 ? "-" : "+";
  const abs = Math.abs(offset);
  const zone = `${sign}${String(Math.floor(abs / 60)).padStart(2, "0")}:${String(abs % 60).padStart(2, "0")}`;
  return `${date}T${minuteLabel(minute)}:00${zone}`;
}

/** Energia de céu limpo do dia: sobe devagar da primavera para o verão. */
function clearKwh(date) {
  return CLEAR_KWH - 0.012 * Math.max(0, daysBetween(date, "2026-12-17"));
}

/** Pico (W) de um dia limpo: a integral de sen² no dia claro é metade da duração. */
function clearPeakW(date, daylight) {
  return (clearKwh(date) * 1000) / ((daylight.sunsetMin - daylight.sunriseMin) / 60 / 2);
}

/** Ruído suave 0..1 ao longo do dia (valores sorteados a cada `spacing` minutos, interpolados). */
function valueNoise(random, spacing) {
  const knots = Array.from({ length: Math.ceil(1440 / spacing) + 2 }, () => random());
  return (minute) => {
    const x = minute / spacing;
    const i = Math.floor(x);
    return lerp(knots[i], knots[i + 1], smooth(x - i));
  };
}

/** Nuvens passando: `count` quedas de luz com profundidade e duração sorteadas. */
function cloudDips(random, count, [depthLo, depthHi], [widthLo, widthHi], [fromMin, toMin]) {
  const dips = Array.from({ length: count }, () => ({
    centre: lerp(fromMin, toMin, random()),
    half: lerp(widthLo, widthHi, random()) / 2,
    depth: lerp(depthLo, depthHi, random()),
  }));
  return (minute) => {
    let light = 1;
    for (const dip of dips) {
      const k = Math.abs(minute - dip.centre) / dip.half;
      if (k < 1) light *= 1 - dip.depth * Math.cos((k * Math.PI) / 2) ** 2;
    }
    return light;
  };
}

/**
 * Perfis de céu: cada um devolve uma função minuto -> fração da luz de céu limpo.
 * Os horários "de roteiro" (a chuva chega, a frente entra) estão nos próprios perfis.
 */
const PROFILES = {
  /** Céu limpo, uma ou duas nuvens soltas à tarde. */
  clear(random) {
    const haze = valueNoise(random, 45);
    const dips = cloudDips(random, 2, [0.12, 0.3], [8, 16], [780, 960]);
    return (m) => (0.975 + 0.025 * haze(m)) * dips(m);
  },
  /** Dia de recorde: ar lavado pela chuva da véspera, nenhuma nuvem. */
  record(random) {
    const haze = valueNoise(random, 60);
    return (m) => 1.065 + 0.012 * haze(m);
  },
  /** Sol entre nuvens o dia todo. */
  partly(random) {
    const haze = valueNoise(random, 30);
    const dips = cloudDips(random, 9, [0.3, 0.68], [8, 26], [400, 1000]);
    return (m) => Math.min(1.04, (0.96 + 0.08 * haze(m)) * dips(m));
  },
  /** Manhã fechada que só abre perto das 10 h. */
  cloudyMorning(random) {
    const grey = valueNoise(random, 20);
    const dips = cloudDips(random, 4, [0.2, 0.5], [10, 24], [640, 980]);
    return (m) => lerp(0.26 + 0.12 * grey(m), 0.97 * dips(m), ramp(m, 570, 640));
  },
  /** Manhã abafada, chuva firme a partir do meio-dia. */
  rain(random) {
    const grey = valueNoise(random, 18);
    return (m) => lerp(0.42 + 0.22 * grey(m), 0.07 + 0.07 * grey(m), ramp(m, 690, 750));
  },
  /** Sol forte de manhã, trovoada desabando no meio da tarde. */
  storm(random) {
    const grey = valueNoise(random, 15);
    const dips = cloudDips(random, 5, [0.25, 0.6], [10, 22], [520, 820]);
    return (m) => lerp((0.93 + 0.07 * grey(m)) * dips(m), 0.03 + 0.035 * grey(m), ramp(m, 835, 890));
  },
  /** Nublado claro; o inversor para de gerar às 12h20 (rede desligada) e segue ligado em espera. */
  idleDay(random) {
    const grey = valueNoise(random, 25);
    return (m) => (m >= 740 ? 0 : 0.5 + 0.3 * grey(m));
  },
};

/**
 * Amostras de 5 em 5 minutos de um dia, no formato de `days/<data>.json`.
 * @param {string} date dia
 * @param {keyof typeof PROFILES} profile céu do dia
 * @param {number} untilMin última amostra possível (minuto local)
 * @param {boolean} standby mantém amostras de 0 W depois que a geração cai (inversor em espera)
 */
function dayCurve(date, profile, untilMin = 1440, standby = false) {
  const daylight = sunTimes(date, PLACE.latitude, PLACE.longitude, TZ);
  const peak = clearPeakW(date, daylight);
  const random = mulberry32(dateSeed(date, 7));
  const light = PROFILES[profile](random);
  const jitter = mulberry32(dateSeed(date, 11));
  const span = daylight.sunsetMin - daylight.sunriseMin;

  const points = [];
  let started = false;
  const firstMin = Math.ceil(daylight.sunriseMin / STEP_MIN) * STEP_MIN;
  const lastMin = Math.min(untilMin, daylight.sunsetMin);
  for (let m = firstMin; m <= lastMin; m += STEP_MIN) {
    const x = (m - daylight.sunriseMin) / span;
    const sunShape = Math.sin(Math.PI * x) ** 2;
    const raw = peak * sunShape * light(m) * (0.992 + 0.016 * jitter());
    const pac = raw >= WAKE_W ? Math.min(CAPACITY_W, raw) : 0;
    if (pac > 0) started = true;
    if (!started) continue;
    if (pac === 0 && !standby) {
      // Fim de tarde: abaixo do limiar o inversor dorme e para de mandar amostras.
      if (x > 0.5) break;
      continue;
    }
    const vpv = pac > 0 ? 286 + 44 * Math.sqrt(sunShape) + 6 * jitter() : 0;
    points.push({
      time: minuteLabel(m),
      minute: m,
      pac_w: round1(pac),
      ppv_w: round1(pac * 1.03),
      vpv1_v: round1(vpv),
      ipv1_a: vpv ? Math.round((pac * 103) / vpv) / 100 : 0,
    });
  }
  return points;
}

/** Energia (kWh) de uma curva, por trapézios, como o medidor do inversor mostraria (0,1 kWh). */
function curveKwh(points) {
  let wh = 0;
  for (let i = 1; i < points.length; i += 1) {
    wh += ((points[i].pac_w + points[i - 1].pac_w) / 2) * ((points[i].minute - points[i - 1].minute) / 60);
  }
  return round1(wh / 1000);
}

/** Um dia completo do histórico: energia e pico sorteados conforme o tipo de céu. */
function historyDay(date) {
  if (date === MISSING_DAY) return { date, energy_kwh: null, peak_pac_w: null };
  const random = mulberry32(dateSeed(date, 3));
  const kind = random();
  let factor;
  if (kind < 0.55) factor = lerp(0.93, 1.0, random());
  else if (kind < 0.82) factor = lerp(0.72, 0.92, random());
  else if (kind < 0.94) factor = lerp(0.45, 0.7, random());
  else factor = lerp(0.22, 0.42, random());
  const daylight = sunTimes(date, PLACE.latitude, PLACE.longitude, TZ);
  // Dias nublados ainda têm picos altos nas aberturas: o pico cai menos que a energia.
  const peakShare = Math.min(1.03, factor ** 0.35 * lerp(0.98, 1.04, random()));
  const peak = Math.min(CAPACITY_W, clearPeakW(date, daylight) * peakShare);
  return { date, energy_kwh: round1(clearKwh(date) * factor), peak_pac_w: round1(peak) };
}

/** Linhas diárias de `from` a `to` (inclusive); `todayRow` substitui a linha de hoje. */
function dailyRows(from, to, todayRow) {
  const rows = [];
  for (let date = from; date <= to; date = addDays(date, 1)) {
    rows.push(date === todayRow.date ? todayRow : historyDay(date));
  }
  return rows;
}

/** Clima no formato de `useWeather()`, a partir de valores como os do Open-Meteo. */
function weatherOf({ code, isDay = true, temperature, cover, radiationMj }) {
  return weatherFromOpenMeteo({
    current: {
      weather_code: code,
      is_day: isDay ? 1 : 0,
      temperature_2m: temperature,
      cloud_cover: Math.round(cover * 100),
    },
    daily: { shortwave_radiation_sum: [radiationMj] },
  });
}

/**
 * Monta as entradas de `deriveHeroState` de um cenário.
 * @param {object} spec
 * @param {string} spec.date dia do cenário
 * @param {number} spec.minute minuto local de "agora"
 * @param {string|null} spec.profile céu do dia (null = nenhuma amostra hoje)
 * @param {'generating'|'idle'|'collector_down'|'no_data'} spec.state estado informado pela visão geral
 * @param {number} [spec.lastSampleMin] última amostra recebida (padrão: a mais recente possível)
 * @param {boolean} [spec.standby] inversor segue mandando 0 W
 * @param {object} spec.weather argumentos de `weatherOf`
 */
function build({ date, minute, profile, state, lastSampleMin, standby = false, weather }) {
  const nowMs = epochAt(date, minute, TZ);
  // O coletor leva uns minutos para publicar a amostra.
  const newest = lastSampleMin ?? Math.floor((minute - 2) / STEP_MIN) * STEP_MIN;
  const dayPoints = profile ? dayCurve(date, profile, newest, standby) : [];
  const todayKwh = dayPoints.length ? curveKwh(dayPoints) : null;
  const peakToday = dayPoints.length ? Math.max(...dayPoints.map((p) => p.pac_w)) : null;
  const todayRow = { date, energy_kwh: todayKwh, peak_pac_w: peakToday };

  const history = dailyRows(FIRST_DAY, date, todayRow);
  const sumKwh = (rows) => rows.reduce((sum, row) => sum + (row.energy_kwh ?? 0), 0);
  const monthDaily = history.filter((row) => row.date.slice(0, 7) === date.slice(0, 7));
  const recentDaily = history.slice(-31);

  // Sem amostra hoje, a última leitura é a do fim da tarde de ontem.
  let latest;
  if (dayPoints.length) {
    const last = dayPoints[dayPoints.length - 1];
    latest = { ...last, ts: isoAt(date, last.minute) };
  } else {
    const yesterday = addDays(date, -1);
    const evening = dayCurve(yesterday, "clear");
    const last = evening[evening.length - 1];
    latest = { ...last, ts: isoAt(yesterday, last.minute) };
  }
  const collectorRun = state === "collector_down" ? latest.minute + 2 : minute - 1;

  const overview = {
    demo: true,
    device: { sn: "FIXTURE0001", plant_name: null, device_type: "min", model: "MIN 3000TL-X (cenário)" },
    state,
    today: date,
    latest,
    energy: {
      today_kwh: todayKwh,
      month_kwh: round1(sumKwh(monthDaily)),
      total_kwh: round1(sumKwh(history)),
    },
    peak_today_w: peakToday,
    capacity_w: CAPACITY_W,
    collector: { last_run_at: isoAt(date, collectorRun), ok: true, error: null },
  };

  return {
    overview,
    dayPoints,
    recentDaily,
    monthDaily,
    weather: weatherOf(weather),
    tariff: TARIFF,
    place: PLACE,
    nowMs,
  };
}

/** Usina recém-ligada: o coletor já roda, mas nenhuma leitura chegou. */
function buildNoData({ date, minute, weather }) {
  const emptyRow = (day) => ({ date: day, energy_kwh: null, peak_pac_w: null });
  const recentDaily = Array.from({ length: 31 }, (_, i) => emptyRow(addDays(date, i - 30)));
  return {
    overview: {
      demo: true,
      device: { sn: "FIXTURE0001", plant_name: null, device_type: "min", model: null },
      state: "no_data",
      today: date,
      latest: null,
      energy: { today_kwh: null, month_kwh: null, total_kwh: null },
      peak_today_w: null,
      capacity_w: null,
      collector: { last_run_at: isoAt(date, minute - 1), ok: true, error: null },
    },
    dayPoints: [],
    recentDaily,
    monthDaily: recentDaily.filter((row) => row.date.slice(0, 7) === date.slice(0, 7)),
    weather: weatherOf(weather),
    tariff: TARIFF,
    place: PLACE,
    nowMs: epochAt(date, minute, TZ),
  };
}

const at = (hour, minute = 0) => hour * 60 + minute;

/**
 * Cenários por nome. Cada valor é uma função sem argumentos que devolve um
 * objeto novo com as entradas de `deriveHeroState`:
 * `{ overview, dayPoints, recentDaily, monthDaily, weather, tariff, place, nowMs }`.
 */
export const FIXTURES = {
  /** Quinta, 11h30: céu limpo, placas perto do máximo. */
  "sunny-noon": () =>
    build({
      date: "2026-12-17",
      minute: at(11, 30),
      profile: "clear",
      state: "generating",
      weather: { code: 0, temperature: 31, cover: 0.06, radiationMj: 27.4 },
    }),
  /** Quarta, 8h40: manhã fechada, geração fraca. */
  "cloudy-morning": () =>
    build({
      date: "2026-12-16",
      minute: at(8, 40),
      profile: "cloudyMorning",
      state: "generating",
      weather: { code: 3, temperature: 26, cover: 0.93, radiationMj: 17.2 },
    }),
  /** Quinta, 17h05: sol baixo e dourado, o dia quase fechado. */
  "golden-hour": () =>
    build({
      date: "2026-12-17",
      minute: at(17, 5),
      profile: "partly",
      state: "generating",
      weather: { code: 1, temperature: 29, cover: 0.24, radiationMj: 23.6 },
    }),
  /** Segunda, 14h20: chuva firme desde o meio-dia. */
  rain: () =>
    build({
      date: "2026-12-14",
      minute: at(14, 20),
      profile: "rain",
      state: "generating",
      weather: { code: 63, temperature: 25, cover: 1, radiationMj: 9.1 },
    }),
  /** Sábado, 15h40: trovoada de verão, quase escuro. */
  storm: () =>
    build({
      date: "2026-12-12",
      minute: at(15, 40),
      profile: "storm",
      state: "generating",
      weather: { code: 95, temperature: 24, cover: 1, radiationMj: 15.8 },
    }),
  /** Quarta, 21h30, véspera de Lua cheia: placas descansando, dia cheio de moedas. */
  night: () =>
    build({
      date: "2026-12-23",
      minute: at(21, 30),
      profile: "clear",
      state: "idle",
      weather: { code: 0, isDay: false, temperature: 27, cover: 0.05, radiationMj: 27.1 },
    }),
  /** Quinta, 5h12: o Sol acabou de nascer, nenhuma amostra ainda. */
  dawn: () =>
    build({
      date: "2026-12-17",
      minute: at(5, 12),
      profile: null,
      state: "idle",
      weather: { code: 1, temperature: 25, cover: 0.18, radiationMj: 26.2 },
    }),
  /** Quinta, 13h20: dia de sol, mas o coletor não manda nada desde 10h40. */
  "collector-down": () =>
    build({
      date: "2026-12-17",
      minute: at(13, 20),
      profile: "clear",
      state: "collector_down",
      lastSampleMin: at(10, 40),
      weather: { code: 1, temperature: 31, cover: 0.14, radiationMj: 26.8 },
    }),
  /** Quinta, 10h00: usina recém-ligada, nenhuma leitura ainda. */
  "no-data": () =>
    buildNoData({
      date: "2026-12-17",
      minute: at(10, 0),
      weather: { code: 2, temperature: 29, cover: 0.42, radiationMj: 24.3 },
    }),
  /** Quinta, 15h20: ar limpíssimo, o dia já passou de todos os anteriores. */
  "record-day": () =>
    build({
      date: "2026-12-17",
      minute: at(15, 20),
      profile: "record",
      state: "generating",
      weather: { code: 0, temperature: 30, cover: 0.02, radiationMj: 29.3 },
    }),
  /** Terça, 13h10: é dia, mas o inversor está em espera desde 12h20. */
  "idle-day": () =>
    build({
      date: "2026-12-15",
      minute: at(13, 10),
      profile: "idleDay",
      state: "idle",
      standby: true,
      weather: { code: 3, temperature: 28, cover: 0.82, radiationMj: 16.4 },
    }),
};

/** Nomes dos cenários, na ordem em que aparecem nas capturas. */
export const FIXTURE_NAMES = Object.keys(FIXTURES);

const inputsCache = new Map();

/**
 * HeroState de um cenário.
 * @param {string} name um de FIXTURE_NAMES
 * @param {object} [overrides] entradas extras de `deriveHeroState` (por exemplo `{ replayMinute: 600 }`)
 * @returns {object|null} null quando o nome não existe
 */
export function fixtureState(name, overrides) {
  if (!Object.prototype.hasOwnProperty.call(FIXTURES, name)) return null;
  // As entradas ficam em cache para o replay consultar sempre a mesma curva.
  if (!inputsCache.has(name)) inputsCache.set(name, FIXTURES[name]());
  return deriveHeroState(overrides ? { ...inputsCache.get(name), ...overrides } : inputsCache.get(name));
}
