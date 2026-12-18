/**
 * Herói "Casa Viva": a casa em 3D no topo da página, guiada pela geração real.
 *
 * Este arquivo é a casca em React (sem three.js). Ele:
 *   - calcula o HeroState (deriveHeroState) a partir dos dados que o App já busca;
 *   - mostra primeiro um pôster leve (céu em CSS + silhueta da casa em SVG) e só
 *     depois de pintar a página carrega a cena 3D (import dinâmico, pedaço separado);
 *   - põe os textos por cima da cena em HTML (nunca desenhados no WebGL);
 *   - cuida de visibilidade, tamanho, tema, movimento reduzido, arrasto, perda de
 *     contexto e de uma nova tentativa quando a conexão volta;
 *   - sem WebGL2, cai no pôster com o cartão antigo (frase + medidor) embaixo.
 *
 * Parâmetros de depuração (?hero_*) em debug.js. Contrato de automação:
 * `window.__hero = { mode, ready, frames, stats }` e `data-ready="1"` no contêiner.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { money } from "../format.js";
import { SETTINGS } from "../settings.js";
import { minuteLabel, nowMs } from "./clock.js";
import { parseHeroParams } from "./debug.js";
import DayRibbon, { RIBBON_FROM } from "./DayRibbon.jsx";
import { deriveHeroState, headlineFor, paceVerdict, typicalCurve } from "./model.js";
import { detectTier } from "./quality.js";
import "./hero.css";

const TICK_MS = 30_000;
const INTRO_MS = 4200;
// Abertura: começa baixo e perto, de frente para a esquerda (como no vídeo da casa), e sobe até a pose padrão.
const INTRO_CAM = { az: -30, el: 7, dist: 20, target: "door" };
const ORBIT_DEG_PER_WIDTH = 120;

const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const WEEKDAYS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const wholeMoney = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const easeInOutCubic = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

// ---------------------------------------------------------------------------
// Sonda de WebGL2 (uma vez por página)
// ---------------------------------------------------------------------------

let probeResult = null;

/** Há WebGL2? E qual nível de qualidade o aparelho aguenta? O contexto de teste é descartado logo. */
function probeWebGL() {
  if (probeResult) return probeResult;
  let ok = false;
  let tier = "low";
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (gl) {
      ok = true;
      tier = detectTier({ gl });
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  } catch {
    ok = false;
  }
  probeResult = { ok, tier };
  return probeResult;
}

function mediaQuery(query) {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia(query) : null;
}

