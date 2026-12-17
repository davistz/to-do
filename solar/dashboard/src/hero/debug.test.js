import assert from "node:assert/strict";
import { test } from "node:test";
import { parseHeroParams } from "./debug.js";

const DEFAULTS = {
  off: false,
  poster: false,
  time: null,
  snapshot: null,
  tier: null,
  dpr: null,
  freeze: false,
  t: 0,
  cam: null,
  house: null,
  seed: null,
  stats: false,
};
const b64 = (value) => Buffer.from(JSON.stringify(value), "utf8").toString("base64");

test("sem parâmetros (ou fora do navegador) devolve os padrões", () => {
  for (const search of ["", "?", "?foo=bar&x=1", undefined, null, 42, {}, [], "#só-hash"]) {
    assert.deepEqual(parseHeroParams(search), DEFAULTS, String(search));
  }
  assert.deepEqual(parseHeroParams(), DEFAULTS);
  assert.deepEqual(parseHeroParams(new URLSearchParams()), DEFAULTS);
});

test("lê todos os parâmetros bem formados", () => {
  const house = { orientationDeg: 135, roof: { type: "hip", color: "#b5533c" }, nome: "maquete ção" };
  const search =
    "?hero_time=2026-12-17T11:30:00-03:00&hero_snapshot=golden-hour&hero_tier=high&hero_dpr=1.5" +
    "&hero_freeze=1&hero_t=12.5&hero_cam=35,28.5,42&hero_seed=1234&hero_stats=1" +
    `&hero_house=${encodeURIComponent(b64(house))}`;
  assert.deepEqual(parseHeroParams(search), {
    off: false,
    poster: false,
    time: Date.UTC(2026, 11, 17, 14, 30),
    snapshot: "golden-hour",
    tier: "high",
    dpr: 1.5,
    freeze: true,
    t: 12.5,
    cam: { az: 35, el: 28.5, dist: 42 },
    house,
    seed: 1234,
    stats: true,
  });
});

test("aceita URL inteira, URLSearchParams e query sem '?'", () => {
  const expected = { ...DEFAULTS, tier: "mid", freeze: true };
  assert.deepEqual(parseHeroParams("hero_tier=mid&hero_freeze=1"), expected);
  assert.deepEqual(parseHeroParams("?hero_tier=mid&hero_freeze=1"), expected);
  assert.deepEqual(parseHeroParams("https://exemplo.dev/painel/?hero_tier=mid&hero_freeze=1#topo"), expected);
  assert.deepEqual(parseHeroParams(new URLSearchParams("hero_tier=mid&hero_freeze=1")), expected);
});

test("hero=off e hero=poster", () => {
  assert.equal(parseHeroParams("?hero=off").off, true);
  assert.equal(parseHeroParams("?hero=OFF").off, true);
  assert.equal(parseHeroParams("?hero=0").off, true);
  assert.equal(parseHeroParams("?hero=poster").poster, true);
  assert.equal(parseHeroParams("?hero=poster").off, false);
  assert.deepEqual(parseHeroParams("?hero=on"), DEFAULTS);
  assert.deepEqual(parseHeroParams("?hero=banana"), DEFAULTS);
});

test("hero_time: com '+' na URL, sem deslocamento (hora da usina) e lixo", () => {
  const expected = Date.UTC(2026, 11, 17, 14, 30);
  assert.equal(parseHeroParams("?hero_time=2026-12-17T16:30:00+02:00").time, expected);
  assert.equal(parseHeroParams("?hero_time=2026-12-17T16:30:00%2B02:00").time, expected);
  assert.equal(parseHeroParams("?hero_time=2026-12-17T14:30:00Z").time, expected);
  assert.equal(parseHeroParams("?hero_time=2026-12-17T11:30").time, expected);
  for (const junk of ["ontem", "2026-99-99", "", "NaN", "1797517800000", "2026-12-17T25:00"]) {
    assert.equal(parseHeroParams(`?hero_time=${junk}`).time, null, junk);
  }
});

test("lixo em cada parâmetro vira o padrão, nunca erro", () => {
  const junk = [
    "?hero_tier=ultra&hero_dpr=abc&hero_freeze=talvez&hero_t=NaN&hero_cam=1,2&hero_seed=-4&hero_stats=2",
    "?hero_tier=&hero_dpr=&hero_freeze=&hero_t=&hero_cam=&hero_seed=&hero_stats=&hero_house=&hero_snapshot=&hero_time=",
    "?hero_dpr=Infinity&hero_t=1e999&hero_cam=a,b,c&hero_seed=1.5&hero_house=%%%&hero_snapshot=../../etc",
    "?hero_dpr=-2&hero_cam=10,20,0&hero_cam=NaN,NaN,NaN&hero_seed=99999999999&hero_house=[1,2,3]",
    "?hero_snapshot=<script>alert(1)</script>&hero_house=bnVsbA&hero_dpr=0",
    "?hero_tier=__proto__&hero_seed=0x&hero_cam=1,2,3,4&hero_house=" + "A".repeat(50_000),
    "%E0%A4%A&hero_tier=%ZZ&&&===&hero_t=%",
  ];
  for (const search of junk) {
    assert.deepEqual(parseHeroParams(search), DEFAULTS, search);
  }
});

