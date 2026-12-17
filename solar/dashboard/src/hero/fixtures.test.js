import assert from "node:assert/strict";
import { test } from "node:test";
import { SETTINGS } from "../settings.js";
import { epochAt, localParts } from "./clock.js";
import { FIXTURES, FIXTURE_NAMES, fixtureState, mulberry32 } from "./fixtures.js";
import { deriveHeroState, headlineFor, paceVerdict, stateAtMinute } from "./model.js";

const TZ = SETTINGS.place.timezone;
const EXPECTED_NAMES = [
  "sunny-noon",
  "cloudy-morning",
  "golden-hour",
  "rain",
  "storm",
  "night",
  "dawn",
  "collector-down",
  "no-data",
  "record-day",
  "idle-day",
];
const EXPECTED_STATUS = {
  "sunny-noon": "generating",
  "cloudy-morning": "generating",
  "golden-hour": "generating",
  rain: "generating",
  storm: "generating",
  night: "idle",
  dawn: "idle",
  "collector-down": "collector_down",
  "no-data": "no_data",
  "record-day": "generating",
  "idle-day": "idle",
};
const STATE_KEYS = [
  "nowMs",
  "live",
  "date",
  "minute",
  "sun",
  "moon",
  "daylight",
  "status",
  "demo",
  "share",
  "pacW",
  "capacityW",
  "reaisToday",
  "reaisTypical",
  "reaisPace",
  "month",
  "sky",
  "sampleAgeMin",
  "intro",
];

const finite = (value) => typeof value === "number" && Number.isFinite(value);
const within = (value, lo, hi, label) => assert.ok(finite(value) && value >= lo && value <= hi, `${label}: ${value}`);

/** Confere o formato e as faixas de um HeroState inteiro. */
function assertHeroState(state, label) {
  assert.deepEqual(Object.keys(state).sort(), [...STATE_KEYS].sort(), `${label}: campos`);
  assert.ok(Number.isSafeInteger(Math.round(state.nowMs)) && finite(state.nowMs), `${label}: nowMs`);
  assert.equal(typeof state.live, "boolean");
  assert.match(state.date, /^\d{4}-\d{2}-\d{2}$/);
  within(state.minute, 0, 1440, `${label} minute`);
  assert.deepEqual(Object.keys(state.sun), ["az", "el"]);
  within(state.sun.az, 0, 360, `${label} sun.az`);
  within(state.sun.el, -90, 90, `${label} sun.el`);
  assert.deepEqual(Object.keys(state.moon), ["phase"]);
  within(state.moon.phase, 0, 1, `${label} moon.phase`);
  assert.deepEqual(Object.keys(state.daylight), ["sunriseMin", "sunsetMin"]);
  within(state.daylight.sunriseMin, 0, 1440, `${label} sunriseMin`);
  within(state.daylight.sunsetMin, state.daylight.sunriseMin, 1440, `${label} sunsetMin`);
  assert.ok(["generating", "idle", "collector_down", "no_data"].includes(state.status), `${label}: status`);
  assert.equal(typeof state.demo, "boolean");
  within(state.share, 0, 1, `${label} share`);
  within(state.pacW, 0, 1e5, `${label} pacW`);
  within(state.capacityW, 0, 1e6, `${label} capacityW`);
  within(state.reaisToday, 0, 1e4, `${label} reaisToday`);
  if (state.reaisTypical !== null) within(state.reaisTypical, 0, 1e4, `${label} reaisTypical`);
  if (state.reaisPace !== null) within(state.reaisPace, 0, state.reaisTypical + 1e-9, `${label} reaisPace`);
  assert.equal(state.reaisPace === null, state.reaisTypical === null, `${label}: pace sem typical`);
  if (state.status !== "generating") assert.equal(state.share, 0, `${label}: share fora de generating`);

  const [year, month] = state.date.split("-").map(Number);
  assert.equal(state.month.length, new Date(Date.UTC(year, month, 0)).getUTCDate(), `${label}: dias do mês`);
  state.month.forEach((entry, index) => {
    assert.deepEqual(Object.keys(entry), ["day", "reais", "today", "future"]);
    assert.equal(entry.day, index + 1);
    assert.equal(typeof entry.today, "boolean");
    assert.equal(typeof entry.future, "boolean");
    if (entry.reais !== null) within(entry.reais, 0, 1e4, `${label} month[${index}]`);
    if (entry.future) assert.equal(entry.reais, null, `${label}: dia futuro com valor`);
  });
  assert.equal(state.month.filter((entry) => entry.today).length, 1, `${label}: um único hoje`);
  assert.equal(state.month.find((entry) => entry.today).day, Number(state.date.slice(8)), `${label}: hoje é o dia mostrado`);

  assert.deepEqual(Object.keys(state.sky), ["known", "cover", "rain", "storm", "fog", "sunLevel"]);
  assert.equal(typeof state.sky.known, "boolean");
  assert.equal(typeof state.sky.storm, "boolean");
  within(state.sky.cover, 0, 1, `${label} sky.cover`);
  within(state.sky.rain, 0, 1, `${label} sky.rain`);
  within(state.sky.fog, 0, 1, `${label} sky.fog`);
  assert.ok([1, 2, 3].includes(state.sky.sunLevel), `${label}: sunLevel`);
  if (state.sampleAgeMin !== null) within(state.sampleAgeMin, 0, 1e6, `${label} sampleAgeMin`);
  assert.equal(state.intro, 0);
  // Tem de ser um objeto simples: sobrevive a JSON sem perder nada.
  assert.deepEqual(JSON.parse(JSON.stringify(state)), state, `${label}: serializável`);
}

