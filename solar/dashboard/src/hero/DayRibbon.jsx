/**
 * Faixa "montanha do dia" embaixo da cena: a curva de geração do dia (05h–19h),
 * a forma de um dia normal ao fundo e um Sol arrastável que faz o replay.
 *
 * Sem three.js: só SVG e HTML. O Sol e os rótulos são HTML para não deformar
 * com o `preserveAspectRatio="none"` do desenho.
 */
import { useCallback, useMemo, useRef } from "react";
import { minuteLabel } from "./clock.js";
import { curveBars } from "./model.js";

export const RIBBON_FROM = 300; // 05:00
export const RIBBON_TO = 1140; // 19:00
const SPAN = RIBBON_TO - RIBBON_FROM;
const BARS = 84; // fatias de 10 minutos
const TICKS = [6, 9, 12, 15, 18];
// Desenho em unidades do viewBox: 1 unidade = 1 minuto na horizontal.
const VB_H = 60;
const BASE_Y = 58;
const TOP_Y = 6;

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

/** Valores 0..1 (um por fatia) -> caminho de área fechado na linha de base. */
function areaPath(values) {
  if (!values || values.length === 0) return "";
  const step = SPAN / values.length;
  let d = `M0 ${BASE_Y}`;
  for (let i = 0; i < values.length; i += 1) {
    const y = BASE_Y - clamp(values[i], 0, 1) * (BASE_Y - TOP_Y);
    d += ` L${(i + 0.5) * step} ${y.toFixed(2)}`;
  }
  return `${d} L${SPAN} ${BASE_Y} Z`;
}

function linePath(values) {
  if (!values || values.length === 0) return "";
  const step = SPAN / values.length;
  let d = "";
  for (let i = 0; i < values.length; i += 1) {
    const y = BASE_Y - clamp(values[i], 0, 1) * (BASE_Y - TOP_Y);
    d += `${i === 0 ? "M" : " L"}${(i + 0.5) * step} ${y.toFixed(2)}`;
  }
  return d;
}

/** Altura (0..1) da curva no minuto, interpolando entre as fatias. */
function valueAt(values, minute) {
  if (!values || values.length === 0) return 0;
  const step = SPAN / values.length;
  const f = (minute - RIBBON_FROM) / step - 0.5;
  const i = Math.floor(f);
  const k = f - i;
  const a = values[clamp(i, 0, values.length - 1)];
  const b = values[clamp(i + 1, 0, values.length - 1)];
  return a + (b - a) * k;
}

/**
 * @param {object} props
 * @param {Array} props.dayPoints amostras do dia ({minute, pac_w})
 * @param {number} props.capacityW capacidade da usina
 * @param {Float32Array} [props.typical] forma do dia normal (typicalCurve), vazia quando desconhecida
 * @param {number} props.minute minuto mostrado (ao vivo ou replay)
 * @param {number} props.liveMinute minuto de agora (não dá para arrastar para o futuro)
 * @param {boolean} props.live a cena está ao vivo?
 * @param {{sunriseMin:number, sunsetMin:number}} [props.daylight]
 * @param {(minute:number) => void} props.onScrub novo minuto de replay
 * @param {() => void} props.onLive volta ao vivo
 */
