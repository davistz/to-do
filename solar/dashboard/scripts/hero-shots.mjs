#!/usr/bin/env node
// Matriz de capturas do herói 3D ("Casa Viva") com Playwright.
//
// Uso:
//   node scripts/hero-shots.mjs <url-base> <pasta-saida> [--dpr=2] [--only=<cenario>[,<cenario>]]
//                               [--viewports=390x844,1280x800] [--tier=mid] [--extra=<query>]
//
// Exemplo (servindo o build):
//   VITE_DEMO=1 npx vite build --outDir /tmp/build && npx vite preview --outDir /tmp/build --port 5190 --strictPort
//   node scripts/hero-shots.mjs http://localhost:5190/ /tmp/shots --dpr=2
//
// Para cada cenário x tela abre ?hero_snapshot=<cenário>&hero_tier=mid&hero_freeze=1&hero_t=12 no fuso
// America/Maceio, espera [data-ready="1"] (falha alto se não vier), guarda a captura do herói (e a página
// inteira para sunny-noon e night), junta os erros do console e sai com código != 0 se houver erro de
// console, tempo esgotado ou canvas em branco (variância de pixels baixa dentro do canvas).
// O tempo do clima (Open-Meteo) é respondido localmente: nenhum pedido sai para a rede.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

// Playwright pode estar instalado só globalmente (NODE_PATH); o import ESM não olha NODE_PATH, o require sim.
async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch {
    return createRequire(import.meta.url)("playwright");
  }
}