test("os onze cenários existem, na ordem combinada", () => {
  assert.deepEqual(Object.keys(FIXTURES), EXPECTED_NAMES);
  assert.deepEqual(FIXTURE_NAMES, EXPECTED_NAMES);
  for (const name of EXPECTED_NAMES) assert.equal(typeof FIXTURES[name], "function");
});

test("cada cenário devolve as entradas completas de deriveHeroState", () => {
  for (const name of EXPECTED_NAMES) {
    const input = FIXTURES[name]();
    for (const key of ["overview", "dayPoints", "recentDaily", "monthDaily", "weather", "tariff", "place", "nowMs"]) {
      assert.ok(key in input, `${name}: falta ${key}`);
    }
    assert.equal(input.tariff, SETTINGS.tariff);
    assert.deepEqual(input.place, SETTINGS.place);
    // Dezembro de 2026, no relógio da usina.
    const parts = localParts(input.nowMs, TZ);
    assert.equal(parts.year, 2026, name);
    assert.equal(parts.month, 12, name);
    assert.equal(input.overview.today, parts.date, name);
    assert.equal(input.overview.demo, true, `${name}: números inventados têm de vir marcados`);
    assert.equal(input.overview.device.plant_name, null, `${name}: sem nome da usina`);
    assert.ok(Array.isArray(input.dayPoints) && Array.isArray(input.recentDaily) && Array.isArray(input.monthDaily));
    assert.equal(input.recentDaily.length, 31, name);
    assert.equal(input.recentDaily.at(-1).date, parts.date, name);
    assert.ok(input.monthDaily.every((row) => row.date.startsWith("2026-12")), name);
    assert.equal(input.monthDaily.length, parts.day, name);
    // Clima próprio, no formato de useWeather().
    for (const key of ["icon", "text", "temperature", "sun", "code", "isDay", "cover"]) {
      assert.ok(key in input.weather, `${name}: clima sem ${key}`);
    }
    // Amostras de 5 em 5 minutos, em ordem, nunca no futuro nem acima da capacidade.
    let previous = -Infinity;
    for (const point of input.dayPoints) {
      assert.equal(point.minute % 5, 0, name);
      assert.ok(point.minute > previous && point.minute <= parts.minute, `${name}: minuto ${point.minute}`);
      assert.ok(point.pac_w >= 0 && point.pac_w <= 3000, `${name}: ${point.pac_w} W`);
      previous = point.minute;
    }
  }
});

test("cenários são determinísticos e independentes entre chamadas", () => {
  for (const name of EXPECTED_NAMES) {
    const first = FIXTURES[name]();
    const second = FIXTURES[name]();
    assert.notEqual(first, second);
    assert.deepEqual(first, second, name);
    assert.deepEqual(fixtureState(name), deriveHeroState(first), name);
  }
  const a = mulberry32(42);
  const b = mulberry32(42);
  const c = mulberry32(43);
  const run = (random) => Array.from({ length: 8 }, random);
  const sequence = run(a);
  assert.deepEqual(sequence, run(b));
  assert.notDeepEqual(sequence, run(c));
  assert.ok(sequence.every((value) => value >= 0 && value < 1));
});

test("deriveHeroState de cada cenário: campos, faixas e status com o nome", () => {
  for (const name of EXPECTED_NAMES) {
    const state = fixtureState(name);
    assertHeroState(state, name);
    assert.equal(state.status, EXPECTED_STATUS[name], name);
    assert.equal(state.live, true, name);
    assert.equal(state.demo, true, name);
    assert.equal(state.sky.known, true, name);
    assert.equal(state.date.slice(0, 7), "2026-12", name);
    assert.equal(state.month.length, 31, name);
    const head = headlineFor(state);
    assert.ok(head.icon && head.title && ["good", "neutral", "critical"].includes(head.tone), name);
  }
  assert.equal(fixtureState("não-existe"), null);
  assert.equal(fixtureState("constructor"), null);
});

