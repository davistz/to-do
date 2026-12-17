import assert from "node:assert/strict";
import { test } from "node:test";
import { epochAt } from "./clock.js";
import { clearSkyFraction, clearSkyShape, moonPhase, solarPosition, sunTimes } from "./sun.js";

// Centro de Barra dos Coqueiros (o mesmo ponto público usado para o clima).
const LAT = -10.905;
const LON = -37.038;
const TZ = "America/Maceio";
const at = (date, minute) => epochAt(date, minute, TZ);
const near = (actual, expected, tolerance, label) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${label ?? ""} esperado ~${expected}, veio ${actual}`);

test("meio-dia de dezembro: Sol alto (~77°) e ao SUL", () => {
  const times = sunTimes("2026-12-17", LAT, LON, TZ);
  const noon = solarPosition(at("2026-12-17", times.noonMin), LAT, LON);
  near(noon.el, 77.5, 0.6, "elevação");
  near(noon.az, 180, 1.5, "azimute");
  // Às 12:00 do relógio o Sol já passou do meridiano, ainda bem alto.
  const clockNoon = solarPosition(at("2026-12-17", 720), LAT, LON);
  near(clockNoon.el, 75, 1.5, "elevação 12:00");
  assert.ok(clockNoon.az > 180 && clockNoon.az < 230);
});

test("junho: Sol do meio-dia ao NORTE e mais baixo", () => {
  const times = sunTimes("2026-06-21", LAT, LON, TZ);
  const noon = solarPosition(at("2026-06-21", times.noonMin), LAT, LON);
  // Distância ao zênite = declinação (+23,44°) + latitude sul (10,905°).
  near(noon.el, 90 - (23.44 + 10.905), 0.6, "elevação");
  assert.ok(noon.az < 2 || noon.az > 358, `azimute ${noon.az}`);
});

test("nasce a leste-sudeste, se põe a oeste-sudoeste, noite abaixo do horizonte", () => {
  const morning = solarPosition(at("2026-12-17", 420), LAT, LON);
  const evening = solarPosition(at("2026-12-17", 990), LAT, LON);
  const night = solarPosition(at("2026-12-17", 1380), LAT, LON);
  assert.ok(morning.az > 100 && morning.az < 125 && morning.el > 20, JSON.stringify(morning));
  assert.ok(evening.az > 235 && evening.az < 260 && evening.el > 10, JSON.stringify(evening));
  assert.ok(night.el < -30, JSON.stringify(night));
});

test("sunTimes em dezembro: nasce ~05:00, se põe ~17:50, meio-dia solar ~11:24", () => {
  const { sunriseMin, sunsetMin, noonMin } = sunTimes("2026-12-17", LAT, LON, TZ);
  near(sunriseMin, 5 * 60 + 1, 4, "nascer");
  near(sunsetMin, 17 * 60 + 47, 4, "pôr");
  near(noonMin, 11 * 60 + 24, 3, "meio-dia");
  assert.ok(sunriseMin < noonMin && noonMin < sunsetMin);
  near((sunriseMin + sunsetMin) / 2, noonMin, 1, "simetria");
});

test("no nascer e no pôr o Sol está no horizonte", () => {
  for (const date of ["2026-12-17", "2026-06-21", "2026-03-20", "2026-10-22"]) {
    const { sunriseMin, sunsetMin } = sunTimes(date, LAT, LON, TZ);
    near(solarPosition(at(date, sunriseMin), LAT, LON).el, 0, 0.6, `${date} nascer`);
    near(solarPosition(at(date, sunsetMin), LAT, LON).el, 0, 0.6, `${date} pôr`);
    near(solarPosition(at(date, sunriseMin + 30), LAT, LON).el, 6.5, 2.5, `${date} +30 min`);
  }
});

test("sunTimes: ordem e duração ao longo do ano (dias mais longos no verão do sul)", () => {
  let previous = null;
  for (let month = 1; month <= 12; month += 1) {
    const date = `2026-${String(month).padStart(2, "0")}-15`;
    const t = sunTimes(date, LAT, LON, TZ);
    assert.ok(t.sunriseMin > 240 && t.sunriseMin < 400, `${date} nascer ${t.sunriseMin}`);
    assert.ok(t.sunsetMin > 990 && t.sunsetMin < 1110, `${date} pôr ${t.sunsetMin}`);
    assert.ok(t.sunriseMin < t.noonMin && t.noonMin < t.sunsetMin);
    previous = t;
  }
  assert.ok(previous);
  const day = (date) => {
    const t = sunTimes(date, LAT, LON, TZ);
    return t.sunsetMin - t.sunriseMin;
  };
  assert.ok(day("2026-12-21") > day("2026-06-21") + 60);
  near(day("2026-12-21"), 766, 6, "duração em dezembro");
});

test("posição conferida com valores publicados (hemisfério norte)", () => {
  // Nova York, solstício de junho de 2025: nascer 05:25, pôr 20:31 (EDT).
  const nyc = sunTimes("2025-06-21", 40.7128, -74.006, "America/New_York");
  near(nyc.sunriseMin, 5 * 60 + 25, 2, "NYC nascer");
  near(nyc.sunsetMin, 20 * 60 + 31, 2, "NYC pôr");
  // Greenwich no equinócio: meio-dia solar com o Sol a 90° − latitude.
  const greenwich = solarPosition(Date.UTC(2024, 2, 20, 12, 7, 30), 51.4779, 0);
  near(greenwich.el, 38.6, 0.4, "Greenwich elevação");
  near(greenwich.az, 180, 1, "Greenwich azimute");
});

test("latitudes polares não devolvem NaN", () => {
  const summer = sunTimes("2026-06-21", 78.2, 15.6, "Arctic/Longyearbyen");
  const winter = sunTimes("2026-12-21", 78.2, 15.6, "Arctic/Longyearbyen");
  for (const t of [summer, winter]) {
    for (const value of Object.values(t)) assert.ok(Number.isFinite(value) && value >= 0 && value <= 1440);
  }
  assert.ok(summer.sunsetMin - summer.sunriseMin > 1200);
  assert.equal(winter.sunsetMin - winter.sunriseMin, 0);
});

test("solarPosition sempre finita e dentro das faixas", () => {
  for (let hour = 0; hour < 24 * 366; hour += 7) {
    const { az, el } = solarPosition(Date.UTC(2026, 0, 1) + hour * 3_600_000, LAT, LON);
    assert.ok(Number.isFinite(az) && az >= 0 && az < 360, `az ${az}`);
    assert.ok(Number.isFinite(el) && el >= -90 && el <= 90.01, `el ${el}`);
  }
});

test("moonPhase: faixa 0..1 e luas conhecidas", () => {
  for (let day = 0; day < 400; day += 1) {
    const phase = moonPhase(Date.UTC(2026, 0, 1) + day * 86_400_000 + 12_345_678);
    assert.ok(phase >= 0 && phase < 1, `fase ${phase}`);
  }
  // Datas de almanaque (UTC).
  const cyclic = (phase, target) => Math.abs(((phase - target + 1.5) % 1) - 0.5);
  assert.ok(cyclic(moonPhase(Date.UTC(2000, 0, 6, 18, 14)), 0) < 0.004, "nova de 06/01/2000");
  assert.ok(cyclic(moonPhase(Date.UTC(2024, 11, 15, 9, 2)), 0.5) < 0.004, "cheia de 15/12/2024");
  assert.ok(cyclic(moonPhase(Date.UTC(2025, 0, 13, 22, 27)), 0.5) < 0.004, "cheia de 13/01/2025");
  assert.ok(cyclic(moonPhase(Date.UTC(2025, 0, 29, 12, 36)), 0) < 0.004, "nova de 29/01/2025");
  assert.ok(cyclic(moonPhase(Date.UTC(2025, 1, 5, 8, 2)), 0.25) < 0.004, "crescente de 05/02/2025");
  assert.ok(cyclic(moonPhase(Date.UTC(2026, 11, 24, 1, 28)), 0.5) < 0.004, "cheia de 24/12/2026");
});

test("moonPhase cresce ao longo do ciclo", () => {
  const start = Date.UTC(2026, 11, 10);
  let previous = moonPhase(start);
  let wraps = 0;
  for (let hour = 6; hour < 24 * 29; hour += 6) {
    const phase = moonPhase(start + hour * 3_600_000);
    if (phase < previous) wraps += 1;
    previous = phase;
  }
  assert.ok(wraps <= 1, `a fase voltou ${wraps} vezes num ciclo`);
});

test("clearSkyFraction: 0 antes do nascer, 1 depois do pôr, metade ao meio-dia, monotônica", () => {
  const rise = 301;
  const set = 1067;
  assert.equal(clearSkyFraction(0, rise, set), 0);
  assert.equal(clearSkyFraction(rise, rise, set), 0);
  assert.equal(clearSkyFraction(set, rise, set), 1);
  assert.equal(clearSkyFraction(1439, rise, set), 1);
  near(clearSkyFraction((rise + set) / 2, rise, set), 0.5, 1e-9);
  let previous = 0;
  for (let minute = 0; minute <= 1440; minute += 3) {
    const value = clearSkyFraction(minute, rise, set);
    assert.ok(value >= previous - 1e-12 && value >= 0 && value <= 1);
    previous = value;
  }
  // Simetria: o que falta à tarde é o que já veio de manhã.
  near(clearSkyFraction(rise + 200, rise, set) + clearSkyFraction(set - 200, rise, set), 1, 1e-9);
  // Entradas ruins não viram NaN.
  assert.equal(clearSkyFraction(NaN, rise, set), 0);
  assert.equal(clearSkyFraction(600, 700, 700), 0);
  assert.equal(clearSkyFraction(600, NaN, NaN), 0);
});

test("clearSkyShape é a derivada de clearSkyFraction (integral bate)", () => {
  const rise = 301;
  const set = 1067;
  assert.equal(clearSkyShape(rise - 1, rise, set), 0);
  assert.equal(clearSkyShape(set + 1, rise, set), 0);
  near(clearSkyShape((rise + set) / 2, rise, set), 1, 1e-12);
  let integral = 0;
  for (let minute = rise; minute < 800; minute += 1) integral += clearSkyShape(minute + 0.5, rise, set);
  near(integral / ((set - rise) / 2), clearSkyFraction(800, rise, set), 1e-4);
});
