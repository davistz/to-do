import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as model from "./model.js";

const source = readFileSync(new URL("../weather.js", import.meta.url), "utf8");

test("weather.js pede cloud_cover e mantém os campos antigos na consulta", () => {
  const current = /&current=([a-z0-9_,]+)/.exec(source)?.[1].split(",");
  assert.deepEqual(current, ["temperature_2m", "weather_code", "is_day", "cloud_cover"]);
  assert.match(source, /daily=shortwave_radiation_sum/);
  // Falha de rede continua virando null.
  assert.match(source, /\.catch\(\(\) => !cancelled && setWeather\(null\)\)/);
});

test("weather.js importa e reexporta as funções puras testadas em model.js", async () => {
  const weather = await import("../weather.js");
  assert.equal(typeof weather.useWeather, "function");
  assert.equal(weather.skyFromWeather, model.skyFromWeather);
  assert.equal(weather.weatherFromOpenMeteo, model.weatherFromOpenMeteo);
});

test("os módulos do núcleo carregam fora do navegador e não importam three nem React", () => {
  for (const file of ["clock.js", "sun.js", "model.js", "fixtures.js", "debug.js", "quality.js"]) {
    const text = readFileSync(new URL(file, import.meta.url), "utf8");
    const imports = [...text.matchAll(/^import .* from "([^"]+)";$/gm)].map((match) => match[1]);
    for (const path of imports) {
      assert.ok(path.startsWith("./") || path.startsWith("../"), `${file} importa ${path}`);
      assert.ok(!path.includes("scene/") && !path.endsWith(".jsx"), `${file} importa ${path}`);
    }
    // Aleatoriedade com semente e relógio único: nada de Math.random; Date.now só no relógio.
    assert.ok(!/Math\.random\(/.test(text), `${file} usa Math.random`);
    if (file !== "clock.js") assert.ok(!/Date\.now\(|new Date\(\)/.test(text), `${file} lê o relógio do sistema`);
  }
});
