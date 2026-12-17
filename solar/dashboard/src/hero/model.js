/**
 * Modelo do herói 3D: transforma os dados que o painel já busca (visão geral,
 * curva do dia, histórico diário, clima) no `HeroState`, o único objeto que a
 * cena enxerga. Também guarda as regras de texto (manchete) e as curvas da
 * faixa "montanha do dia".
 *
 * Honestidade: só a geração é conhecida. Reais são energia × tarifa. Quando um
 * dado falta, o campo fica null ou zero; nada é inventado.
 *
 * Módulo puro: sem three.js, sem React, sem acesso a navegador.
 */
import { SETTINGS } from "../settings.js";
import { daysBetween, daysInMonth, epochAt, localParts, nowMs as clockNowMs, parseIsoInstant } from "./clock.js";
import { clearSkyFraction, clearSkyShape, moonPhase, solarPosition, sunTimes } from "./sun.js";

export const STATUSES = ["generating", "idle", "collector_down", "no_data"];

/** Dias completos necessários para falar em "dia normal". */
export const MIN_TYPICAL_DAYS = 7;
/** Janela do "dia normal": os dias completos do último mês. */
const TYPICAL_WINDOW_DAYS = 31;
/** Depois da última amostra, a potência vale por este tempo (minutos) no replay. */
const HOLD_MIN = 15;
/** Margem para considerar "é dia" na manchete: o inversor acorda um pouco depois do nascer. */
const DAY_MARGIN_MIN = 25;
/** Faixa de tolerância do "dia normal" em relação ao ritmo esperado. */
const PACE_BAND = 0.15;
/** Abaixo disto (em reais) ainda é cedo demais para comparar com o ritmo. */
const PACE_MIN_REAIS = 0.3;

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const clamp01 = (x) => clamp(x, 0, 1);
const finite = (x) => typeof x === "number" && Number.isFinite(x);
const num = (x) => (x == null || x === "" ? NaN : Number(x));

// ---------------------------------------------------------------------------
// Clima
// ---------------------------------------------------------------------------

/** Códigos de tempo da OMM, agrupados: ícone (dia ou noite) e descrição curta. */
export function describeWeather(code, isDay) {
  const pick = (day, night, text) => ({ icon: isDay ? day : night, text });
  if (code === 0) return pick("☀️", "🌙", isDay ? "Sol" : "Céu limpo");
  if (code <= 2) return pick("🌤️", "☁️", "Sol entre nuvens");
  if (code === 3) return pick("☁️", "☁️", "Nublado");
  if (code <= 48) return pick("🌫️", "🌫️", "Neblina");
  if (code <= 67 || (code >= 80 && code <= 82)) return pick("🌧️", "🌧️", "Chuva");
  if (code >= 95) return pick("⛈️", "⛈️", "Trovoada");
  return pick("☁️", "☁️", "Nublado");
}

/** Sol do dia em três níveis, pela radiação solar acumulada (kWh/m²). */
export function sunLevelFromRadiation(kwhPerM2) {
  if (kwhPerM2 >= 5.5) return { level: 3, text: "forte" };
  if (kwhPerM2 >= 3.5) return { level: 2, text: "médio" };
  return { level: 1, text: "fraco" };
}

/**
 * Resposta do Open-Meteo -> objeto de clima do painel.
 * Mantém os campos do cartão de clima (icon, text, temperature, sun) e acrescenta
 * `code` (OMM), `isDay` e `cover` (0..1, null se a API não mandou nuvens).
 * Devolve null quando a resposta não serve.
 */
export function weatherFromOpenMeteo(data) {
  const current = data?.current;
  const code = num(current?.weather_code);
  const temperature = num(current?.temperature_2m);
  if (!finite(code) || !finite(temperature)) return null;
  const isDay = current.is_day === 1 || current.is_day === true;
  const megajoules = num(data.daily?.shortwave_radiation_sum?.[0]);
  const cover = num(current.cloud_cover);
  return {
    ...describeWeather(code, isDay),
    temperature: Math.round(temperature),
    sun: finite(megajoules) ? sunLevelFromRadiation(megajoules / 3.6) : null,
    code,
    isDay,
    cover: finite(cover) ? clamp01(cover / 100) : null,
  };
}

