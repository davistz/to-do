import assert from "node:assert/strict";
import { test } from "node:test";
import { SETTINGS } from "../settings.js";
import { epochAt } from "./clock.js";
import { FIXTURES } from "./fixtures.js";
import {
  MIN_TYPICAL_DAYS,
  STATUSES,
  curveBars,
  deriveHeroState,
  describeWeather,
  headlineFor,
  paceVerdict,
  skyFromWeather,
  stateAtMinute,
  sunLevelFromRadiation,
  typicalCurve,
  weatherFromOpenMeteo,
} from "./model.js";

const TZ = SETTINGS.place.timezone;
const near = (actual, expected, tolerance, label) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${label ?? ""} esperado ~${expected}, veio ${actual}`);

/** Curva triangular simples: 0 W às 06:00, pico ao meio-dia, 0 W às 18:00. */
function triangle(peakW = 2000, step = 5, until = 1080) {
  const points = [];
  for (let minute = 360; minute <= until; minute += step) {
    points.push({ minute, pac_w: peakW * (1 - Math.abs(minute - 720) / 360) });
  }
  return points;
}

function overviewAt(date, minute, extra = {}) {
  return {
    state: "generating",
    today: date,
    latest: { ts: `${date}T11:25:00-03:00`, pac_w: 1500 },
    energy: { today_kwh: 6, month_kwh: 100, total_kwh: 500 },
    peak_today_w: 2000,
    capacity_w: 3000,
    collector: { last_run_at: `${date}T11:28:00-03:00`, ok: true, error: null },
    ...extra,
  };
}

const pastDays = (today, count, kwh = 12) =>
  Array.from({ length: count }, (_, i) => {
    const date = new Date(Date.parse(`${today}T12:00:00Z`) - (count - i) * 86_400_000).toISOString().slice(0, 10);
    return { date, energy_kwh: typeof kwh === "function" ? kwh(i) : kwh, peak_pac_w: 2500 };
  });

// --------------------------------------------------------------------------- clima

test("skyFromWeather: sem clima devolve céu neutro e known=false", () => {
  for (const nothing of [null, undefined, "sol", 7, {}, { text: "Sol", temperature: 30 }]) {
    const sky = skyFromWeather(nothing);
    assert.deepEqual(sky, { known: false, cover: 0.2, rain: 0, storm: false, fog: 0, sunLevel: 2 });
  }
  // Cada chamada devolve um objeto novo (a cena pode guardar e alterar).
  assert.notEqual(skyFromWeather(null), skyFromWeather(null));
});

test("skyFromWeather: códigos da OMM viram nuvens, chuva, trovoada e neblina", () => {
  const sky = (code, extra = {}) => skyFromWeather({ code, isDay: true, cover: null, sun: null, ...extra });
  assert.deepEqual(sky(0), { known: true, cover: 0.04, rain: 0, storm: false, fog: 0, sunLevel: 2 });
  assert.ok(sky(1).cover < sky(2).cover && sky(2).cover < sky(3).cover);
  assert.ok(sky(45).fog > 0.5 && sky(48).fog > sky(45).fog && sky(45).rain === 0);
  assert.ok(sky(51).rain > 0 && sky(51).rain < sky(63).rain && sky(63).rain < sky(65).rain);
  assert.equal(sky(65).rain, 1);
  assert.ok(sky(80).rain > 0 && sky(82).rain === 1);
  assert.equal(sky(95).storm, true);
  assert.equal(sky(99).storm, true);
  assert.equal(sky(63).storm, false);
  assert.ok(sky(95).rain >= 0.8 && sky(95).cover >= 0.95);
  // Chuva com "céu limpo" informado: o código vence.
  assert.ok(sky(63, { cover: 0.1 }).cover >= 0.9);
  // A cobertura medida vale quando não há chuva.
  assert.equal(sky(2, { cover: 0.37 }).cover, 0.37);
  assert.equal(sky(1, { cover: 7 }).cover, 1);
  assert.equal(sky(1, { cover: -3 }).cover, 0);
  assert.equal(sky(0, { sun: { level: 3, text: "forte" } }).sunLevel, 3);
  assert.equal(sky(0, { sun: { level: 99 } }).sunLevel, 3);
  assert.equal(sky(0, { sun: { level: "x" } }).sunLevel, 2);
});

test("skyFromWeather: todo código de 0 a 99 dá valores dentro das faixas", () => {
  for (let code = 0; code <= 99; code += 1) {
    const sky = skyFromWeather({ code });
    assert.equal(sky.known, true);
    for (const key of ["cover", "rain", "fog"]) {
      assert.ok(Number.isFinite(sky[key]) && sky[key] >= 0 && sky[key] <= 1, `${code} ${key}=${sky[key]}`);
    }
    assert.equal(typeof sky.storm, "boolean");
    assert.ok([1, 2, 3].includes(sky.sunLevel));
  }
});

test("weatherFromOpenMeteo: mantém os campos do cartão e acrescenta code, isDay e cover", () => {
  const weather = weatherFromOpenMeteo({
    current: { temperature_2m: 30.6, weather_code: 2, is_day: 1, cloud_cover: 43 },
    daily: { shortwave_radiation_sum: [21.6] },
  });
  assert.deepEqual(weather, {
    icon: "🌤️",
    text: "Sol entre nuvens",
    temperature: 31,
    sun: { level: 3, text: "forte" },
    code: 2,
    isDay: true,
    cover: 0.43,
  });
  const night = weatherFromOpenMeteo({ current: { temperature_2m: 26, weather_code: 0, is_day: 0 } });
  assert.equal(night.icon, "🌙");
  assert.equal(night.text, "Céu limpo");
  assert.equal(night.isDay, false);
  assert.equal(night.sun, null);
  assert.equal(night.cover, null);
  assert.equal(skyFromWeather(night).known, true);
  for (const bad of [null, undefined, {}, { current: {} }, { current: { weather_code: 1 } }, "x"]) {
    assert.equal(weatherFromOpenMeteo(bad), null);
  }
});

test("describeWeather e sunLevelFromRadiation preservam o texto do cartão de clima", () => {
  assert.deepEqual(describeWeather(0, true), { icon: "☀️", text: "Sol" });
  assert.deepEqual(describeWeather(3, true), { icon: "☁️", text: "Nublado" });
  assert.deepEqual(describeWeather(45, true), { icon: "🌫️", text: "Neblina" });
  assert.deepEqual(describeWeather(63, false), { icon: "🌧️", text: "Chuva" });
  assert.deepEqual(describeWeather(81, true), { icon: "🌧️", text: "Chuva" });
  assert.deepEqual(describeWeather(95, true), { icon: "⛈️", text: "Trovoada" });
  assert.deepEqual(sunLevelFromRadiation(6), { level: 3, text: "forte" });
  assert.deepEqual(sunLevelFromRadiation(4), { level: 2, text: "médio" });
  assert.deepEqual(sunLevelFromRadiation(1), { level: 1, text: "fraco" });
});

// --------------------------------------------------------------------------- estado

test("deriveHeroState sem nada: no_data, tudo finito, mês completo", () => {
  const nowMs = epochAt("2026-12-17", 600, TZ);
  for (const input of [{ nowMs }, { nowMs, overview: null, weather: null, dayPoints: null, recentDaily: "x" }]) {
    const state = deriveHeroState(input);
    assert.equal(state.status, "no_data");
    assert.equal(state.live, true);
    assert.equal(state.date, "2026-12-17");
    assert.equal(state.minute, 600);
    assert.equal(state.share, 0);
    assert.equal(state.pacW, 0);
    assert.equal(state.capacityW, 0);
    assert.equal(state.reaisToday, 0);
    assert.equal(state.reaisTypical, null);
    assert.equal(state.reaisPace, null);
    assert.equal(state.sampleAgeMin, null);
    assert.equal(state.sky.known, false);
    assert.equal(state.month.length, 31);
    assert.ok(state.month.every((entry) => entry.reais === null));
  }
  // Sem argumento nenhum também não quebra (usa o relógio do herói).
  assert.equal(deriveHeroState().status, "no_data");
});

test("ao vivo: share, reais e idade da amostra vêm da visão geral", () => {
  const date = "2026-12-17";
  const state = deriveHeroState({
    overview: overviewAt(date, 690),
    dayPoints: triangle(2000, 5, 685),
    recentDaily: pastDays(date, 10, 12),
    nowMs: epochAt(date, 690, TZ),
    tariff: 0.5,
  });
  assert.equal(state.status, "generating");
  assert.equal(state.live, true);
  assert.equal(state.pacW, 1500);
  assert.equal(state.capacityW, 3000);
  assert.equal(state.share, 0.5);
  assert.equal(state.reaisToday, 3);
  assert.equal(state.reaisTypical, 6);
  assert.ok(state.reaisPace > 0 && state.reaisPace < 6);
  assert.equal(state.sampleAgeMin, 5);
  assert.equal(state.demo, false);
  assert.equal(state.intro, 0);
  assert.equal(state.nowMs, epochAt(date, 690, TZ));
});

test("tarifa e lugar padrão vêm de SETTINGS", () => {
  const date = "2026-12-17";
  const state = deriveHeroState({ overview: overviewAt(date, 690), nowMs: epochAt(date, 690, TZ) });
  near(state.reaisToday, 6 * SETTINGS.tariff, 1e-9);
  near(state.daylight.sunriseMin, 301, 4);
  near(state.daylight.sunsetMin, 1067, 4);
});

test("idle e collector_down nunca mostram potência; moedas já ganhas ficam", () => {
  const date = "2026-12-17";
  for (const status of ["idle", "collector_down"]) {
    const state = deriveHeroState({
      overview: overviewAt(date, 690, { state: status }),
      nowMs: epochAt(date, 690, TZ),
      tariff: 1,
    });
    assert.equal(state.status, status);
    assert.equal(state.pacW, 0);
    assert.equal(state.share, 0);
    assert.equal(state.reaisToday, 6);
  }
});

test("estado desconhecido vira no_data; share nunca passa de 1", () => {
  const date = "2026-12-17";
  const nowMs = epochAt(date, 690, TZ);
  assert.equal(deriveHeroState({ overview: overviewAt(date, 690, { state: "???" }), nowMs }).status, "no_data");
  const over = deriveHeroState({
    overview: overviewAt(date, 690, { latest: { ts: `${date}T11:25:00-03:00`, pac_w: 9999 } }),
    nowMs,
  });
  assert.equal(over.share, 1);
  const negative = deriveHeroState({
    overview: overviewAt(date, 690, { latest: { ts: `${date}T11:25:00-03:00`, pac_w: -50 } }),
    nowMs,
  });
  assert.equal(negative.share, 0);
});

test("sem capacity_w a capacidade vem do maior pico conhecido", () => {
  const date = "2026-12-17";
  const state = deriveHeroState({
    overview: overviewAt(date, 690, { capacity_w: null, peak_today_w: 1800 }),
    recentDaily: pastDays(date, 3, 10),
    nowMs: epochAt(date, 690, TZ),
  });
  assert.equal(state.capacityW, 2500);
  assert.equal(state.share, 0.6);
});

test("reaisTypical: null com menos de 7 dias completos; hoje e nulos não contam", () => {
  const date = "2026-12-17";
  const nowMs = epochAt(date, 690, TZ);
  const todayRow = { date, energy_kwh: 99, peak_pac_w: 2000 };
  const derive = (rows) => deriveHeroState({ overview: overviewAt(date, 690), recentDaily: rows, nowMs, tariff: 1 });

  assert.equal(MIN_TYPICAL_DAYS, 7);
  assert.equal(derive([]).reaisTypical, null);
  assert.equal(derive([...pastDays(date, 6, 10), todayRow]).reaisTypical, null);
  assert.equal(derive([...pastDays(date, 6, 10), todayRow]).reaisPace, null);
  assert.equal(derive([...pastDays(date, 7, 10), todayRow]).reaisTypical, 10);
  // Dez dias, quatro sem leitura: sobram seis.
  const holes = pastDays(date, 10, (i) => (i < 4 ? null : 10));
  assert.equal(derive([...holes, todayRow]).reaisTypical, null);
  // Média de verdade, e o dia de hoje (99) fica de fora.
  const mixed = pastDays(date, 8, (i) => (i % 2 ? 8 : 12));
  assert.equal(derive([...mixed, todayRow]).reaisTypical, 10);
  // Só o último mês entra: linhas mais antigas são ignoradas.
  const old = pastDays(date, 90, (i) => (i < 59 ? 2 : 10));
  assert.equal(derive(old).reaisTypical, 10);
  // Mesma data nas duas listas não conta em dobro.
  const week = pastDays(date, 7, 10);
  const both = deriveHeroState({ overview: overviewAt(date, 690), recentDaily: week, monthDaily: week, nowMs, tariff: 1 });
  assert.equal(both.reaisTypical, 10);
});

test("mês: uma entrada por dia do calendário, futuro vazio, hoje marcado, falhas nulas", () => {
  const date = "2026-02-10";
  const rows = pastDays(date, 9, (i) => (i === 3 ? null : 10 + i));
  const state = deriveHeroState({
    overview: overviewAt(date, 690, { latest: { ts: `${date}T11:25:00-03:00`, pac_w: 100 } }),
    recentDaily: rows,
    monthDaily: rows,
    nowMs: epochAt(date, 690, TZ),
    tariff: 1,
  });
  assert.equal(state.month.length, 28);
  assert.deepEqual(
    state.month.map((entry) => entry.day),
    Array.from({ length: 28 }, (_, i) => i + 1)
  );
  assert.deepEqual(state.month[9], { day: 10, reais: 6, today: true, future: false });
  assert.equal(state.month.filter((entry) => entry.today).length, 1);
  assert.ok(state.month.slice(10).every((entry) => entry.future && entry.reais === null && !entry.today));
  assert.ok(state.month.slice(0, 10).every((entry) => !entry.future));
  // 01/02 é o primeiro dos nove dias anteriores (i = 0); 04/02 (i = 3) ficou sem leitura.
  assert.equal(state.month[0].reais, 10);
  assert.equal(state.month[3].reais, null);
  assert.equal(state.month[8].reais, 18);
  assert.equal(deriveHeroState({ nowMs: epochAt("2028-02-10", 600, TZ) }).month.length, 29);
});

test("visão geral de outro dia não empresta a energia de hoje", () => {
  // Relógio em 17/12, visão geral ainda falando do dia 16 (virada do dia ou hero_time).
  const state = deriveHeroState({
    overview: overviewAt("2026-12-16", 690, { state: "idle" }),
    recentDaily: [{ date: "2026-12-16", energy_kwh: 15, peak_pac_w: 2600 }],
    nowMs: epochAt("2026-12-17", 10, TZ),
    tariff: 1,
  });
  assert.equal(state.date, "2026-12-17");
  assert.equal(state.reaisToday, 0);
  assert.equal(state.month[15].reais, 15);
  assert.equal(state.month[16].reais, 0);
});

test("latest.ts sem deslocamento (demonstração) é lido no fuso da usina", () => {
  const date = "2026-12-17";
  const state = deriveHeroState({
    overview: overviewAt(date, 690, { latest: { ts: `${date}T11:20:00`, pac_w: 900 }, demo: true }),
    nowMs: epochAt(date, 690, TZ),
  });
  assert.equal(state.sampleAgeMin, 10);
  assert.equal(state.demo, true);
});

// --------------------------------------------------------------------------- replay

test("replay: live=false, hora da cena no cursor, potência interpolada", () => {
  const date = "2026-12-17";
  const input = {
    overview: overviewAt(date, 900, { energy: { today_kwh: 9 } }),
    dayPoints: triangle(2000, 5, 895),
    nowMs: epochAt(date, 900, TZ),
    tariff: 1,
  };
  const state = stateAtMinute(input, 542.5);
  assert.equal(state.live, false);
  assert.equal(state.minute, 542.5);
  assert.equal(state.date, date);
  assert.equal(state.nowMs, epochAt(date, 542.5, TZ));
  assert.equal(state.status, "generating");
  near(state.pacW, 2000 * (1 - (720 - 542.5) / 360), 1e-6);
  near(state.share, state.pacW / 3000, 1e-9);
  // O Sol do replay é o daquela hora, não o de agora.
  assert.ok(state.sun.az < 180 && state.sun.el > 40);
  // Antes da primeira amostra: nada gerando e nada no bolso.
  const early = stateAtMinute(input, 330);
  assert.equal(early.status, "idle");
  assert.equal(early.reaisToday, 0);
  assert.equal(early.share, 0);
});

test("replay: reais crescem sem nunca voltar e fecham no total do dia", () => {
  const date = "2026-12-17";
  const points = triangle(2000, 5, 1080);
  // Integral exata da curva: 12 kWh. O medidor diz 12,6: a curva é escalada para fechar nele.
  const input = {
    overview: overviewAt(date, 1260, { state: "idle", energy: { today_kwh: 12.6 } }),
    dayPoints: points,
    nowMs: epochAt(date, 1260, TZ),
    tariff: 1,
  };
  let previous = -1;
  for (let minute = 0; minute <= 1260; minute += 2.5) {
    const state = stateAtMinute(input, minute);
    assert.ok(Number.isFinite(state.reaisToday));
    assert.ok(state.reaisToday >= previous - 1e-9, `voltou em ${minute}: ${state.reaisToday} < ${previous}`);
    previous = state.reaisToday;
  }
  near(previous, 12.6, 1e-9, "fim do dia");
  near(stateAtMinute(input, 720).reaisToday, 6.3, 1e-6, "meio-dia");
  near(stateAtMinute(input, 1100).reaisToday, 12.6, 1e-9, "depois da última amostra");
  // Sem total conhecido vale a integral pura.
  const raw = stateAtMinute({ ...input, overview: overviewAt(date, 1260, { state: "idle", energy: {} }) }, 720);
  near(raw.reaisToday, 6, 1e-6);
});

test("replay no fim do cursor coincide com o estado ao vivo", () => {
  const date = "2026-12-17";
  const input = {
    overview: overviewAt(date, 690),
    dayPoints: triangle(2000, 5, 685),
    recentDaily: pastDays(date, 10, 12),
    nowMs: epochAt(date, 690, TZ),
  };
  const live = deriveHeroState(input);
  for (const minute of [690, 5000]) {
    const end = stateAtMinute(input, minute);
    assert.equal(end.live, false);
    assert.equal(end.minute, 690);
    assert.equal(end.status, live.status);
    assert.equal(end.share, live.share);
    assert.equal(end.reaisToday, live.reaisToday);
  }
  // Um pouco antes do fim a potência ainda é a da última amostra (sem buraco até "agora").
  const justBefore = stateAtMinute(input, 688);
  assert.equal(justBefore.status, "generating");
  near(justBefore.pacW, input.dayPoints.at(-1).pac_w, 1e-9);
  // Cursor negativo ou lixo não quebra.
  assert.equal(stateAtMinute(input, -50).minute, 0);
  assert.equal(stateAtMinute(input, NaN).live, true);
  assert.equal(stateAtMinute(input, "abc").live, true);
  assert.equal(stateAtMinute(input, null).live, true);
});

test("replay com coletor parado: cinza só depois da última amostra", () => {
  const date = "2026-12-17";
  const input = {
    overview: overviewAt(date, 800, { state: "collector_down", energy: { today_kwh: 4 } }),
    dayPoints: triangle(2000, 5, 640),
    nowMs: epochAt(date, 800, TZ),
    tariff: 1,
  };
  assert.equal(stateAtMinute(input, 600).status, "generating");
  assert.equal(stateAtMinute(input, 700).status, "collector_down");
  assert.equal(stateAtMinute(input, 700).share, 0);
  near(stateAtMinute(input, 700).reaisToday, 4, 1e-9);
  assert.equal(stateAtMinute(input, 800).status, "collector_down");
});

test("replay sem curva: distribui o total conhecido pelo formato de céu limpo", () => {
  const date = "2026-12-17";
  const input = {
    overview: overviewAt(date, 1200, { state: "idle", energy: { today_kwh: 10 } }),
    dayPoints: [],
    nowMs: epochAt(date, 1200, TZ),
    tariff: 1,
  };
  let previous = -1;
  for (let minute = 0; minute <= 1200; minute += 10) {
    const value = stateAtMinute(input, minute).reaisToday;
    assert.ok(value >= previous - 1e-9);
    previous = value;
  }
  near(previous, 10, 1e-9);
  near(stateAtMinute(input, 684).reaisToday, 5, 0.1);
});

test("dia passado: mostra o dia pedido, fechado no total daquele dia", () => {
  const today = "2026-12-17";
  const shown = "2026-12-15";
  const rows = [...pastDays(today, 9, 11), { date: today, energy_kwh: 3, peak_pac_w: 2000 }];
  const input = {
    overview: overviewAt(today, 690, { energy: { today_kwh: 3 } }),
    dayPoints: triangle(2000, 5, 1080),
    recentDaily: rows,
    nowMs: epochAt(today, 690, TZ),
    tariff: 1,
    date: shown,
  };
  const end = deriveHeroState(input);
  assert.equal(end.live, false);
  assert.equal(end.date, shown);
  near(end.minute, end.daylight.sunsetMin, 1e-9);
  const late = stateAtMinute(input, 1200);
  near(late.reaisToday, 11, 1e-9);
  assert.equal(late.status, "idle");
  assert.deepEqual(late.month[14], { day: 15, reais: late.reaisToday, today: true, future: false });
  assert.deepEqual(late.month[16], { day: 17, reais: 3, today: false, future: false });
  assert.equal(late.month[17].future, true);
  // A curva é de outro dia: ignorada, vale só o total.
  const other = stateAtMinute({ ...input, dayDate: today }, 720);
  assert.equal(other.share, 0);
  assert.ok(other.reaisToday > 0 && other.reaisToday < 11);
  // Data futura cai em hoje.
  assert.equal(deriveHeroState({ ...input, date: "2027-01-05" }).date, today);
});

// --------------------------------------------------------------------------- curvas da faixa

test("curveBars: tamanho, faixa 0..1 e forma da curva", () => {
  const bars = curveBars(triangle(3000), 3000);
  assert.ok(bars instanceof Float32Array);
  assert.equal(bars.length, 84);
  for (const value of bars) assert.ok(value >= 0 && value <= 1);
  // 05:00-06:00 sem amostras; pico perto do meio-dia (barra 42 cobre 12:00-12:10).
  assert.equal(bars[0], 0);
  assert.equal(bars[5], 0);
  near(bars[41], 1 - 5 / 360, 0.002, "barra antes do pico");
  near(bars[42], 1 - 5 / 360, 0.002, "barra depois do pico");
  assert.ok(bars[20] < bars[30] && bars[30] < bars[41]);
  assert.equal(bars[83], 0);
  // Capacidade diferente muda a escala.
  near(curveBars(triangle(1500), 3000)[41], 0.5 * (1 - 5 / 360), 0.002);
  // Parâmetros próprios.
  const custom = curveBars(triangle(3000), 3000, 360, 1080, 12);
  assert.equal(custom.length, 12);
  near(custom[5], 1 - 30 / 360, 0.002);
});

test("curveBars: a barra do 'agora' não despenca e entradas ruins viram zeros", () => {
  const partial = curveBars(triangle(3000, 5, 685), 3000);
  // 11:20-11:30 só tem dado até 11:25: a média é sobre o trecho com dado.
  assert.ok(partial[38] > partial[37] * 0.98, `${partial[38]} vs ${partial[37]}`);
  assert.equal(partial[39], 0);
  for (const bad of [null, undefined, [], "x", [{}], [{ minute: "a", pac_w: 1 }]]) {
    const bars = curveBars(bad, 3000);
    assert.equal(bars.length, 84);
    assert.ok(bars.every((value) => value === 0));
  }
  // Uma amostra só (primeira leitura do dia): uma barra, na fatia dela.
  const single = curveBars([{ minute: 547, pac_w: 1500 }], 3000);
  assert.equal(single[24], 0.5);
  assert.equal(single.filter((value) => value > 0).length, 1);
  // Sem capacidade: normaliza pelo pico do próprio dia.
  const selfScaled = curveBars(triangle(800), null);
  assert.ok(Math.max(...selfScaled) > 0.95 && Math.max(...selfScaled) <= 1);
  // Pontos fora de ordem, repetidos ou com "time" em vez de "minute" são aceitos.
  const messy = [
    { time: "12:00", pac_w: 3000 },
    { minute: 360, pac_w: 0 },
    { minute: 1080, pac_w: 0 },
    { minute: 720, pac_w: 1500 },
    { minute: 720, pac_w: 3000 },
  ];
  near(curveBars(messy, 3000)[41], 1 - 5 / 360, 0.002);
});

test("typicalCurve: forma de céu limpo com a energia do dia normal", () => {
  const source = { typicalKwh: 14, capacityW: 3000, sunriseMin: 301, sunsetMin: 1067 };
  const curve = typicalCurve(source);
  assert.ok(curve instanceof Float32Array);
  assert.equal(curve.length, 84);
  for (const value of curve) assert.ok(value >= 0 && value <= 1);
  // 05:00-05:10 pega os primeiros minutos de Sol: quase nada. Depois do pôr, nada.
  assert.ok(curve[0] < 0.001);
  assert.equal(curve[83], 0);
  assert.ok(curve[38] > 0.7 && curve[38] === Math.max(...curve));
  // A área debaixo da curva devolve os 14 kWh.
  const kwh = (curve.reduce((sum, value) => sum + value, 0) * 3000 * (840 / 84)) / 60 / 1000;
  near(kwh, 14, 0.05);
  // Aceita o próprio HeroState.
  const state = deriveHeroState(FIXTURES["sunny-noon"]());
  const fromState = typicalCurve(state);
  assert.equal(fromState.length, 84);
  const stateKwh = (fromState.reduce((sum, value) => sum + value, 0) * state.capacityW * 10) / 60 / 1000;
  near(stateKwh * SETTINGS.tariff, state.reaisTypical, 0.05);
  assert.equal(typicalCurve(state, 300, 1140, 42).length, 42);
  // Desconhecido: array vazio, nunca erro.
  for (const unknown of [null, undefined, {}, { ...state, reaisTypical: null }, { ...source, capacityW: 0 }]) {
    assert.equal(typicalCurve(unknown).length, 0);
  }
});

// --------------------------------------------------------------------------- texto

test("headlineFor: mesmas frases do painel, com o relógio da usina", () => {
  const base = { live: true, minute: 690, daylight: { sunriseMin: 301, sunsetMin: 1067 } };
  const head = (extra) => headlineFor({ ...base, ...extra });
  assert.deepEqual(head({ status: "collector_down" }), { icon: "⚠️", title: "Sem notícias do inversor", tone: "critical" });
  assert.deepEqual(head({ status: "no_data" }), { icon: "⏳", title: "Aguardando a primeira leitura", tone: "neutral" });
  assert.deepEqual(head({ status: "idle" }), { icon: "☁️", title: "Sem geração neste momento", tone: "neutral" });
  assert.deepEqual(head({ status: "idle", minute: 1290 }), { icon: "🌙", title: "Placas descansando", tone: "neutral" });
  assert.deepEqual(head({ status: "idle", minute: 120 }), { icon: "🌙", title: "Placas descansando", tone: "neutral" });
  // Logo depois do nascer o inversor ainda não acordou: não é "sem geração".
  assert.equal(head({ status: "idle", minute: 312 }).title, "Placas descansando");
  assert.deepEqual(head({ status: "generating", share: 0.82 }), { icon: "☀️", title: "Gerando muita energia agora", tone: "good" });
  assert.deepEqual(head({ status: "generating", share: 0.6 }), { icon: "☀️", title: "Gerando muita energia agora", tone: "good" });
  assert.deepEqual(head({ status: "generating", share: 0.35 }), { icon: "🌤️", title: "Gerando energia agora", tone: "good" });
  assert.deepEqual(head({ status: "generating", share: 0.05 }), { icon: "⛅", title: "Gerando pouca energia agora", tone: "good" });
  // Sem horários de sol, vale a regra antiga das 5 h às 18 h.
  assert.equal(headlineFor({ status: "idle", minute: 600 }).title, "Sem geração neste momento");
  assert.equal(headlineFor({ status: "idle", minute: 1100 }).title, "Placas descansando");
  // Lixo não quebra.
  for (const junk of [null, undefined, {}, { status: "???" }]) {
    assert.equal(headlineFor(junk).title, "Aguardando a primeira leitura");
  }
});

test("headlineFor no replay não diz 'agora'", () => {
  const base = { live: false, minute: 600, daylight: { sunriseMin: 301, sunsetMin: 1067 } };
  for (const share of [0.9, 0.4, 0.1]) {
    const { title, tone } = headlineFor({ ...base, status: "generating", share });
    assert.ok(!title.includes("agora"), title);
    assert.ok(title.startsWith("Gerando"), title);
    assert.equal(tone, "good");
  }
  assert.equal(headlineFor({ ...base, status: "idle" }).title, "Sem geração neste horário");
});

test("paceVerdict: ±15% do ritmo, e silêncio quando não dá para comparar", () => {
  const state = (reaisToday, reaisPace, status = "generating") => ({ status, reaisToday, reaisPace });
  assert.equal(paceVerdict(state(8, 6)), "above");
  assert.equal(paceVerdict(state(6.5, 6)), "normal");
  assert.equal(paceVerdict(state(5.5, 6)), "normal");
  assert.equal(paceVerdict(state(4, 6)), "below");
  assert.equal(paceVerdict(state(0, 6, "idle")), "below");
  assert.equal(paceVerdict(state(4, null)), null);
  assert.equal(paceVerdict(state(0.01, 0.05)), null);
  assert.equal(paceVerdict(state(4, 6, "collector_down")), null);
  assert.equal(paceVerdict(state(0, 6, "no_data")), null);
  assert.equal(paceVerdict(null), null);
  assert.deepEqual(STATUSES, ["generating", "idle", "collector_down", "no_data"]);
});