test("valores numéricos são limitados a faixas sensatas", () => {
  assert.equal(parseHeroParams("?hero_dpr=9").dpr, 3);
  assert.equal(parseHeroParams("?hero_dpr=0.1").dpr, 0.5);
  assert.equal(parseHeroParams("?hero_dpr=2").dpr, 2);
  assert.equal(parseHeroParams("?hero_t=-5").t, 0);
  assert.equal(parseHeroParams("?hero_t=99999").t, 3600);
  assert.equal(parseHeroParams("?hero_t=1800.25").t, 1800.25);
  assert.deepEqual(parseHeroParams("?hero_cam=-30,120,9999").cam, { az: 330, el: 89.5, dist: 500 });
  assert.deepEqual(parseHeroParams("?hero_cam=725;-40;0.2").cam, { az: 5, el: -10, dist: 1 });
  assert.deepEqual(parseHeroParams("?hero_cam=%2035%20,%2020%20,%2030%20").cam, { az: 35, el: 20, dist: 30 });
});

test("hero_tier, hero_freeze e hero_stats toleram maiúsculas e sinônimos", () => {
  assert.equal(parseHeroParams("?hero_tier=LOW").tier, "low");
  assert.equal(parseHeroParams("?hero_tier=%20mid%20").tier, "mid");
  for (const yes of ["1", "true", "TRUE", "on", "yes", "sim"]) {
    assert.equal(parseHeroParams(`?hero_freeze=${yes}`).freeze, true, yes);
    assert.equal(parseHeroParams(`?hero_stats=${yes}`).stats, true, yes);
  }
  for (const no of ["0", "false", "off", "no", "2", "x"]) {
    assert.equal(parseHeroParams(`?hero_freeze=${no}`).freeze, false, no);
  }
});

test("hero_seed: decimal ou hexadecimal de 32 bits", () => {
  assert.equal(parseHeroParams("?hero_seed=0").seed, 0);
  assert.equal(parseHeroParams("?hero_seed=4294967295").seed, 4294967295);
  assert.equal(parseHeroParams("?hero_seed=0xC0FFEE").seed, 0xc0ffee);
  assert.equal(parseHeroParams("?hero_seed=4294967296").seed, null);
  assert.equal(parseHeroParams("?hero_seed=semente").seed, null);
});

test("hero_house: base64 comum, url-safe, sem '=', com '+' perdido e JSON puro", () => {
  const house = { orientationDeg: 90, lot: { width: 12.5 }, body: { wallColor: "#f3e9d8" }, obs: "varanda à frente ✓>>>???" };
  const standard = b64(house);
  assert.ok(/[+/]/.test(standard), "o exemplo precisa exercitar + e /");
  const urlSafe = standard.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  assert.deepEqual(parseHeroParams(`?hero_house=${encodeURIComponent(standard)}`).house, house);
  assert.deepEqual(parseHeroParams(`?hero_house=${urlSafe}`).house, house);
  // "+" sem escapar chega como espaço: ainda assim decodifica.
  assert.deepEqual(parseHeroParams(`?hero_house=${standard.replace(/=+$/, "")}`).house, house);
  assert.deepEqual(parseHeroParams(`?hero_house=${encodeURIComponent(JSON.stringify(house))}`).house, house);
});

test("hero_house: só objeto simples, e sem chaves perigosas", () => {
  for (const value of [null, 7, "texto", [1, 2], true]) {
    assert.equal(parseHeroParams(`?hero_house=${encodeURIComponent(b64(value))}`).house, null, JSON.stringify(value));
  }
  assert.equal(parseHeroParams("?hero_house=não é base64!").house, null);
  assert.equal(parseHeroParams(`?hero_house=${Buffer.from("{quebrado").toString("base64")}`).house, null);
  assert.equal(parseHeroParams(`?hero_house=${Buffer.from([0xff, 0xfe, 0x7b]).toString("base64")}`).house, null);

  const evil = '{"roof":{"__proto__":{"polluted":true},"type":"gable"},"constructor":{"prototype":{"x":1}},"ok":1}';
  const parsed = parseHeroParams(`?hero_house=${encodeURIComponent(Buffer.from(evil).toString("base64"))}`).house;
  assert.deepEqual(JSON.parse(JSON.stringify(parsed)), { roof: { type: "gable" }, ok: 1 });
  assert.equal(Object.hasOwn(parsed.roof, "__proto__"), false);
  assert.equal(Object.hasOwn(parsed, "constructor"), false);
  assert.equal({}.polluted, undefined);
});

test("parâmetro repetido: vale o primeiro", () => {
  assert.equal(parseHeroParams("?hero_tier=low&hero_tier=high").tier, "low");
});