const FIXTURES = [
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
// Cenários que também são capturados no tema escuro.
const DARK_SUBSET = new Set(["sunny-noon", "night", "golden-hour", "collector-down"]);
// Cenários que também ganham a página inteira.
const FULL_PAGE = { "sunny-noon": ["light"], night: ["dark"] };

const WEATHER = {
  current: { temperature_2m: 29.6, weather_code: 1, is_day: 1, cloud_cover: 20 },
  daily: { shortwave_radiation_sum: [24.1] },
};

function parseArgs(argv) {
  const out = { positional: [], dpr: 1, only: null, viewports: null, tier: "mid", extra: "", timeout: 180000 };
  for (const arg of argv) {
    const m = /^--([a-z-]+)(?:=(.*))?$/.exec(arg);
    if (!m) {
      out.positional.push(arg);
      continue;
    }
    const [, key, value = ""] = m;
    if (key === "dpr") out.dpr = Math.max(1, Math.min(3, Number(value) || 1));
    else if (key === "only") out.only = value.split(",").filter(Boolean);
    else if (key === "viewports") out.viewports = value.split(",").filter(Boolean);
    else if (key === "tier") out.tier = value || "mid";
    else if (key === "extra") out.extra = value;
    else if (key === "timeout") out.timeout = Math.max(10000, Number(value) || out.timeout);
    else throw new Error(`opção desconhecida: --${key}`);
  }
  return out;
}

function viewportOf(text) {
  const m = /^(\d+)x(\d+)$/.exec(text);
  if (!m) throw new Error(`tela inválida: ${text}`);
  return { width: Number(m[1]), height: Number(m[2]) };
}

/** Variância de luminância de um PNG, medida dentro da própria página (sem dependências de decodificação). */
async function pixelStats(page, buffer) {
  return page.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const w = Math.min(img.width, 256);
    const h = Math.max(1, Math.round((img.height * w) / img.width));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data;
    let sum = 0;
    let sum2 = 0;
    const n = w * h;
    for (let i = 0; i < d.length; i += 4) {
      const y = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      sum += y;
      sum2 += y * y;
    }
    const mean = sum / n;
    return { mean, std: Math.sqrt(Math.max(0, sum2 / n - mean * mean)) };
  }, buffer.toString("base64"));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const [baseArg, outArg] = args.positional;
  if (!baseArg || !outArg) {
    console.error("uso: node scripts/hero-shots.mjs <url-base> <pasta-saida> [--dpr=2] [--only=<cenario>]");
    process.exit(2);
  }
  const base = baseArg.endsWith("/") ? baseArg : `${baseArg}/`;
  const outDir = path.resolve(outArg);
  fs.mkdirSync(outDir, { recursive: true });
  const fixtures = args.only ?? FIXTURES;
  for (const f of fixtures) if (!FIXTURES.includes(f)) throw new Error(`cenário desconhecido: ${f}`);
  const viewports = (args.viewports ?? ["390x844", "1280x800"]).map((v) => [v, viewportOf(v)]);

  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch();
  const results = [];
  let failures = 0;
  try {
    for (const fixture of fixtures) {
      for (const [vpName, viewport] of viewports) {
        const schemes = ["light"];
        if (DARK_SUBSET.has(fixture) && viewport.width < 600) schemes.push("dark");
        for (const scheme of schemes) {
          const tag = `${fixture}_${vpName}_${scheme}`;
          const context = await browser.newContext({
            viewport,
            deviceScaleFactor: args.dpr,
            timezoneId: "America/Maceio",
            locale: "pt-BR",
            colorScheme: scheme,
          });
          // Nada sai para a rede: clima respondido aqui, qualquer outro host externo é bloqueado.
          await context.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (route) => {
            const url = route.request().url();
            if (url.includes("api.open-meteo.com")) return route.fulfill({ json: WEATHER });
            return route.abort();
          });
          const page = await context.newPage();
          const errors = [];
          page.on("console", (m) => {
            if (m.type() === "error") errors.push(m.text());
          });
          page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
          const query = `hero_snapshot=${fixture}&hero_tier=${args.tier}&hero_freeze=1&hero_t=12${args.extra ? `&${args.extra}` : ""}`;
          const t0 = Date.now();
          const row = { tag, ok: true, problems: [] };
          try {
            await page.goto(`${base}?${query}`, { waitUntil: "domcontentloaded" });
            await page.waitForSelector('[data-ready="1"]', { timeout: args.timeout });
          } catch (err) {
            row.ok = false;
            row.problems.push(`data-ready não chegou em ${Math.round(args.timeout / 1000)} s (${err.message.split("\n")[0]})`);
          }
          await page.waitForTimeout(250);
          const info = await page
            .evaluate(() => {
              const s = window.__hero?.stats?.() ?? null;
              return {
                mode: window.__hero?.mode ?? null,
                frames: window.__hero?.frames ?? null,
                stats: s && { calls: s.calls, triangles: s.triangles, tier: s.tier, proxy: s.proxy, failed: s.failed },
                hscroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
              };
            })
            .catch(() => ({}));
          Object.assign(row, info, { ms: Date.now() - t0 });
          const hero = await page.$("section.hh");
          if (hero) {
            await hero.screenshot({ path: path.join(outDir, `${tag}.png`) });
            const canvas = await page.$(".hh-canvas");
            if (info.mode === "webgl" && canvas) {
              const px = await pixelStats(page, await canvas.screenshot());
              row.std = Math.round(px.std * 10) / 10;
              if (px.std < 6) {
                row.ok = false;
                row.problems.push(`canvas em branco (desvio de luminância ${px.std.toFixed(1)})`);
              }
            } else if (info.mode !== "webgl") {
              row.ok = false;
              row.problems.push(`modo ${info.mode} em vez de webgl`);
            }
          } else {
            row.ok = false;
            row.problems.push("section.hh ausente");
          }
          if ((FULL_PAGE[fixture] ?? []).includes(scheme) && viewport.width < 600) {
            await page.screenshot({ path: path.join(outDir, `${tag}_page.png`), fullPage: true });
          }
          if (info.stats?.proxy) row.problems.push("casa substituta (proxy) em uso");
          if (info.stats?.failed?.length) row.problems.push(`módulos com falha: ${info.stats.failed.join(", ")}`);
          if (info.hscroll) row.problems.push("rolagem horizontal");
          if (errors.length) {
            row.ok = false;
            row.problems.push(...errors.map((e) => `console: ${e}`));
          }
          if (!row.ok) failures += 1;
          results.push(row);
          const s = row.stats;
          console.log(
            `${row.ok ? "ok  " : "FAIL"} ${tag.padEnd(38)} ${String(row.ms).padStart(6)} ms  mode=${row.mode}` +
              (s ? `  calls=${s.calls} tris=${s.triangles}` : "") +
              (row.std != null ? `  std=${row.std}` : "") +
              (row.problems.length ? `\n       ${row.problems.join("\n       ")}` : ""),
          );
          await context.close();
        }
      }
    }
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(results, null, 2));
  console.log(`\n${results.length - failures}/${results.length} capturas ok -> ${outDir}`);
  process.exit(failures ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