test("o horário e o céu de cada cenário batem com o nome", () => {
  const s = Object.fromEntries(EXPECTED_NAMES.map((name) => [name, fixtureState(name)]));

  // Meio-dia de sol: Sol altíssimo ao sul, placas perto do máximo.
  assert.ok(s["sunny-noon"].sun.el > 70 && s["sunny-noon"].share > 0.8, JSON.stringify(s["sunny-noon"].sun));
  assert.ok(s["sunny-noon"].sky.cover < 0.15 && s["sunny-noon"].sky.rain === 0);
  assert.equal(headlineFor(s["sunny-noon"]).title, "Gerando muita energia agora");
  assert.equal(s["sunny-noon"].nowMs, 1797517800000);
  assert.equal(s["sunny-noon"].sampleAgeMin, 5);

  // Manhã nublada: Sol a leste, muita nuvem, pouca geração.
  assert.ok(s["cloudy-morning"].minute < 600 && s["cloudy-morning"].sun.az < 130);
  assert.ok(s["cloudy-morning"].sky.cover > 0.8 && s["cloudy-morning"].share > 0.05 && s["cloudy-morning"].share < 0.35);

  // Hora dourada: Sol baixo a oeste, o dia quase todo no bolso.
  assert.ok(s["golden-hour"].sun.el > 3 && s["golden-hour"].sun.el < 14 && s["golden-hour"].sun.az > 240);
  assert.ok(s["golden-hour"].reaisToday > 9 && s["golden-hour"].share < 0.15);

  // Chuva e trovoada.
  assert.ok(s.rain.sky.rain > 0.5 && !s.rain.sky.storm && s.rain.sky.cover > 0.9 && s.rain.share < 0.15);
  assert.equal(s.rain.sky.sunLevel, 1);
  assert.ok(s.storm.sky.storm && s.storm.sky.rain > 0.7 && s.storm.share < 0.08 && s.storm.sun.el > 0);

  // Noite: Sol bem abaixo do horizonte, Lua quase cheia, moedas do dia guardadas.
  assert.ok(s.night.sun.el < -30 && s.night.share === 0);
  assert.ok(Math.abs(s.night.moon.phase - 0.5) < 0.03, `lua ${s.night.moon.phase}`);
  assert.ok(s.night.reaisToday > 11 && s.night.sampleAgeMin > 180);
  assert.equal(headlineFor(s.night).title, "Placas descansando");

  // Amanhecer: Sol acabando de nascer a leste, nada gerado ainda.
  assert.ok(s.dawn.sun.el > -1 && s.dawn.sun.el < 6 && s.dawn.sun.az > 100 && s.dawn.sun.az < 125);
  assert.equal(s.dawn.reaisToday, 0);
  assert.equal(s.dawn.month[16].reais, 0);
  assert.equal(headlineFor(s.dawn).title, "Placas descansando");

  // Coletor parado: o que já foi ganho fica, a amostra é velha, o céu segue vivo.
  assert.ok(s["collector-down"].reaisToday > 3 && s["collector-down"].sampleAgeMin >= 150);
  assert.ok(s["collector-down"].sky.known && s["collector-down"].sun.el > 40);
  assert.equal(headlineFor(s["collector-down"]).tone, "critical");
  assert.equal(paceVerdict(s["collector-down"]), null);

  // Sem dados: nada inventado.
  assert.equal(s["no-data"].reaisToday, 0);
  assert.equal(s["no-data"].capacityW, 0);
  assert.equal(s["no-data"].reaisTypical, null);
  assert.equal(s["no-data"].sampleAgeMin, null);
  assert.ok(s["no-data"].month.every((entry) => entry.reais === null));

  // Dia de recorde: acima do normal e acima de todos os dias anteriores.
  const history = FIXTURES["record-day"]().recentDaily.slice(0, -1);
  const best = Math.max(...history.map((row) => row.energy_kwh ?? 0)) * SETTINGS.tariff;
  assert.ok(s["record-day"].reaisToday > best, `${s["record-day"].reaisToday} vs ${best}`);
  assert.ok(s["record-day"].reaisToday > s["record-day"].reaisTypical * 1.15);
  assert.equal(paceVerdict(s["record-day"]), "above");
  assert.equal(s["record-day"].status, "generating");

  // Dia parado: é dia claro, mas nada gerando.
  assert.ok(s["idle-day"].sun.el > 40 && s["idle-day"].share === 0 && s["idle-day"].reaisToday > 2);
  assert.equal(headlineFor(s["idle-day"]).title, "Sem geração neste momento");
  assert.equal(s["idle-day"].sampleAgeMin, 5);
});

