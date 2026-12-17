import { useState } from "react";
import { useApi } from "./api.js";
import { DayChart, EnergyBars } from "./Charts.jsx";
import { addDays, fmt, longDate, power, shortDate, shortMonth } from "./format.js";

const STATES = {
  generating: { label: "Gerando", icon: "●", tone: "good" },
  idle: { label: "Sem geração agora", icon: "○", tone: "neutral" },
  collector_down: { label: "Coletor parado", icon: "▲", tone: "critical" },
  no_data: { label: "Aguardando primeira coleta", icon: "○", tone: "neutral" },
};
const RANGES = [7, 30, 90];

function Tile({ label, value, unit, note }) {
  return (
    <div className="tile">
      <div className="tile-label">{label}</div>
      <div className="tile-value">
        {value} <span className="tile-unit">{unit}</span>
      </div>
      {note && <div className="tile-note">{note}</div>}
    </div>
  );
}

export default function App() {
  const [device, setDevice] = useState("");
  const [date, setDate] = useState("");
  const [days, setDays] = useState(30);

  const devices = useApi("devices");
  const overview = useApi("overview", { device });
  const day = useApi("day", { device, date });
  const daily = useApi("daily", { device, days });
  const monthly = useApi("monthly", { device, months: 12 });

  if (overview.error && !overview.data) {
    return (
      <main className="page">
        <h1>Monitor solar</h1>
        <p className="notice">{overview.error.message}</p>
      </main>
    );
  }
  if (!overview.data) {
    return (
      <main className="page">
        <h1>Monitor solar</h1>
        <p className="empty">Carregando…</p>
      </main>
    );
  }

  const { state, latest, energy, peak_today_w, today, collector } = overview.data;
  const status = STATES[state];
  const [pacValue, pacUnit] = power(state === "generating" ? latest.pac_w : latest ? 0 : null);
  const [peakValue, peakUnit] = power(peak_today_w);
  const shownDate = date || day.data?.date || today;
  const points = day.data?.points ?? [];
  const dayLabel = shownDate === today ? "hoje" : longDate(shownDate);

  return (
    <main className="page">
      <header className="header">
        <div>
          <h1>Monitor solar</h1>
          <p className="subtitle">
            {overview.data.device.plant_name || "Usina"} · {overview.data.device.model || overview.data.device.sn}
          </p>
        </div>
        <div className="header-side">
          {devices.data?.length > 1 && (
            <select value={device} onChange={(e) => setDevice(e.target.value)} aria-label="Inversor">
              {devices.data.map((d) => (
                <option key={d.sn} value={d.sn}>
                  {d.sn}
                </option>
              ))}
            </select>
          )}
          <span className={`status status-${status.tone}`}>
            <span aria-hidden="true">{status.icon}</span> {status.label}
          </span>
        </div>
      </header>

      {overview.data.demo && (
        <p className="notice notice-info">
          Demonstração com dados fictícios. Os números não vêm de um inversor real.
        </p>
      )}

      {state === "collector_down" && (
        <p className="notice">
          O coletor não registra um ciclo bem-sucedido desde{" "}
          {collector ? collector.last_run_at.slice(11, 16) + " de " + longDate(collector.last_run_at) : "o início"}
          {collector?.error ? ` — ${collector.error}` : ""}. Os números abaixo podem estar desatualizados.
        </p>
      )}

      <div className="tiles">
        <Tile
          label="Potência agora"
          value={pacValue}
          unit={pacUnit}
          note={latest ? `última amostra ${latest.ts.slice(11, 16)}` : null}
        />
        <Tile
          label="Gerado hoje"
          value={fmt(energy.today_kwh, 1)}
          unit="kWh"
          note={peak_today_w != null ? `pico ${peakValue} ${peakUnit}` : null}
        />
        <Tile label="Gerado no mês" value={fmt(energy.month_kwh, 1)} unit="kWh" />
        <Tile label="Total acumulado" value={fmt(energy.total_kwh)} unit="kWh" />
      </div>

      <div className="filters">
        <h2>Ao longo do dia</h2>
        <div className="date-nav">
          <button onClick={() => setDate(addDays(shownDate, -1))} aria-label="Dia anterior">
            ‹
          </button>
          <input
            type="date"
            value={shownDate}
            max={today}
            onChange={(e) => setDate(e.target.value)}
            aria-label="Dia"
          />
          <button
            onClick={() => setDate(addDays(shownDate, 1))}
            disabled={shownDate >= today}
            aria-label="Dia seguinte"
          >
            ›
          </button>
        </div>
      </div>

      <DayChart
        title="Potência"
        subtitle={`Saída CA em W, ${dayLabel}`}
        points={points}
        dataKey="pac_w"
        unit="W"
        color="var(--series-1)"
        area
      />
      <div className="pair">
        <DayChart
          title="Tensão da string"
          subtitle={`Entrada CC em V, ${dayLabel}`}
          points={points}
          dataKey="vpv1_v"
          unit="V"
          digits={1}
          color="var(--series-2)"
        />
        <DayChart
          title="Corrente da string"
          subtitle={`Entrada CC em A, ${dayLabel}`}
          points={points}
          dataKey="ipv1_a"
          unit="A"
          digits={2}
          color="var(--series-3)"
        />
      </div>

      <h2>Geração</h2>
      <EnergyBars
        title="Por dia"
        subtitle={`Energia em kWh, últimos ${days} dias`}
        rows={daily.data ?? []}
        labelKey="date"
        formatLabel={shortDate}
        formatTitle={longDate}
        controls={
          <div className="segmented" role="group" aria-label="Período">
            {RANGES.map((n) => (
              <button key={n} className={n === days ? "active" : ""} onClick={() => setDays(n)}>
                {n} dias
              </button>
            ))}
          </div>
        }
      />
      <EnergyBars
        title="Por mês"
        subtitle="Energia em kWh, últimos 12 meses"
        rows={monthly.data ?? []}
        labelKey="month"
        formatLabel={shortMonth}
        formatTitle={shortMonth}
      />
    </main>
  );
}
