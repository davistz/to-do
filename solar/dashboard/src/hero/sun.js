/**
 * Posição do Sol, horários de nascer/pôr e fase da Lua.
 *
 * Fórmulas da calculadora solar da NOAA (as mesmas da planilha
 * "NOAA Solar Calculations", baseadas em Meeus). Erro típico: menos de 0,1° na
 * posição e menos de 1 minuto nos horários, de sobra para a maquete.
 *
 * Módulo puro: só matemática, sem relógio do sistema nem acesso a navegador.
 */
import { epochAt, tzOffsetMin } from "./clock.js";

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const DAY_MS = 86_400_000;
/** Zênite oficial do nascer/pôr: 90° + refração (34') + raio do disco (16'). */
const SUNRISE_ZENITH = 90.833;

const sin = (deg) => Math.sin(deg * RAD);
const cos = (deg) => Math.cos(deg * RAD);
const tan = (deg) => Math.tan(deg * RAD);
const wrap360 = (deg) => ((deg % 360) + 360) % 360;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

/** Séculos julianos desde J2000.0. */
function julianCentury(epochMs) {
  return (epochMs / DAY_MS + 2440587.5 - 2451545) / 36525;
}

/** Grandezas orbitais do Sol num instante: declinação, equação do tempo e longitude aparente. */
function solarOrbit(epochMs) {
  const t = julianCentury(epochMs);
  const meanLong = wrap360(280.46646 + t * (36000.76983 + t * 0.0003032));
  const meanAnom = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const ecc = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const centre =
    sin(meanAnom) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    sin(2 * meanAnom) * (0.019993 - 0.000101 * t) +
    sin(3 * meanAnom) * 0.000289;
  const omega = 125.04 - 1934.136 * t;
  const apparentLong = meanLong + centre - 0.00569 - 0.00478 * sin(omega);
  const meanObliq = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const obliq = meanObliq + 0.00256 * cos(omega);
  const declination = Math.asin(sin(obliq) * sin(apparentLong)) * DEG;
  const y = tan(obliq / 2) ** 2;
  const equationOfTime =
    4 *
    DEG *
    (y * sin(2 * meanLong) -
      2 * ecc * sin(meanAnom) +
      4 * ecc * y * sin(meanAnom) * cos(2 * meanLong) -
      0.5 * y * y * sin(4 * meanLong) -
      1.25 * ecc * ecc * sin(2 * meanAnom));
  return { declination, equationOfTime, apparentLong: wrap360(apparentLong) };
}

/** Correção de refração atmosférica (graus) para uma elevação geométrica. */
function refraction(el) {
  if (el > 85) return 0;
  const te = tan(el);
  if (el > 5) return (58.1 / te - 0.07 / te ** 3 + 0.000086 / te ** 5) / 3600;
  if (el > -0.575) return (1735 + el * (-518.2 + el * (103.4 + el * (-12.79 + el * 0.711)))) / 3600;
  return -20.772 / te / 3600;
}

/**
 * Onde o Sol está no céu.
 * @param {number} epochMs instante (UTC, epoch ms)
 * @param {number} lat latitude em graus (norte positivo)
 * @param {number} lon longitude em graus (leste positivo)
 * @returns {{az: number, el: number}} graus; `az` horário a partir do norte
 *   (90 = leste, 180 = sul), `el` acima do horizonte (negativo à noite).
 */
export function solarPosition(epochMs, lat, lon) {
  const { declination, equationOfTime } = solarOrbit(epochMs);
  const utcMinutes = (((epochMs % DAY_MS) + DAY_MS) % DAY_MS) / 60_000;
  const trueSolarMin = (((utcMinutes + equationOfTime + 4 * lon) % 1440) + 1440) % 1440;
  const hourAngle = trueSolarMin / 4 - 180;

  const cosZenith = clamp(sin(lat) * sin(declination) + cos(lat) * cos(declination) * cos(hourAngle), -1, 1);
  const zenith = Math.acos(cosZenith) * DEG;
  const geometricEl = 90 - zenith;

  // Azimute por atan2: estável também com o Sol quase a pino (caso desta latitude em fevereiro e outubro).
  const east = -cos(declination) * Math.sin(hourAngle * RAD);
  const north = cos(lat) * sin(declination) - sin(lat) * cos(declination) * cos(hourAngle);
  const az = wrap360(Math.atan2(east, north) * DEG);

  return { az, el: geometricEl + refraction(geometricEl) };
}