test("a usina dos cenários é realista: ~17 kWh e ~R$ 12,80 num dia limpo", () => {
  const night = FIXTURES.night();
  const kwh = night.overview.energy.today_kwh;
  assert.ok(kwh > 16 && kwh < 17.6, `dia limpo com ${kwh} kWh`);
  assert.ok(Math.abs(kwh * SETTINGS.tariff - 12.8) < 0.6);
  assert.ok(night.overview.peak_today_w > 2400 && night.overview.peak_today_w <= 3000);
  assert.equal(night.overview.capacity_w, 3000);

  // Histórico desde 22/10/2026 por trás dos totais; dia normal perto de R$ 10-12.
  const noon = FIXTURES["sunny-noon"]();
  assert.ok(noon.overview.energy.total_kwh > 56 * 9 && noon.overview.energy.total_kwh < 57 * 17.1);
  const typical = fixtureState("sunny-noon").reaisTypical;
  assert.ok(typical > 9.5 && typical < 12.2, `dia normal R$ ${typical}`);
  // Dias completos entre 3 e 17 kWh, com um dia sem coleta (06/12) no mês.
  const full = noon.recentDaily.slice(0, -1);
  assert.equal(full.filter((row) => row.energy_kwh === null).length, 1);
  assert.equal(noon.monthDaily[5].energy_kwh, null);
  assert.equal(fixtureState("sunny-noon").month[5].reais, null);
  for (const row of full) {
    if (row.energy_kwh !== null) assert.ok(row.energy_kwh >= 3 && row.energy_kwh <= 17, `${row.date}: ${row.energy_kwh}`);
  }
  // A curva tem nuvens de verdade: o dia "sol entre nuvens" oscila, o limpo quase não.
  const wiggle = (points) => {
    let turns = 0;
    for (let i = 2; i < points.length; i += 1) {
      const before = points[i - 1].pac_w - points[i - 2].pac_w;
      const after = points[i].pac_w - points[i - 1].pac_w;
      if (Math.abs(before) > 40 && Math.abs(after) > 40 && Math.sign(before) !== Math.sign(after)) turns += 1;
    }
    return turns;
  };
  assert.ok(wiggle(FIXTURES["golden-hour"]().dayPoints) >= 6);
  assert.ok(wiggle(FIXTURES["record-day"]().dayPoints) <= 1);
});

test("replay de cada cenário: estado válido em qualquer minuto e reais sempre crescendo", () => {
  for (const name of EXPECTED_NAMES) {
    const input = FIXTURES[name]();
    const live = deriveHeroState(input);
    let previous = -1;
    for (let minute = 0; minute <= 1440; minute += 7.5) {
      const state = stateAtMinute(input, minute);
      assertHeroState(state, `${name}@${minute}`);
      assert.equal(state.live, false);
      assert.ok(state.minute <= live.minute + 1e-9, `${name}: replay não passa de agora`);
      assert.ok(state.reaisToday >= previous - 1e-9, `${name}@${minute}: ${state.reaisToday} < ${previous}`);
      previous = state.reaisToday;
    }
    // No fim do cursor, o mesmo número do estado ao vivo.
    assert.ok(Math.abs(previous - live.reaisToday) < 1e-9, `${name}: ${previous} vs ${live.reaisToday}`);
    assert.equal(stateAtMinute(input, 1440).status, live.status, name);
  }
});

test("replay do meio-dia de sol: a manhã volta como foi", () => {
  const input = FIXTURES["sunny-noon"]();
  const live = deriveHeroState(input);
  const sunrise = stateAtMinute(input, live.daylight.sunriseMin);
  assert.equal(sunrise.reaisToday, 0);
  assert.equal(sunrise.status, "idle");
  assert.ok(Math.abs(sunrise.sun.el) < 1);
  const nine = stateAtMinute(input, 540);
  assert.equal(nine.status, "generating");
  assert.ok(nine.share > 0.3 && nine.share < live.share);
  assert.ok(nine.reaisToday > 0.5 && nine.reaisToday < live.reaisToday / 2);
  assert.equal(nine.nowMs, epochAt("2026-12-17", 540, TZ));
  // fixtureState aceita as mesmas entradas extras.
  assert.deepEqual(fixtureState("sunny-noon", { replayMinute: 540 }), nine);
});

test("replay do coletor parado: geração real até 10h40, cinza depois", () => {
  const input = FIXTURES["collector-down"]();
  assert.equal(stateAtMinute(input, 600).status, "generating");
  assert.ok(stateAtMinute(input, 600).share > 0.5);
  assert.equal(stateAtMinute(input, 720).status, "collector_down");
  assert.equal(stateAtMinute(input, 720).share, 0);
});