export default function DayRibbon({ dayPoints, capacityW, typical, minute, liveMinute, live, daylight, onScrub, onLive }) {
  const trackRef = useRef(null);
  const dragRef = useRef(null);

  const bars = useMemo(() => curveBars(dayPoints, capacityW, RIBBON_FROM, RIBBON_TO, BARS), [dayPoints, capacityW]);
  const area = useMemo(() => areaPath(bars), [bars]);
  const typicalLine = useMemo(() => linePath(typical), [typical]);
  const typicalArea = useMemo(() => areaPath(typical), [typical]);

  const maxMinute = clamp(liveMinute, RIBBON_FROM, RIBBON_TO);
  const shown = clamp(minute, RIBBON_FROM, RIBBON_TO);
  const pct = ((shown - RIBBON_FROM) / SPAN) * 100;
  const livePct = ((maxMinute - RIBBON_FROM) / SPAN) * 100;
  const height = valueAt(bars, shown);
  const thumbTop = ((BASE_Y - height * (BASE_Y - TOP_Y)) / VB_H) * 100;
  const isNight = daylight ? minute < daylight.sunriseMin || minute > daylight.sunsetMin : false;

  const scrubTo = useCallback(
    (m) => {
      const next = clamp(Math.round(m), RIBBON_FROM, maxMinute);
      // No fim da faixa (agora) é o mesmo que ao vivo.
      if (next >= maxMinute - 0.5 && liveMinute <= RIBBON_TO) onLive();
      else onScrub(next);
    },
    [maxMinute, liveMinute, onLive, onScrub]
  );

  const minuteFromEvent = (event) => {
    const rect = trackRef.current.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left) / Math.max(1, rect.width), 0, 1);
    return RIBBON_FROM + x * SPAN;
  };

  const onPointerDown = (event) => {
    if (event.button != null && event.button !== 0) return;
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, active: event.pointerType === "mouse" };
    if (dragRef.current.active) {
      event.currentTarget.setPointerCapture(event.pointerId);
      scrubTo(minuteFromEvent(event));
    }
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    if (!drag.active) {
      // No toque, só vira arrasto quando o movimento é horizontal; vertical rola a página.
      const dx = Math.abs(event.clientX - drag.x);
      const dy = Math.abs(event.clientY - drag.y);
      if (dx > 6 && dx > dy) {
        drag.active = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      } else if (dy > 6) {
        dragRef.current = null;
        return;
      } else return;
    }
    scrubTo(minuteFromEvent(event));
  };

  const onPointerUp = (event) => {
    const drag = dragRef.current;
    // Toque curto sem arrasto: pula para o ponto tocado.
    if (drag && !drag.active && event.type === "pointerup") scrubTo(minuteFromEvent(event));
    dragRef.current = null;
  };

  const onKeyDown = (event) => {
    const base = Math.round(shown);
    let next = null;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        next = base - (event.shiftKey ? 30 : 5);
        break;
      case "ArrowRight":
      case "ArrowUp":
        next = base + (event.shiftKey ? 30 : 5);
        break;
      case "PageDown":
        next = base - 60;
        break;
      case "PageUp":
        next = base + 60;
        break;
      case "Home":
        next = RIBBON_FROM;
        break;
      case "End":
        onLive();
        event.preventDefault();
        return;
      default:
        return;
    }
    event.preventDefault();
    scrubTo(next);
  };

  return (
    <div className={`hh-ribbon${live ? " is-live" : ""}`}>
      <div
        className="hh-ribbon-track"
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Horário mostrado na cena (arraste o Sol para rever o dia)"
        aria-valuemin={RIBBON_FROM}
        aria-valuemax={Math.round(maxMinute)}
        aria-valuenow={Math.round(shown)}
        aria-valuetext={live ? `${minuteLabel(minute)}, ao vivo` : minuteLabel(minute)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <svg className="hh-ribbon-svg" viewBox={`0 0 ${SPAN} ${VB_H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hh-ribbon-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--hh-gen)" stopOpacity="0.85" />
              <stop offset="1" stopColor="var(--hh-gen)" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          {TICKS.map((h) => (
            <line key={h} className="hh-ribbon-tick" x1={h * 60 - RIBBON_FROM} x2={h * 60 - RIBBON_FROM} y1={TOP_Y} y2={BASE_Y} />
          ))}
          {typicalArea && <path className="hh-ribbon-typical-area" d={typicalArea} />}
          {typicalLine && <path className="hh-ribbon-typical" d={typicalLine} />}
          {area && <path className="hh-ribbon-area" d={area} fill="url(#hh-ribbon-fill)" />}
          <rect className="hh-ribbon-future" x={maxMinute - RIBBON_FROM} y="0" width={Math.max(0, RIBBON_TO - maxMinute)} height={VB_H} />
          <line className="hh-ribbon-base" x1="0" x2={SPAN} y1={BASE_Y} y2={BASE_Y} />
        </svg>
        <span className="hh-ribbon-now" style={{ left: `${livePct}%` }} aria-hidden="true" />
        <span className="hh-ribbon-cursor" style={{ left: `${pct}%`, top: `${thumbTop}%`, bottom: `${100 - (BASE_Y / VB_H) * 100}%` }} aria-hidden="true" />
        <span
          className={`hh-ribbon-thumb${isNight ? " is-night" : ""}`}
          style={{ left: `${pct}%`, top: `${thumbTop}%` }}
          aria-hidden="true"
        />
      </div>
      <div className="hh-ribbon-labels" aria-hidden="true">
        {TICKS.map((h) => (
          <span key={h} style={{ left: `${((h * 60 - RIBBON_FROM) / SPAN) * 100}%` }}>
            {h}h
          </span>
        ))}
      </div>
    </div>
  );
}