/** Céu neutro e agradável, usado quando não há clima: nada de chuva nem de drama. */
const NEUTRAL_SKY = Object.freeze({ known: false, cover: 0.2, rain: 0, storm: false, fog: 0, sunLevel: 2 });

/** Cobertura de nuvens típica de um código OMM, para quando `cover` não veio. */
function coverFromCode(code) {
  if (code === 0) return 0.04;
  if (code === 1) return 0.2;
  if (code === 2) return 0.5;
  if (code === 3) return 0.95;
  if (code <= 48) return 0.75;
  if (code >= 95) return 1;
  return 0.9;
}

/** Intensidade de chuva (0..1) de um código OMM. */
function rainFromCode(code) {
  switch (code) {
    case 51:
    case 56:
      return 0.2;
    case 53:
      return 0.32;
    case 55:
    case 57:
      return 0.45;
    case 61:
    case 66:
      return 0.5;
    case 63:
      return 0.72;
    case 65:
    case 67:
      return 1;
    case 80:
      return 0.5;
    case 81:
      return 0.78;
    case 82:
      return 1;
    case 95:
      return 0.85;
    case 96:
    case 99:
      return 1;
    default:
      return 0;
  }
}

/**
 * Clima do painel -> céu da cena.
 * @returns {{known: boolean, cover: number, rain: number, storm: boolean, fog: number, sunLevel: number}}
 *   cover/rain/fog em 0..1; sunLevel 1..3 (2 quando desconhecido).
 *   `known: false` (sem clima) vem com um céu neutro de tempo bom.
 */
export function skyFromWeather(weather) {
  if (!weather || typeof weather !== "object") return { ...NEUTRAL_SKY };
  const code = num(weather.code);
  const rawCover = num(weather.cover);
  if (!finite(code) && !finite(rawCover)) return { ...NEUTRAL_SKY };

  const rain = finite(code) ? rainFromCode(code) : 0;
  const storm = finite(code) && code >= 95;
  const fog = code === 45 ? 0.7 : code === 48 ? 0.85 : 0;
  let cover = finite(rawCover) ? clamp01(rawCover) : coverFromCode(code);
  // Chuva sem nuvem não existe: o código manda quando os dois discordam.
  if (rain > 0) cover = Math.max(cover, 0.7 + 0.3 * rain);
  if (storm) cover = Math.max(cover, 0.95);
  if (fog > 0) cover = Math.max(cover, 0.6);

  const level = num(weather.sun?.level);
  return {
    known: true,
    cover,
    rain,
    storm,
    fog,
    sunLevel: finite(level) ? clamp(Math.round(level), 1, 3) : NEUTRAL_SKY.sunLevel,
  };
}

// ---------------------------------------------------------------------------
// Curva do dia
// ---------------------------------------------------------------------------

const EMPTY_CURVE = Object.freeze({
  n: 0,
  minute: new Float64Array(0),
  pac: new Float64Array(0),
  cumWh: new Float64Array(0),
  maxW: 0,
  totalWh: 0,
  first: NaN,
  last: NaN,
});

const curveCache = new WeakMap();

function pointMinute(point) {
  const minute = num(point?.minute);
  if (finite(minute)) return minute;
  const match = /^(\d{1,2}):(\d{2})/.exec(point?.time ?? "");
  return match ? Number(match[1]) * 60 + Number(match[2]) : NaN;
}

/**
 * Curva pronta para consulta: minutos e watts ordenados, mais a energia
 * acumulada (Wh, trapézios). O resultado fica em cache por array de pontos,
 * porque o replay consulta a mesma curva a cada movimento do dedo.
 */
