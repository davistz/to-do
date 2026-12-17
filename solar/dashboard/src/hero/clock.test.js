import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  daysBetween,
  daysInMonth,
  epochAt,
  heroTimeOverride,
  localParts,
  minuteLabel,
  nowMs,
  parseHeroTime,
  parseIsoInstant,
  setClockOverride,
  tzOffsetMin,
} from "./clock.js";

const TZ = "America/Maceio";

afterEach(() => setClockOverride(null));

test("localParts usa o fuso da usina, não o do processo", () => {
  // 02:30 UTC do dia 18 ainda é 23:30 do dia 17 em Maceió.
  const parts = localParts(Date.UTC(2026, 11, 18, 2, 30, 30, 500), TZ);
  assert.equal(parts.date, "2026-12-17");
  assert.equal(parts.year, 2026);
  assert.equal(parts.month, 12);
  assert.equal(parts.day, 17);
  assert.ok(Math.abs(parts.minute - (23 * 60 + 30 + 30.5 / 60)) < 1e-9);
});

test("localParts: meia-noite é minuto 0 do dia novo", () => {
  const parts = localParts(Date.UTC(2026, 11, 17, 3, 0, 0), TZ);
  assert.equal(parts.date, "2026-12-17");
  assert.equal(parts.minute, 0);
});

test("epochAt é o inverso de localParts", () => {
  for (const [date, minute] of [
    ["2026-12-17", 690],
    ["2026-01-01", 0],
    ["2026-06-21", 1439.5],
    ["2024-02-29", 301.25],
  ]) {
    const parts = localParts(epochAt(date, minute, TZ), TZ);
    assert.equal(parts.date, date);
    assert.ok(Math.abs(parts.minute - minute) < 1e-6, `${date} ${minute}`);
  }
  assert.equal(epochAt("2026-12-17", 690, TZ), Date.UTC(2026, 11, 17, 14, 30));
  assert.equal(epochAt("2026-12-17", 690, TZ), 1797517800000);
});

test("epochAt e tzOffsetMin lidam com horário de verão de outros fusos", () => {
  assert.equal(tzOffsetMin(Date.UTC(2026, 11, 17, 12), TZ), -180);
  assert.equal(tzOffsetMin(Date.UTC(2026, 0, 15, 12), "America/New_York"), -300);
  assert.equal(tzOffsetMin(Date.UTC(2026, 6, 15, 12), "America/New_York"), -240);
  assert.equal(epochAt("2026-07-15", 600, "America/New_York"), Date.UTC(2026, 6, 15, 14, 0));
  assert.equal(epochAt("2026-01-15", 600, "America/New_York"), Date.UTC(2026, 0, 15, 15, 0));
});

test("sem fuso informado vale o da usina", () => {
  assert.equal(localParts(Date.UTC(2026, 11, 17, 14, 30)).minute, 690);
});

test("daysInMonth, daysBetween e minuteLabel", () => {
  assert.equal(daysInMonth(2026, 12), 31);
  assert.equal(daysInMonth(2026, 2), 28);
  assert.equal(daysInMonth(2028, 2), 29);
  assert.equal(daysInMonth(2026, 11), 30);
  assert.equal(daysBetween("2026-10-22", "2026-12-17"), 56);
  assert.equal(daysBetween("2026-12-17", "2026-12-16"), -1);
  assert.equal(minuteLabel(690), "11:30");
  assert.equal(minuteLabel(301.9), "05:01");
  assert.equal(minuteLabel(-5), "00:00");
  assert.equal(minuteLabel(5000), "23:59");
});

test("parseIsoInstant: com deslocamento, sem deslocamento e lixo", () => {
  const expected = Date.UTC(2026, 11, 17, 14, 30);
  assert.equal(parseIsoInstant("2026-12-17T11:30:00-03:00", TZ), expected);
  assert.equal(parseIsoInstant("2026-12-17T11:30:00-0300", TZ), expected);
  assert.equal(parseIsoInstant("2026-12-17T14:30:00Z", TZ), expected);
  assert.equal(parseIsoInstant("2026-12-17T16:30:00+02:00", TZ), expected);
  // Sem deslocamento: horário da usina.
  assert.equal(parseIsoInstant("2026-12-17T11:30", TZ), expected);
  assert.equal(parseIsoInstant("2026-12-17T11:30:00", TZ), expected);
  assert.equal(parseIsoInstant("2026-12-17", TZ), Date.UTC(2026, 11, 17, 15, 0));
  for (const junk of ["", "lixo", "2026-13-40T99:99", "T11:30", null, undefined, 42, {}, "9".repeat(80)]) {
    assert.equal(parseIsoInstant(junk, TZ), null, String(junk));
  }
});

test("parseHeroTime lê a query string, inclusive com '+' virando espaço", () => {
  const expected = Date.UTC(2026, 11, 17, 14, 30);
  assert.equal(parseHeroTime("?hero_time=2026-12-17T11:30:00-03:00", TZ), expected);
  assert.equal(parseHeroTime("?hero_time=2026-12-17T11%3A30%3A00-03%3A00", TZ), expected);
  assert.equal(parseHeroTime("?hero_time=2026-12-17T16:30:00+02:00", TZ), expected);
  assert.equal(parseHeroTime("?a=1", TZ), null);
  assert.equal(parseHeroTime("", TZ), null);
  assert.equal(parseHeroTime(undefined, TZ), null);
  assert.equal(parseHeroTime("?hero_time=ontem", TZ), null);
});

test("nowMs: relógio real sem override, congelado com override", () => {
  // No Node não existe location: nada de hero_time.
  assert.equal(heroTimeOverride(), null);
  const before = Date.now();
  const now = nowMs();
  assert.ok(now >= before && now <= Date.now());

  setClockOverride(1797517800000);
  assert.equal(nowMs(), 1797517800000);
  assert.equal(nowMs(), 1797517800000);
  setClockOverride(null);
  assert.ok(Math.abs(nowMs() - Date.now()) < 1000);
  setClockOverride(NaN);
  assert.ok(Math.abs(nowMs() - Date.now()) < 1000);
});