/** Valor atual de uma media query, atualizado quando muda. */
function useMedia(query) {
  const [matches, setMatches] = useState(() => Boolean(mediaQuery(query)?.matches));
  useEffect(() => {
    const mq = mediaQuery(query);
    if (!mq) return undefined;
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, [query]);
  return matches;
}

// ---------------------------------------------------------------------------
// Textos
// ---------------------------------------------------------------------------

/** "2026-12-17T11:25:00-03:00" -> { date: "2026-12-17", time: "11:25" } */
function splitTs(ts) {
  if (typeof ts !== "string" || ts.length < 16) return null;
  return { date: ts.slice(0, 10), time: ts.slice(11, 16) };
}

function shortDay(iso) {
  return `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
}

function weekday(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

/** Linha "Atualizado às HH:MM" (ou o dia, quando a última leitura não é de hoje). */
function updatedLine(latest, today) {
  const ts = splitTs(latest?.ts);
  if (!ts) return null;
  return ts.date === today ? `Atualizado às ${ts.time}` : `Última leitura ${shortDay(ts.date)} às ${ts.time}`;
}

const VERDICTS = {
  above: { mark: "▲", text: "acima do normal para o horário", tone: "good" },
  normal: { mark: "●", text: "dentro do normal para o horário", tone: "neutral" },
  below: { mark: "▼", text: "abaixo do normal para o horário", tone: "low" },
};

/** Frase para leitores de tela que resume a cena. */
function sceneLabel(state, head, weather) {
  if (!state) return "Ilustração da casa com as placas solares.";
  const parts = [`Casa com placas solares. ${head.title}.`];
  if (state.status !== "no_data") parts.push(`Economia estimada ${state.live ? "hoje" : `até ${minuteLabel(state.minute)}`}: ${money(state.reaisToday)}.`);
  if (weather) parts.push(`Tempo: ${weather.text}, ${weather.temperature} °C.`);
  if (!state.live) parts.push(`Mostrando ${minuteLabel(state.minute)}.`);
  return parts.join(" ");
}

// ---------------------------------------------------------------------------
// Pôster: céu em CSS + silhueta da casa
// ---------------------------------------------------------------------------

/** Cores do céu do pôster de acordo com o Sol e as nuvens do estado. */
function posterSky(state) {
  if (!state) return { top: "#7f9cc4", mid: "#b9c8dc", bottom: "#e7e3dc", night: false };
  const el = state.sun?.el ?? 30;
  const cover = state.sky?.cover ?? 0.2;
  const rain = state.sky?.rain ?? 0;
  let sky;
  if (el < -6) sky = { top: "#070d22", mid: "#13204a", bottom: "#2a3a68", night: true };
  else if (el < 3) sky = { top: "#253d74", mid: "#5f78ab", bottom: "#d7a98f", night: true };
  else if (el < 14) sky = { top: "#4a72b5", mid: "#93b0d6", bottom: "#f4c58f", night: false };
  else sky = { top: "#3d86d8", mid: "#7fb4e6", bottom: "#d9ecf7", night: false };
  if (cover > 0.7 && el >= -6) {
    sky = rain > 0.3
      ? { top: "#4c5866", mid: "#6c7887", bottom: "#a3adb8", night: sky.night }
      : { top: "#7d8b9c", mid: "#a3afbd", bottom: "#d3d9df", night: sky.night };
  }
  return sky;
}

/** Silhueta simplificada da casa de verdade: volume alto à esquerda com laje, volume baixo com garagem, coqueiro. */
function HouseSilhouette({ night }) {
  const wall = night ? "#2a3145" : "#ece5d7";
  const shade = night ? "#20263a" : "#d8cfbf";
  const stone = night ? "#3a3f52" : "#ddd2bf";
  const glass = night ? "#f3c98d" : "#9fb4c8";
  const inside = night ? "#151a29" : "#c9c0b0";
  const led = night ? "#ffd59a" : "#fff6e6";
  const lawn = night ? "#1f3a26" : "#5fae4a";
  const leaf = night ? "#1c3324" : "#4f9b45";
  return (
    <svg className="hh-silhouette" viewBox="0 0 360 214" aria-hidden="true" focusable="false">
      <ellipse cx="180" cy="204" rx="176" ry="9" fill="#000" opacity={night ? 0.35 : 0.12} />
      {/* terreno: gramado, canteiro, lajes, entrada da garagem e rua */}
      <rect x="8" y="192" width="344" height="12" rx="3" fill={night ? "#2c3142" : "#cfc8bb"} />
      <rect x="12" y="190" width="150" height="6" rx="2" fill={lawn} />
      <rect x="176" y="190" width="116" height="5" rx="1.5" fill={night ? "#3a3f50" : "#e2ddd3"} />
      {/* volume baixo com a garagem aberta */}
      <rect x="168" y="108" width="126" height="84" fill={wall} />
      <rect x="168" y="104" width="126" height="6" fill={shade} />
      <rect x="180" y="130" width="104" height="62" fill={inside} />
      <rect x="192" y="138" width="16" height="54" fill={night ? "#4a2a1f" : "#7a4330"} />
      <g stroke={night ? "#8a8fa0" : "#f6f3ee"} strokeWidth="1.6">
        {[142, 148, 154, 160, 166, 172, 178, 184].map((y) => (
          <line key={y} x1="212" x2="236" y1={y} y2={y} />
        ))}
      </g>
      {night && (
        <g fill="#ffe2b0">
          <circle cx="206" cy="132" r="1.6" />
          <circle cx="232" cy="132" r="1.6" />
          <circle cx="258" cy="132" r="1.6" />
        </g>
      )}
      {/* volume alto: laje que avança, pilar à direita e parede de pedra recuada */}
      <rect x="76" y="92" width="76" height="100" fill={stone} />
      <g stroke={night ? "#4a4f62" : "#c4b8a3"} strokeWidth="0.8" fill="none" opacity="0.9">
        <path d="M76 110 L96 106 L118 112 L140 104 L152 108 M76 132 L90 128 L112 134 L134 126 L152 131 M76 154 L100 150 L120 157 L142 149 L152 152 M76 176 L94 172 L116 178 L138 170 L152 174" />
      </g>
      <rect x="84" y="102" width="34" height="84" fill={glass} stroke={night ? "#d9d4c8" : "#ffffff"} strokeWidth="2" />
      <g stroke={night ? "#d9d4c8" : "#ffffff"} strokeWidth="1.6">
        <line x1="101" x2="101" y1="102" y2="186" />
        {[119, 136, 153, 170].map((y) => (
          <line key={y} x1="84" x2="118" y1={y} y2={y} />
        ))}
      </g>
      <rect x="150" y="92" width="20" height="100" fill={shade} />
      <rect x="62" y="64" width="108" height="30" fill={wall} />
      <rect x="62" y="90" width="108" height="4" fill={shade} />
      {/* linhas de LED: faixa sob a laje, descida à esquerda e as duas verticais */}
      <g stroke={led} strokeLinecap="round" className={night ? "hh-led is-on" : "hh-led"}>
        <line x1="78" x2="150" y1="95" y2="95" strokeWidth="1.6" />
        <line x1="128" x2="128" y1="96" y2="190" strokeWidth="1.4" />
        <line x1="134" x2="134" y1="96" y2="190" strokeWidth="1.4" />
      </g>
      {/* lajes flutuantes da entrada */}
      <rect x="146" y="186" width="36" height="5" rx="1" fill={night ? "#575c6c" : "#e9e6e0"} />
      {night && <line x1="146" x2="182" y1="191.5" y2="191.5" stroke="#ffcf8a" strokeWidth="1.4" className="hh-led is-on" />}
      {/* coqueiro com o canteiro de flores */}
      <ellipse cx="40" cy="190" rx="16" ry="3.5" fill={night ? "#3b3346" : "#f2d6e6"} />
      <path d="M40 190 C 41 160, 44 132, 47 108" stroke={night ? "#3b3530" : "#8c7458"} strokeWidth="3" fill="none" strokeLinecap="round" />
      <g stroke={leaf} strokeWidth="3.2" fill="none" strokeLinecap="round">
        <path d="M47 108 C 36 98, 24 100, 14 110" />
        <path d="M47 108 C 40 94, 30 88, 20 88" />
        <path d="M47 108 C 50 92, 56 86, 66 84" />
        <path d="M47 108 C 58 100, 70 102, 78 112" />
        <path d="M47 108 C 46 96, 44 90, 40 82" />
      </g>
      {/* arbustos redondos do canteiro */}
      <g fill={leaf}>
        <circle cx="128" cy="188" r="4" />
        <circle cx="140" cy="189" r="3.4" />
        <circle cx="116" cy="189" r="3.2" />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Cartão antigo (sem WebGL2 ou ?hero=off)
// ---------------------------------------------------------------------------

function Meter({ share, label }) {
  const percent = Math.round(Math.min(1, Math.max(0, share)) * 100);
  return (
    <div className="meter" role="img" aria-label={`${label}: ${percent}%`}>
      <div className="meter-track">
        <div className="meter-fill" style={{ width: `${percent}%` }} />
      </div>
      <div className="meter-label">
        <span>{label}</span>
        <strong>{percent}%</strong>
      </div>
    </div>
  );
}

function LegacyCard({ state, head, latest, today }) {
  const ts = splitTs(latest?.ts);
  return (
    <section className={`card hero hero-${head.tone}`}>
      <span className="hero-icon" aria-hidden="true">
        {head.icon}
      </span>
      <div className="hero-text">
        <h2 className="status">{head.title}</h2>
        {state.status === "collector_down" ? (
          <p className="subtitle">
            Última leitura {ts ? `às ${ts.time} de ${shortDay(ts.date)}/${ts.date.slice(0, 4)}` : "ainda não chegou"}. Os
            números abaixo podem estar desatualizados.
          </p>
        ) : (
          ts && <p className="subtitle">{updatedLine(latest, today)}</p>
        )}
      </div>
      {state.capacityW > 0 && state.status !== "collector_down" && (
        <Meter share={state.share} label="Força das placas agora" />
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Componente
// ---------------------------------------------------------------------------

/**
 * @param {object} props
 * @param {object} props.overview resposta de `overview`
 * @param {Array} props.dayPoints amostras de hoje ({minute, pac_w})
 * @param {Array} props.recentDaily últimos ~31 dias
 * @param {Array} props.monthDaily dias do mês corrente
 * @param {object|null} props.weather clima de useWeather()
 * @param {(mode: string) => void} [props.onModeChange] 'webgl' | 'poster' | 'fallback' | 'off'
 */
export default function HouseHero({ overview, dayPoints, recentDaily, monthDaily, weather, onModeChange }) {
  const params = useMemo(() => parseHeroParams(), []);
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const dark = useMedia("(prefers-color-scheme: dark)");

  // --- modo -------------------------------------------------------------------------------------
  const [mode, setMode] = useState(() => {
    if (params.off) return "off";
    if (params.poster) return "poster";
    return probeWebGL().ok ? "webgl" : "fallback";
  });
  useEffect(() => {
    onModeChange?.(mode);
  }, [mode, onModeChange]);

  // --- entradas: dados reais ou cenário (?hero_snapshot) -----------------------------------------
  const [fixture, setFixture] = useState(params.snapshot ? null : false);
  useEffect(() => {
    if (!params.snapshot) return undefined;
    let cancelled = false;
    import("./fixtures.js")
      .then((mod) => {
        if (cancelled) return;
        const make = Object.prototype.hasOwnProperty.call(mod.FIXTURES, params.snapshot) ? mod.FIXTURES[params.snapshot] : null;
        setFixture(make ? make() : false);
      })
      .catch(() => !cancelled && setFixture(false));
    return () => {
      cancelled = true;
    };
  }, [params.snapshot]);

  // Relógio ao vivo: anda de 30 em 30 s (parado com hero_freeze ou num cenário).
  const [tick, setTick] = useState(() => nowMs());
  useEffect(() => {
    if (params.freeze || fixture) return undefined;
    const timer = setInterval(() => setTick(nowMs()), TICK_MS);
    return () => clearInterval(timer);
  }, [params.freeze, fixture]);

  const loadingFixture = fixture === null;
  const inputs = useMemo(() => {
    if (loadingFixture) return null;
    if (fixture) return fixture;
    return { overview, dayPoints, recentDaily, monthDaily, weather, nowMs: tick };
  }, [loadingFixture, fixture, overview, dayPoints, recentDaily, monthDaily, weather, tick]);
  const shownWeather = fixture ? fixture.weather : weather;
  const shownOverview = fixture ? fixture.overview : overview;

  const [replayMinute, setReplayMinute] = useState(null);
  const liveState = useMemo(() => (inputs ? deriveHeroState(inputs) : null), [inputs]);
  const state = useMemo(() => {
    if (!inputs) return null;
    return replayMinute == null ? liveState : deriveHeroState({ ...inputs, replayMinute });
  }, [inputs, liveState, replayMinute]);
  const typical = useMemo(() => (liveState ? typicalCurve(liveState) : new Float32Array(0)), [liveState]);

  // --- cena 3D ----------------------------------------------------------------------------------
  const stageRef = useRef(null);
  const hostRef = useRef(null);
  const moneyRef = useRef(null);
  const monthRef = useRef(null);
  const sceneRef = useRef(null);
  const stateRef = useRef(state);
  const activeRef = useRef({ inView: true, visible: true });
  const [sceneReady, setSceneReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [importFailed, setImportFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [intro, setIntro] = useState(false);
  const [domReady, setDomReady] = useState(false);
  const introRef = useRef({ done: false, raf: 0, cancel: null });
  const followRef = useRef({ raf: 0, until: 0 });
  stateRef.current = state;

  const tier = params.tier ?? (mode === "webgl" ? probeWebGL().tier : "low");
  const motion = params.freeze ? "frozen" : reducedMotion ? "reduced" : "full";
  const motionRef = useRef(motion);
  motionRef.current = motion;
  const themeRef = useRef(dark ? "dark" : "light");
  themeRef.current = dark ? "dark" : "light";

  const applyActive = useCallback(() => {
    const { inView, visible } = activeRef.current;
    sceneRef.current?.setActive(inView && visible);
  }, []);

  /** Ancora o chip do dinheiro perto da bandeja de moedas (sem cobrir a fachada). */
  const placeChips = useCallback(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    const chip = moneyRef.current;
    if (!stage || !chip) return;
    if (!scene || !sceneReady || contextLost) {
      chip.style.removeProperty("transform");
      chip.classList.remove("is-anchored");
      return;
    }
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const p = scene.project("coins");
    // A calçada (frente do lote) fica abaixo da bandeja: o chip desce até ela para não tapar o jardim.
    const street = scene.project("month");
    const floor = street && street.visible && Number.isFinite(street.y) ? Math.max(p.y, street.y) : p.y;
    if (!p || !p.visible || !Number.isFinite(p.x) || !Number.isFinite(p.y)) {
      chip.style.removeProperty("transform");
      chip.classList.remove("is-anchored");
      return;
    }
    const cw = chip.offsetWidth;
    const ch = chip.offsetHeight;
    const margin = 10;
    let maxRight = w - margin;
    let top = floor + 22;
    let below = true;
    if (top + ch > h - margin) {
      top = h - margin - ch;
      // Sem espaço embaixo da bandeja: o chip encosta no rodapé da cena, fora da fachada.
      below = top > p.y + 6;
    }
    // Não invade o chip do mês: fica à esquerda dele se couber; senão, sobe para cima dele.
    const month = monthRef.current;
    if (month && month.offsetParent) {
      const mTop = month.offsetTop;
      if (top + ch > mTop - 4 && top < mTop + month.offsetHeight + 4) {
        const room = month.offsetLeft - 8;
        if (cw <= room - margin) maxRight = Math.min(maxRight, room);
        else {
          top = mTop - ch - 6;
          below = top > p.y + 6;
        }
      }
    }
    const left0 = clamp(p.x - cw * 0.32, margin, Math.max(margin, maxRight - cw));
    let left = left0;
    left = Math.round(left);
    top = Math.round(Math.max(margin, top));
    chip.style.transform = `translate(${left}px, ${top}px)`;
    chip.style.setProperty("--hh-notch", `${Math.round(clamp(p.x - left, 14, cw - 14))}px`);
    chip.classList.add("is-anchored");
    chip.classList.toggle("has-notch", below);
  }, [sceneReady, contextLost]);

  /** Reposiciona os chips a cada quadro por `ms` (órbita com inércia, tween de câmera, abertura). */
  const followChips = useCallback(
    (ms) => {
      const f = followRef.current;
      f.until = Math.max(f.until, performance.now() + ms);
      if (f.raf) return;
      const step = () => {
        placeChips();
        if (performance.now() < f.until) f.raf = requestAnimationFrame(step);
        else f.raf = 0;
      };
      f.raf = requestAnimationFrame(step);
    },
    [placeChips]
  );

  // Cria a cena depois da primeira pintura; StrictMode monta/desmonta/monta: o cancelamento cobre isso.
  useEffect(() => {
    if (mode !== "webgl") return undefined;
    const host = hostRef.current;
    const stage = stageRef.current;
    if (!host || !stage) return undefined;
    let cancelled = false;
    let scene = null;
    let canvas = null;
    let timer = 0;
    const onLost = (event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => setContextLost(false);

    const start = () => {
      import("./scene/index.js")
        .then((mod) => {
          if (cancelled) return;
          canvas = document.createElement("canvas");
          canvas.className = "hh-canvas";
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", "Casa com placas solares em 3D.");
          canvas.addEventListener("webglcontextlost", onLost);
          canvas.addEventListener("webglcontextrestored", onRestored);
          host.appendChild(canvas);
          const dpr = params.dpr ?? window.devicePixelRatio ?? 1;
          try {
            scene = mod.createHeroScene(canvas, {
              house: { ...(SETTINGS.house ?? {}), ...(params.house ?? {}) },
              tier,
              theme: themeRef.current,
              motion: motionRef.current,
              seed: params.seed ?? undefined,
              dpr,
              time: params.t,
            });
          } catch (err) {
            console.warn("[hero] a cena 3D não abriu; ficando no pôster.", err);
            canvas.remove();
            canvas = null;
            setMode("fallback");
            return;
          }
          sceneRef.current = scene;
          scene.resize(stage.clientWidth, stage.clientHeight, dpr);
          if (stateRef.current) scene.setState(stateRef.current, { immediate: true });
          if (params.cam) {
            const az = params.cam.az > 180 ? params.cam.az - 360 : params.cam.az;
            scene.setCamera({ az, el: params.cam.el, dist: params.cam.dist });
          }
          applyActive();
          scene.ready.then(
            () => {
              if (cancelled) return;
              if (params.freeze) for (let i = 0; i < 40; i += 1) scene.renderOnce();
              setSceneReady(true);
            },
            (err) => {
              if (cancelled) return;
              console.warn("[hero] a cena 3D falhou ao montar; ficando no pôster.", err);
              setMode("fallback");
            }
          );
        })
        .catch((err) => {
          if (cancelled) return;
          console.warn("[hero] não foi possível baixar a cena 3D; ficando no pôster.", err);
          setImportFailed(true);
        });
    };
    // Depois da primeira pintura: o pôster aparece já, o 3D chega em seguida.
    const raf = requestAnimationFrame(() => {
      timer = window.setTimeout(start, 0);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      if (scene) scene.dispose();
      if (canvas) {
        canvas.removeEventListener("webglcontextlost", onLost);
        canvas.removeEventListener("webglcontextrestored", onRestored);
        canvas.remove();
      }
      sceneRef.current = null;
      setSceneReady(false);
      setContextLost(false);
    };
    // A cena é criada uma vez por modo/tentativa; tema, movimento e estado chegam pelos efeitos abaixo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, attempt]);

  // Se o pedaço 3D não baixou (sem rede), tenta de novo uma vez quando a conexão voltar.
  useEffect(() => {
    if (!importFailed || attempt > 0) return undefined;
    const retry = () => {
      setImportFailed(false);
      setAttempt((n) => n + 1);
    };
    window.addEventListener("online", retry, { once: true });
    return () => window.removeEventListener("online", retry);
  }, [importFailed, attempt]);

  // Estado -> cena (o replay já chega com live=false e é aplicado na hora).
  useEffect(() => {
    if (state && sceneRef.current) sceneRef.current.setState(state);
  }, [state, sceneReady]);

  useEffect(() => {
    sceneRef.current?.setTheme(dark ? "dark" : "light");
  }, [dark, sceneReady]);

  useEffect(() => {
    sceneRef.current?.setMotion?.(motion);
  }, [motion, sceneReady]);

  // Visível na tela e aba ativa -> laço ligado; senão, parado.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const onVisibility = () => {
      activeRef.current.visible = document.visibilityState !== "hidden";
      applyActive();
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    let io = null;
    if (typeof IntersectionObserver === "function") {
      io = new IntersectionObserver((entries) => {
        const entry = entries[entries.length - 1];
        activeRef.current.inView = entry.isIntersecting;
        applyActive();
      });
      io.observe(stage);
    }
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      io?.disconnect();
    };
  }, [applyActive, mode, sceneReady]);

  // Tamanho do palco -> cena e chips.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver !== "function") return undefined;
    const ro = new ResizeObserver(() => {
      const scene = sceneRef.current;
      if (scene) scene.resize(stage.clientWidth, stage.clientHeight, params.dpr ?? window.devicePixelRatio ?? 1);
      followChips(300);
    });
    ro.observe(stage);
    return () => ro.disconnect();
  }, [followChips, params.dpr, mode]);

  useEffect(() => {
    placeChips();
  });

  // --- abertura: do nascer do Sol até agora, com a câmera subindo ---------------------------------
  const stopIntro = useCallback(() => {
    const it = introRef.current;
    if (it.raf) cancelAnimationFrame(it.raf);
    it.raf = 0;
    if (it.cancel) it.cancel();
    it.cancel = null;
  }, []);

  useEffect(() => {
    if (!sceneReady || introRef.current.done) return undefined;
    const scene = sceneRef.current;
    const s = stateRef.current;
    introRef.current.done = true;
    if (!scene || !s || !s.live || params.freeze || params.cam || reducedMotion) return undefined;
    if (s.status === "no_data" || s.status === "collector_down") return undefined;

    const from = Math.max(RIBBON_FROM, s.daylight.sunriseMin + 5);
    const to = s.minute;
    const lapse = to - from > 30;
    scene.setCamera(INTRO_CAM, { tween: 0 });
    scene.renderOnce();
    // Um quadro depois, sobe para a pose padrão enquanto o dia corre.
    const camRaf = requestAnimationFrame(() => {
      scene.setCamera(null, { tween: INTRO_MS });
      followChips(INTRO_MS + 400);
    });
    if (!lapse) return () => cancelAnimationFrame(camRaf);

    setIntro(true);
    // O avanço usa o intervalo entre quadros limitado a 0,1 s, como a câmera: num aparelho lento a
    // passagem do dia e a subida da câmera continuam juntas em vez de o dia terminar antes.
    let last = performance.now();
    let elapsed = 0;
    const it = introRef.current;
    const step = (now) => {
      elapsed += Math.min(100, Math.max(0, now - last));
      last = now;
      const k = clamp(elapsed / INTRO_MS, 0, 1);
      if (k >= 1) {
        it.raf = 0;
        it.cancel = null;
        setReplayMinute(null);
        setIntro(false);
        return;
      }
      setReplayMinute(from + (to - from) * easeInOutCubic(k));
      it.raf = requestAnimationFrame(step);
    };
    it.cancel = () => setIntro(false);
    it.raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(camRaf);
    };
  }, [sceneReady, params.freeze, params.cam, reducedMotion, followChips]);

  useEffect(() => stopIntro, [stopIntro]);

  // --- replay pela faixa ------------------------------------------------------------------------
  const onScrub = useCallback(
    (minute) => {
      stopIntro();
      setReplayMinute(minute);
    },
    [stopIntro]
  );
  const goLive = useCallback(() => {
    stopIntro();
    setReplayMinute(null);
  }, [stopIntro]);

  // --- arrasto horizontal orbita; vertical rola a página ------------------------------------------
  const dragRef = useRef(null);
  const onPointerDown = (event) => {
    if (!sceneRef.current || !sceneReady) return;
    if (event.button != null && event.button !== 0) return;
    if (event.target.closest?.("button, a, [role='slider']")) return;
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, lastX: event.clientX, horizontal: null };
  };
  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.horizontal === null) {
      const dx = Math.abs(event.clientX - drag.x);
      const dy = Math.abs(event.clientY - drag.y);
      if (dx > 6 && dx > dy) {
        drag.horizontal = true;
        stageRef.current?.setPointerCapture?.(event.pointerId);
      } else if (dy > 6) {
        dragRef.current = null;
        return;
      } else return;
    }
    const width = stageRef.current?.clientWidth || 1;
    sceneRef.current?.orbitBy(((drag.lastX - event.clientX) / width) * ORBIT_DEG_PER_WIDTH);
    drag.lastX = event.clientX;
    followChips(1800);
  };
  const onPointerUp = () => {
    if (dragRef.current?.horizontal) followChips(1800);
    dragRef.current = null;
  };

  // --- prontidão e contrato de automação ----------------------------------------------------------
  const webglShown = mode === "webgl" && sceneReady && !contextLost;
  useEffect(() => {
    if (!state && mode !== "off") return undefined;
    if (mode === "webgl" && !sceneReady && !importFailed) return undefined;
    // Um quadro depois, para a captura pegar os chips já posicionados.
    const raf = requestAnimationFrame(() => setDomReady(true));
    return () => cancelAnimationFrame(raf);
  }, [state, mode, sceneReady, importFailed]);

  useEffect(() => {
    const api = {
      // 'webgl' enquanto a cena carrega ou está na tela; 'poster' no pôster (pedido, sem WebGL2, falha ou contexto perdido).
      mode: webglShown || (mode === "webgl" && !importFailed && !sceneReady) ? "webgl" : mode === "off" ? "off" : "poster",
      ready: domReady,
      get frames() {
        return sceneRef.current?.stats().frames ?? 0;
      },
      stats: () => sceneRef.current?.stats() ?? null,
      get scene() {
        return sceneRef.current;
      },
    };
    window.__hero = api;
  }, [webglShown, mode, domReady, importFailed]);

  useEffect(
    () => () => {
      if (window.__hero) window.__hero = { mode: "off", ready: false, frames: 0, stats: () => null };
    },
    []
  );

  // --- estatísticas (?hero_stats=1) --------------------------------------------------------------
  const [statsText, setStatsText] = useState("");
  useEffect(() => {
    if (!params.stats || !sceneReady) return undefined;
    const paint = () => {
      const s = sceneRef.current?.stats();
      if (s) setStatsText(`${s.tier} · dpr ${s.dpr.toFixed(2)} · ${s.calls} calls · ${s.triangles} tris · ${s.frames} quadros${s.bloom ? " · bloom" : ""}`);
    };
    paint();
    const timer = setInterval(paint, 1000);
    return () => clearInterval(timer);
  }, [params.stats, sceneReady]);

  // --- rótulo acessível da cena --------------------------------------------------------------------
  const head = headlineFor(state);
  const ariaLabel = sceneLabel(state, head, shownWeather);
  useEffect(() => {
    hostRef.current?.querySelector("canvas")?.setAttribute("aria-label", ariaLabel);
  }, [ariaLabel, sceneReady]);

  // --- desenho --------------------------------------------------------------------------------------
  if (mode === "off") {
    return (
      <div className="hh-off" data-ready={state ? "1" : undefined}>
        {state && <LegacyCard state={liveState} head={headlineFor(liveState)} latest={shownOverview?.latest} today={liveState.date} />}
      </div>
    );
  }

  const sky = posterSky(state);
  const status = state?.status ?? "no_data";
  const verdict = state ? VERDICTS[paceVerdict(state)] : null;
  const latest = shownOverview?.latest;
  const liveDate = liveState?.date;
  const latestTs = splitTs(latest?.ts);
  const showReplay = state && !state.live && !intro;
  const monthIdx = state ? Number(state.date.slice(5, 7)) - 1 : 0;
  const monthKnown = state ? state.month.filter((d) => d.reais != null) : [];
  const monthTotal = monthKnown.reduce((sum, d) => sum + d.reais, 0);
  const fallback = mode === "fallback";
  const showHeadline = !fallback;

  let headTitle = head.title;
  let headSub = updatedLine(latest, liveDate);
  if (status === "collector_down") {
    headTitle = latestTs ? `Sem notícias do inversor desde ${latestTs.time}` : "Sem notícias do inversor";
    headSub = null;
  } else if (status === "no_data") {
    headSub = "A casa fica em cinza até chegar o primeiro dado.";
  } else if (!state?.live) {
    headSub = null;
  }

  let moneyWhen = "hoje";
  if (state && !state.live) moneyWhen = intro ? "hoje" : `até ${minuteLabel(state.minute)}`;
  else if (status === "collector_down" && latestTs) moneyWhen = `até ${latestTs.time}`;

  return (
    <section
      className={`hh${fallback ? " hh-fallback" : ""}${dark ? " hh-dark" : ""}`}
      aria-label="A casa agora"
      data-ready={domReady ? "1" : undefined}
      data-mode={webglShown ? "webgl" : "poster"}
    >
      <div
        className={`hh-stage${sky.night ? " is-night" : ""}${webglShown ? " is-3d" : ""}`}
        ref={stageRef}
        style={{ "--hh-sky-top": sky.top, "--hh-sky-mid": sky.mid, "--hh-sky-bottom": sky.bottom }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="hh-poster" aria-hidden={webglShown ? "true" : undefined} role={webglShown ? undefined : "img"} aria-label={webglShown ? undefined : ariaLabel}>
          <HouseSilhouette night={sky.night} />
        </div>
        <div className={`hh-canvas-host${webglShown ? " is-visible" : ""}`} ref={hostRef} />

        {state && (
          <div className="hh-overlay">
            <div className="hh-top">
              <div className="hh-col hh-col-left">
                {showHeadline && (
                  <div className={`hh-chip hh-headline tone-${status === "collector_down" ? "critical" : head.tone}`}>
                    <span className="hh-headline-icon" aria-hidden="true">
                      {head.icon}
                    </span>
                    <div>
                      <p className="hh-headline-title">{headTitle}</p>
                      {headSub && <p className="hh-sub">{headSub}</p>}
                    </div>
                  </div>
                )}
                {showReplay && (
                  <div className="hh-chip hh-replay">
                    <span className="hh-replay-text">
                      <span className="hh-wd-long">{weekday(state.date)}</span>
                      <span className="hh-wd-short">{weekday(state.date).slice(0, 3)}</span>, {shortDay(state.date)} ·{" "}
                      <strong>{minuteLabel(state.minute)}</strong>
                    </span>
                    <button type="button" className="hh-live-pill" onClick={goLive}>
                      <span className="hh-live-dot" aria-hidden="true" />
                      AO VIVO
                    </button>
                  </div>
                )}
              </div>
              <div className="hh-col hh-col-right">
                {state.demo && <span className="hh-chip hh-demo">Demonstração</span>}
                {shownWeather && (
                  <div className="hh-chip hh-weather" title={`${shownWeather.text}, ${SETTINGS.place.name}`}>
                    <span className="hh-weather-icon" aria-hidden="true">
                      {shownWeather.icon}
                    </span>
                    <span>
                      <strong>{shownWeather.temperature} °C</strong>
                      <span className="hh-sub hh-city">{SETTINGS.place.name}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>

            {status !== "no_data" && (
              <div className={`hh-chip hh-money${status === "collector_down" ? " is-stale" : ""}`} ref={moneyRef}>
                <p className="hh-money-line">
                  <strong className="hh-money-value">{money(state.reaisToday)}</strong>
                  <span className="hh-money-when">{moneyWhen}</span>
                  <span className="hh-tag" title="Energia gerada × tarifa; a economia real depende da fatura">
                    estimativa
                  </span>
                </p>
                {verdict && (
                  <p className={`hh-verdict tone-${verdict.tone}`}>
                    <span aria-hidden="true">{verdict.mark}</span> {verdict.text}
                  </p>
                )}
              </div>
            )}

            {monthKnown.length > 0 && (
              <div className="hh-chip hh-month" ref={monthRef}>
                <span className="hh-sub">{MONTHS[monthIdx]}</span>
                <strong>{wholeMoney.format(monthTotal)}</strong>
              </div>
            )}

            {statsText && <p className="hh-stats">{statsText}</p>}
          </div>
        )}
      </div>

      {state && (
        <DayRibbon
          dayPoints={fixture ? fixture.dayPoints : dayPoints}
          capacityW={state.capacityW}
          typical={typical}
          minute={state.minute}
          liveMinute={liveState.minute}
          live={state.live && !intro}
          daylight={state.daylight}
          onScrub={onScrub}
          onLive={goLive}
        />
      )}

      {fallback && state && <LegacyCard state={liveState} head={headlineFor(liveState)} latest={latest} today={liveDate} />}
    </section>
  );
}