function prepareCurve(dayPoints) {
  if (!Array.isArray(dayPoints) || dayPoints.length === 0) return EMPTY_CURVE;
  const cached = curveCache.get(dayPoints);
  if (cached && cached.sourceLength === dayPoints.length) return cached;

  const rows = [];
  for (const point of dayPoints) {
    const minute = pointMinute(point);
    const pac = num(point?.pac_w);
    if (finite(minute) && finite(pac) && minute >= 0 && minute <= 1440) rows.push([minute, Math.max(0, pac)]);
  }
  rows.sort((a, b) => a[0] - b[0]);
  // Minutos repetidos: fica a última leitura.
  const unique = [];
  for (const row of rows) {
    if (unique.length && unique[unique.length - 1][0] === row[0]) unique[unique.length - 1] = row;
    else unique.push(row);
  }
  if (unique.length === 0) return EMPTY_CURVE;

  const n = unique.length;
  const minute = new Float64Array(n);
  const pac = new Float64Array(n);
  const cumWh = new Float64Array(n);
  let maxW = 0;
  for (let i = 0; i < n; i += 1) {
    minute[i] = unique[i][0];
    pac[i] = unique[i][1];
    if (pac[i] > maxW) maxW = pac[i];
    if (i > 0) cumWh[i] = cumWh[i - 1] + ((pac[i] + pac[i - 1]) / 2) * ((minute[i] - minute[i - 1]) / 60);
  }
  const curve = {
    n,
    minute,
    pac,
    cumWh,
    maxW,
    totalWh: cumWh[n - 1],
    first: minute[0],
    last: minute[n - 1],
    sourceLength: dayPoints.length,
  };
  curveCache.set(dayPoints, curve);
  return curve;
}