/**
 * Nascer, pôr e meio-dia solar de uma data, em minutos do relógio da usina.
 * Em latitudes polares sem nascer/pôr devolve o dia inteiro (0..1440) ou um dia
 * de duração zero no meio-dia solar; nunca devolve NaN.
 * @param {string} dateStr "YYYY-MM-DD" no fuso `tz`
 * @returns {{sunriseMin: number, sunsetMin: number, noonMin: number}}
 */
export function sunTimes(dateStr, lat, lon, tz) {
  const localNoon = epochAt(dateStr, 720, tz);
  const offsetMin = tzOffsetMin(localNoon, tz);
  const midnight = localNoon - 720 * 60_000;

  /** Minuto local do evento (-1 nascer, 0 meio-dia, +1 pôr) com a órbita avaliada em `atMs`. */
  const event = (atMs, side) => {
    const { declination, equationOfTime } = solarOrbit(atMs);
    const noon = 720 - 4 * lon - equationOfTime + offsetMin;
    if (side === 0) return noon;
    const cosHa = cos(SUNRISE_ZENITH) / (cos(lat) * cos(declination)) - tan(lat) * tan(declination);
    if (cosHa >= 1) return noon; // noite polar
    if (cosHa <= -1) return noon + side * 720; // sol da meia-noite
    return noon + side * 4 * Math.acos(cosHa) * DEG;
  };
  // Segunda passada com a órbita calculada no próprio horário do evento.
  const refine = (side) => event(midnight + event(localNoon, side) * 60_000, side);

  const noonMin = refine(0);
  return {
    sunriseMin: clamp(refine(-1), 0, 1440),
    sunsetMin: clamp(refine(1), 0, 1440),
    noonMin: clamp(noonMin, 0, 1440),
  };
}

/**
 * Fase da Lua pela elongação Lua-Sol (principais termos periódicos de Meeus).
 * @returns {number} 0..1: 0 nova, 0.25 crescente, 0.5 cheia, 0.75 minguante.
 */
export function moonPhase(epochMs) {
  const t = julianCentury(epochMs);
  const meanLong = 218.3164477 + 481267.88123421 * t;
  const elong = 297.8501921 + 445267.1114034 * t;
  const sunAnom = 357.5291092 + 35999.0502909 * t;
  const moonAnom = 134.9633964 + 477198.8675055 * t;
  const latArg = 93.272095 + 483202.0175233 * t;
  const moonLong =
    meanLong +
    6.288774 * sin(moonAnom) +
    1.274027 * sin(2 * elong - moonAnom) +
    0.658314 * sin(2 * elong) +
    0.213618 * sin(2 * moonAnom) -
    0.185116 * sin(sunAnom) -
    0.114332 * sin(2 * latArg) +
    0.058793 * sin(2 * elong - 2 * moonAnom) +
    0.057066 * sin(2 * elong - sunAnom - moonAnom) +
    0.053322 * sin(2 * elong + moonAnom) +
    0.045758 * sin(2 * elong - sunAnom) -
    0.040923 * sin(sunAnom - moonAnom) -
    0.03472 * sin(elong) -
    0.030383 * sin(sunAnom + moonAnom);
  const phase = wrap360(moonLong - solarOrbit(epochMs).apparentLong) / 360;
  return phase >= 1 ? 0 : phase;
}

/**
 * Forma de um dia de céu limpo: potência relativa (0..1) no minuto dado.
 * Modelo sen²: nasce e morre suave, pico no meio do dia.
 */
export function clearSkyShape(minute, sunriseMin, sunsetMin) {
  const span = sunsetMin - sunriseMin;
  if (!(span > 0) || !Number.isFinite(minute)) return 0;
  const x = (minute - sunriseMin) / span;
  if (x <= 0 || x >= 1) return 0;
  return Math.sin(Math.PI * x) ** 2;
}

/**
 * Parcela (0..1) da energia de um dia de céu limpo já gerada até `minute`.
 * É a integral de sen²: x − sen(2πx)/2π, com x = fração do dia claro decorrida.
 */
export function clearSkyFraction(minute, sunriseMin, sunsetMin) {
  const span = sunsetMin - sunriseMin;
  if (!(span > 0) || !Number.isFinite(minute)) return 0;
  const x = clamp((minute - sunriseMin) / span, 0, 1);
  return clamp(x - Math.sin(2 * Math.PI * x) / (2 * Math.PI), 0, 1);
}