/** Índice da última amostra com minuto <= m (busca binária); -1 se m é anterior a todas. */
function indexAtOrBefore(curve, m) {
  let lo = 0;
  let hi = curve.n - 1;
  if (curve.n === 0 || m < curve.minute[0]) return -1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (curve.minute[mid] <= m) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

/** Potência (W) no minuto m, interpolada; zero fora do período com amostras. */
function pacAt(curve, m, hold = HOLD_MIN) {
  const i = indexAtOrBefore(curve, m);
  if (i < 0) return 0;
  if (i === curve.n - 1) return m - curve.last <= hold ? curve.pac[i] : 0;
  const span = curve.minute[i + 1] - curve.minute[i];
  const k = span > 0 ? (m - curve.minute[i]) / span : 0;
  return curve.pac[i] + (curve.pac[i + 1] - curve.pac[i]) * k;
}

/** Energia (Wh) acumulada desde a primeira amostra até o minuto m. */
function energyAt(curve, m) {
  const i = indexAtOrBefore(curve, m);
  if (i < 0) return 0;
  if (i === curve.n - 1) return curve.totalWh;
  const dt = m - curve.minute[i];
  return curve.cumWh[i] + ((curve.pac[i] + pacAt(curve, m)) / 2) * (dt / 60);
}

/**
 * Barras da faixa "montanha do dia": potência média de cada fatia de tempo,
 * como fração (0..1) da capacidade. Fatias sem amostras ficam em zero.
 * @param {Array<{minute: number, pac_w: number}>} dayPoints amostras do dia
 * @param {number} capacityW capacidade da usina; sem ela, normaliza pelo pico do próprio dia
 * @returns {Float32Array} `n` valores cobrindo de `fromMin` a `toMin`
 */
export function curveBars(dayPoints, capacityW, fromMin = 300, toMin = 1140, n = 84) {
  const count = Math.max(1, Math.floor(num(n)) || 84);
  const bars = new Float32Array(count);
  const curve = prepareCurve(dayPoints);
  if (curve.n === 0 || !(toMin > fromMin)) return bars;
  const scale = finite(capacityW) && capacityW > 0 ? capacityW : Math.max(curve.maxW, 1);
  const step = (toMin - fromMin) / count;
  for (let i = 0; i < count; i += 1) {
    const from = fromMin + i * step;
    const to = from + step;
    // Média só sobre o trecho da fatia que tem dado, para a borda do "agora" não despencar.
    const a = Math.max(from, curve.first);
    const b = Math.min(to, curve.last);
    if (b > a) bars[i] = clamp01(((energyAt(curve, b) - energyAt(curve, a)) * 60) / (b - a) / scale);
    // Amostra isolada na fatia (primeira leitura do dia): vale o próprio valor.
    else if (a === b && a >= from && a < to) bars[i] = clamp01(pacAt(curve, a) / scale);
  }
  return bars;
}

/**
 * Forma tênue de um "dia normal" para o fundo da faixa: curva de céu limpo
 * (sen²) com a mesma energia total do dia normal, como fração da capacidade.
 *
 * Aceita o próprio HeroState (usa reaisTypical, capacityW e daylight) ou um
 * objeto `{ typicalKwh, capacityW, sunriseMin, sunsetMin }`. Se o estado foi
 * derivado com outra tarifa, informe `tariff` no objeto.
 * @returns {Float32Array} `n` valores em 0..1; array vazio (length 0) quando o dia normal é desconhecido.
 */
export function typicalCurve(source, fromMin = 300, toMin = 1140, n = 84) {
  const sunriseMin = num(source?.sunriseMin ?? source?.daylight?.sunriseMin);
  const sunsetMin = num(source?.sunsetMin ?? source?.daylight?.sunsetMin);
  const capacityW = num(source?.capacityW);
  const tariff = num(source?.tariff ?? SETTINGS.tariff);
  let kwh = num(source?.typicalKwh);
  if (!finite(kwh) && source?.reaisTypical != null && tariff > 0) kwh = num(source.reaisTypical) / tariff;

  const spanH = (sunsetMin - sunriseMin) / 60;
  if (!finite(kwh) || !(kwh > 0) || !(capacityW > 0) || !(spanH > 0) || !(toMin > fromMin)) return new Float32Array(0);

  const count = Math.max(1, Math.floor(num(n)) || 84);
  // A integral de sen² ao longo do dia claro é metade da duração: daí o pico.
  const peakShare = (kwh * 1000) / (spanH / 2) / capacityW;
  const step = (toMin - fromMin) / count;
  const out = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    out[i] = clamp01(peakShare * clearSkyShape(fromMin + (i + 0.5) * step, sunriseMin, sunsetMin));
  }
  return out;
}

// ---------------------------------------------------------------------------
// HeroState
// ---------------------------------------------------------------------------

function normalizeStatus(value) {
  return STATUSES.includes(value) ? value : "no_data";
}

/** Tabela data -> kWh com as linhas diárias conhecidas (valor não nulo vence nulo). */
function dailyMap(...lists) {
  const map = new Map();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const row of list) {
      const date = typeof row?.date === "string" ? row.date.slice(0, 10) : null;
      if (!date) continue;
      const kwh = num(row.energy_kwh);
      if (finite(kwh) && kwh >= 0) map.set(date, kwh);
      else if (!map.has(date)) map.set(date, null);
    }
  }
  return map;
}

function peakFromRows(...lists) {
  let peak = 0;
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const row of list) {
      const value = num(row?.peak_pac_w);
      if (finite(value) && value > peak) peak = value;
    }
  }
  return peak;
}

/**
 * Deriva o estado que a cena desenha.
 *
 * @param {object} input
 * @param {object|null} input.overview resposta de `overview` (state, today, latest, energy, capacity_w...)
 * @param {Array<{minute:number, pac_w:number}>} [input.dayPoints] amostras do dia mostrado
 * @param {Array<{date:string, energy_kwh:number|null, peak_pac_w?:number|null}>} [input.recentDaily]
 *   últimos ~31 dias (base do "dia normal")
 * @param {Array<{date:string, energy_kwh:number|null}>} [input.monthDaily] dias do mês mostrado
 *   (pode ser a mesma lista)
 * @param {object|null} [input.weather] clima de `useWeather()`; null = desconhecido
 * @param {number} [input.tariff] R$/kWh (padrão: SETTINGS.tariff)
 * @param {{latitude:number, longitude:number, timezone:string}} [input.place] padrão: SETTINGS.place
 * @param {number} [input.nowMs] instante real (ou de ?hero_time); padrão: relógio do herói
 * @param {number|null} [input.replayMinute] minuto local do replay; null/undefined = ao vivo
 * @param {string} [input.date] opcional: dia passado a mostrar ("YYYY-MM-DD"); padrão: hoje
 * @param {string} [input.dayDate] opcional: dia a que `dayPoints` pertence; se for outro que não o
 *   dia mostrado, a curva é ignorada
 * @returns {object} HeroState (ver HERO_SPEC.md)
 */
export function deriveHeroState(input = {}) {
  const { overview = null, dayPoints, recentDaily, monthDaily, weather = null } = input ?? {};
  const place = { ...SETTINGS.place, ...(input?.place ?? {}) };
  const tz = place.timezone;
  const lat = finite(num(place.latitude)) ? Number(place.latitude) : SETTINGS.place.latitude;
  const lon = finite(num(place.longitude)) ? Number(place.longitude) : SETTINGS.place.longitude;
  const tariffIn = num(input?.tariff);
  const tariff = finite(tariffIn) && tariffIn >= 0 ? tariffIn : SETTINGS.tariff;

  const liveMs = finite(num(input?.nowMs)) ? Number(input.nowMs) : clockNowMs();
  const liveParts = localParts(liveMs, tz);
  const todayDate = liveParts.date;

  // Dia mostrado: hoje, ou um dia passado pedido pelo replay.
  const wanted = typeof input?.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? input.date : todayDate;
  const date = wanted > todayDate ? todayDate : wanted;
  const isToday = date === todayDate;
  const daylightFull = sunTimes(date, lat, lon, tz);
  const daylight = { sunriseMin: daylightFull.sunriseMin, sunsetMin: daylightFull.sunsetMin };

  const replayIn = input?.replayMinute == null ? NaN : num(input.replayMinute);
  const replaying = finite(replayIn) || !isToday;
  let minute = liveParts.minute;
  if (replaying) {
    const target = finite(replayIn) ? replayIn : daylight.sunsetMin;
    minute = clamp(target, 0, isToday ? liveParts.minute : 1439.999);
  }
  const sceneMs = replaying ? epochAt(date, minute, tz) : liveMs;

  // --- dados do dia -------------------------------------------------------
  const baseStatus = overview ? normalizeStatus(overview.state) : "no_data";
  const latest = overview?.latest ?? null;
  const daily = dailyMap(recentDaily, monthDaily);
  const curveBelongs = typeof input?.dayDate !== "string" || input.dayDate.slice(0, 10) === date;
  const curve = curveBelongs ? prepareCurve(dayPoints) : EMPTY_CURVE;
  // Os números de "hoje" da visão geral só valem se ela fala do mesmo dia do relógio.
  const overviewIsToday = overview != null && (overview.today == null || overview.today === todayDate);

  const capacityIn = num(overview?.capacity_w);
  const capacityW =
    finite(capacityIn) && capacityIn > 0
      ? capacityIn
      : Math.max(
          0,
          peakFromRows(recentDaily, monthDaily),
          overviewIsToday && finite(num(overview?.peak_today_w)) ? Number(overview.peak_today_w) : 0,
          curve.maxW
        );

  let todayKwh = null;
  if (baseStatus !== "no_data" || daily.get(todayDate) != null) {
    const fromOverview = overviewIsToday ? num(overview?.energy?.today_kwh) : NaN;
    if (finite(fromOverview) && fromOverview >= 0) todayKwh = fromOverview;
    else if (daily.get(todayDate) != null) todayKwh = daily.get(todayDate);
    else if (isToday && curve.n > 1) todayKwh = curve.totalWh / 1000;
  }
  // Coletor vivo e nenhuma energia registrada ainda (madrugada): é zero de verdade, não "desconhecido".
  if (todayKwh == null && (baseStatus === "idle" || baseStatus === "generating")) todayKwh = 0;
  const livePacW = baseStatus === "generating" && finite(num(latest?.pac_w)) ? Math.max(0, Number(latest.pac_w)) : 0;
  const liveReais = (todayKwh ?? 0) * tariff;

  // --- cena: ao vivo ou no cursor do replay --------------------------------
  let status = baseStatus;
  let pacW = livePacW;
  let reaisToday = liveReais;
  let shownKnown = todayKwh != null;

  const atNow = isToday && minute >= liveParts.minute - 0.5;
  if (replaying && !atNow) {
    const knownKwh = isToday ? todayKwh : (daily.get(date) ?? null);
    const endMinute = isToday ? liveParts.minute : 1440;
    let kwh = 0;
    pacW = 0;
    if (curve.n > 0) {
      pacW = pacAt(curve, minute);
      const scale = knownKwh != null && curve.totalWh > 0 ? knownKwh / (curve.totalWh / 1000) : 1;
      kwh = (energyAt(curve, minute) / 1000) * scale;
      // Curva vazia de energia (uma amostra só) com total conhecido: cai no formato de céu limpo.
      if (curve.totalWh <= 0 && knownKwh != null) kwh = knownKwh * shapeShare(minute, endMinute, daylight);
    } else if (knownKwh != null) {
      // Sem curva: distribui o total conhecido pelo formato de um dia de céu limpo.
      kwh = knownKwh * shapeShare(minute, endMinute, daylight);
    }
    reaisToday = kwh * tariff;
    shownKnown = knownKwh != null || curve.n > 0;

    if (baseStatus === "no_data" && curve.n === 0) status = "no_data";
    else if (isToday && baseStatus === "collector_down" && (curve.n === 0 || minute > curve.last + HOLD_MIN)) {
      status = "collector_down";
      pacW = 0;
    } else status = pacW > 0 ? "generating" : "idle";
  }
  if (status !== "generating") pacW = 0;
  const share = capacityW > 0 ? clamp01(pacW / capacityW) : 0;

  // --- dia normal e ritmo ---------------------------------------------------
  let typicalSum = 0;
  let typicalDays = 0;
  for (const [day, kwh] of daily) {
    if (kwh == null || day >= todayDate) continue;
    if (daysBetween(day, todayDate) > TYPICAL_WINDOW_DAYS) continue;
    typicalSum += kwh;
    typicalDays += 1;
  }
  const reaisTypical = typicalDays >= MIN_TYPICAL_DAYS ? (typicalSum / typicalDays) * tariff : null;
  const reaisPace =
    reaisTypical == null ? null : reaisTypical * clearSkyFraction(minute, daylight.sunriseMin, daylight.sunsetMin);

  // --- mês: uma entrada por dia do calendário ------------------------------
  const year = Number(date.slice(0, 4));
  const monthNumber = Number(date.slice(5, 7));
  const prefix = date.slice(0, 8);
  const month = [];
  for (let day = 1; day <= daysInMonth(year, monthNumber); day += 1) {
    const iso = `${prefix}${String(day).padStart(2, "0")}`;
    const future = iso > todayDate;
    let reais = null;
    if (iso === date) reais = shownKnown ? reaisToday : null;
    else if (iso === todayDate) reais = todayKwh == null ? null : liveReais;
    else if (!future && daily.get(iso) != null) reais = daily.get(iso) * tariff;
    month.push({ day, reais, today: iso === date, future });
  }

  // --- idade da última amostra ----------------------------------------------
  let sampleAgeMin = null;
  const latestMs = parseIsoInstant(latest?.ts, tz);
  if (latestMs != null) sampleAgeMin = Math.max(0, Math.round((liveMs - latestMs) / 60_000));
  else if (isToday && curve.n > 0) sampleAgeMin = Math.max(0, Math.round(liveParts.minute - curve.last));

  const sun = solarPosition(sceneMs, lat, lon);
  return {
    nowMs: sceneMs,
    live: !replaying,
    date,
    minute,
    sun: { az: sun.az, el: sun.el },
    moon: { phase: moonPhase(sceneMs) },
    daylight,
    status,
    demo: Boolean(overview?.demo),
    share,
    pacW,
    capacityW,
    reaisToday,
    reaisTypical,
    reaisPace,
    month,
    sky: skyFromWeather(weather),
    sampleAgeMin,
    intro: 0,
  };
}

/** Parcela do total do dia já gerada no minuto, pelo formato de céu limpo, fechando em 1 no fim conhecido. */
function shapeShare(minute, endMinute, daylight) {
  const end = clearSkyFraction(endMinute, daylight.sunriseMin, daylight.sunsetMin);
  if (!(end > 0)) return minute >= endMinute ? 1 : 0;
  return clamp01(clearSkyFraction(minute, daylight.sunriseMin, daylight.sunsetMin) / end);
}

/** Estado no minuto `minute` do replay, com as mesmas entradas de `deriveHeroState`. */
export function stateAtMinute(inputs, minute) {
  return deriveHeroState({ ...inputs, replayMinute: minute });
}

// ---------------------------------------------------------------------------
// Texto
// ---------------------------------------------------------------------------

/** É hora de as placas estarem trabalhando? Usa o relógio da usina que já vem no estado. */
function isWorkingDaylight(state) {
  const minute = num(state?.minute);
  if (!finite(minute)) return true;
  const sunrise = num(state?.daylight?.sunriseMin);
  const sunset = num(state?.daylight?.sunsetMin);
  if (finite(sunrise) && finite(sunset) && sunset > sunrise) {
    return minute >= sunrise + DAY_MARGIN_MIN && minute < sunset - DAY_MARGIN_MIN;
  }
  return minute >= 300 && minute < 1080;
}

/**
 * Ícone e frase que resumem o momento, sem números técnicos.
 * Ao vivo fala no presente; no replay (live=false) fala do horário mostrado.
 * @returns {{icon: string, title: string, tone: 'good'|'neutral'|'critical'}}
 */
export function headlineFor(state) {
  const status = state?.status;
  const live = state?.live !== false;
  if (status === "collector_down") return { icon: "⚠️", title: "Sem notícias do inversor", tone: "critical" };
  if (status === "no_data" || !STATUSES.includes(status)) {
    return { icon: "⏳", title: "Aguardando a primeira leitura", tone: "neutral" };
  }
  if (status === "idle") {
    if (!isWorkingDaylight(state)) return { icon: "🌙", title: "Placas descansando", tone: "neutral" };
    return { icon: "☁️", title: live ? "Sem geração neste momento" : "Sem geração neste horário", tone: "neutral" };
  }
  const share = num(state.share);
  const when = live ? "agora" : "neste horário";
  if (share >= 0.6) return { icon: "☀️", title: `Gerando muita energia ${when}`, tone: "good" };
  if (share >= 0.2) return { icon: "🌤️", title: `Gerando energia ${when}`, tone: "good" };
  return { icon: "⛅", title: `Gerando pouca energia ${when}`, tone: "good" };
}

/**
 * Compara o que já foi economizado com o ritmo de um dia normal (±15%).
 * @returns {'above'|'normal'|'below'|null} null quando não dá para comparar
 *   (sem histórico, coletor parado, sem dados ou cedo demais no dia).
 */
export function paceVerdict(state) {
  if (!state || state.status === "collector_down" || state.status === "no_data") return null;
  const pace = num(state.reaisPace);
  const today = num(state.reaisToday);
  if (!finite(pace) || !finite(today) || pace < PACE_MIN_REAIS) return null;
  if (today > pace * (1 + PACE_BAND)) return "above";
  if (today < pace * (1 - PACE_BAND)) return "below";
  return "normal";
}
