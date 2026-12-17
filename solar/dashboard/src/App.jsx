import { useState } from "react";
import { useApi } from "./api.js";
import { DayChart, PeriodBars } from "./Charts.jsx";
import { addDays, fmt, longDate, money, power, shortDate, shortMonth } from "./format.js";
import { SETTINGS } from "./settings.js";
import { useWeather } from "./weather.js";

const RANGES = [7, 30, 90];
const toMoney = (kwh) => (kwh == null ? null : kwh * SETTINGS.tariff);

/** Ícone e frase que resumem o momento, sem números técnicos. */
function headline(state, share) {
  if (state === "collector_down") {
    return { icon: "⚠️", title: "Sem notícias do inversor", tone: "critical" };
  }
  if (state === "no_data") return { icon: "⏳", title: "Aguardando a primeira leitura", tone: "neutral" };
  if (state === "idle") {
    const hour = new Date().getHours();
    return hour >= 5 && hour < 18
      ? { icon: "☁️", title: "Sem geração neste momento", tone: "neutral" }
      : { icon: "🌙", title: "Placas descansando", tone: "neutral" };
  }
  if (share >= 0.6) return { icon: "☀️", title: "Gerando muita energia agora", tone: "good" };
  if (share >= 0.2) return { icon: "🌤️", title: "Gerando energia agora", tone: "good" };
  return { icon: "⛅", title: "Gerando pouca energia agora", tone: "good" };
}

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

function Equivalents({ kwh }) {
  if (!kwh) return null;
  return (
    <section className="card">
      <h3>A energia de hoje dá para</h3>
      <p className="subtitle">Uma coisa ou outra, valores aproximados</p>
      <div className="equivalents">
        {SETTINGS.equivalents.map((item) => {
          const amount = Math.floor(kwh / item.per);
          if (amount < 1) return null;
          return (
            <div className="equivalent" key={item.label}>
              <span className="equivalent-icon" aria-hidden="true">
                {item.icon}
              </span>
              <strong>
                {fmt(amount)} {item.unit[amount === 1 ? 0 : 1]}
              </strong>
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Weather({ weather }) {
  if (!weather) return null;
  return (
    <section className="card weather">
      <span className="weather-icon" aria-hidden="true">
        {weather.icon}
      </span>
      <div>
        <h3>
          {weather.text}, {weather.temperature} °C
        </h3>
        <p className="subtitle">{SETTINGS.place.name}, agora</p>
      </div>
      {weather.sun && (
        <div className="sun-level" role="img" aria-label={`Sol de hoje: ${weather.sun.text}`}>
          <div className="sun-dots" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span key={n} className={n <= weather.sun.level ? "on" : ""} />
            ))}
          </div>
          <span>
            Sol de hoje: <strong>{weather.sun.text}</strong>
          </span>
        </div>
      )}
    </section>
  );
}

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
  const recent = useApi("daily", { device, days: 31 });
  const monthly = useApi("monthly", { device, months: 12 });
  const weather = useWeather();

  if (overview.error && !overview.data) {
    return (
      <main className="page">
        <h1>Energia solar da casa</h1>
        <p className="notice">{overview.error.message}</p>
      </main>
    );
  }
  if (!overview.data) {
    return (
      <main className="page">
        <h1>Energia solar da casa</h1>
        <p className="empty">Carregando…</p>
      </main>
    );
  }

  const { state, latest, energy, peak_today_w, today, collector, capacity_w } = overview.data;
  const pacNow = state === "generating" ? latest.pac_w : 0;
  const pastDays = (recent.data ?? []).filter((r) => r.date !== today && r.energy_kwh != null);
  const capacity = capacity_w || Math.max(0, ...pastDays.map((r) => r.peak_pac_w ?? 0), peak_today_w ?? 0);
  const share = capacity ? pacNow / capacity : 0;
  const head = headline(state, share);

  // "Dia normal": média dos dias completos do último mês.
  const typical = pastDays.length ? pastDays.reduce((sum, r) => sum + r.energy_kwh, 0) / pastDays.length : null;
  const todayKwh = energy.today_kwh;

  const [pacValue, pacUnit] = power(latest ? pacNow : null);
  const [peakValue, peakUnit] = power(peak_today_w);
  const shownDate = date || day.data?.date || today;
  const points = day.data?.points ?? [];
  const dayLabel = shownDate === today ? "hoje" : longDate(shownDate);
  const withMoney = (rows) => rows.map((r) => ({ ...r, value: toMoney(r.energy_kwh) }));
  // Meses anteriores à instalação não ocupam espaço no gráfico.
  const months = monthly.data ?? [];
  const firstMonth = months.findIndex((r) => r.energy_kwh != null);
  const shownMonths = firstMonth < 0 ? months : months.slice(firstMonth);

  return (
    <main className="page">
      <header className="header">
        <h1>Energia solar da casa</h1>
        {devices.data?.length > 1 && (
          <select value={device} onChange={(e) => setDevice(e.target.value)} aria-label="Inversor">
            {devices.data.map((d) => (
              <option key={d.sn} value={d.sn}>
                {d.sn}
              </option>
            ))}
          </select>
        )}
      </header>

      {overview.data.demo && (
        <p className="notice notice-info">
          Demonstração com dados fictícios. Os números não vêm de um inversor real.
        </p>
      )}

      <section className={`card hero hero-${head.tone}`}>
        <span className="hero-icon" aria-hidden="true">
          {head.icon}
        </span>
        <div className="hero-text">
          <h2 className="status">{head.title}</h2>
          {state === "collector_down" ? (
            <p className="subtitle">
              Última leitura {latest ? `às ${latest.ts.slice(11, 16)} de ${longDate(latest.ts)}` : "ainda não chegou"}.
              Os números abaixo podem estar desatualizados.
            </p>
          ) : (
            latest && <p className="subtitle">Atualizado às {latest.ts.slice(11, 16)}</p>
          )}
        </div>
        {capacity > 0 && state !== "collector_down" && <Meter share={share} label="Força das placas agora" />}
      </section>

      <section className="card savings">
        <p className="savings-label">Hoje as placas já economizaram</p>
        <p className="savings-value">{money(toMoney(todayKwh ?? 0))}</p>
        {typical != null && (
          <Meter share={(todayKwh ?? 0) / typical} label={`De um dia normal (${money(toMoney(typical))})`} />
        )}
        <div className="savings-row">
          <div>
            <span>Neste mês</span>
            <strong>{money(toMoney(energy.month_kwh))}</strong>
          </div>
          <div>
            <span>Desde a instalação</span>
            <strong>{money(toMoney(energy.total_kwh))}</strong>
          </div>
        </div>
      </section>

      <Weather weather={weather} />
      <Equivalents kwh={todayKwh} />

      <h2>Economia</h2>
      <PeriodBars
        title="Por dia"
        subtitle={`Em reais, últimos ${days} dias`}
        rows={withMoney(daily.data ?? [])}
        labelKey="date"
        valueKey="value"
        valueLabel="Economia"
        format={money}
        detail={(r) => `${fmt(r.energy_kwh, 1)} kWh gerados`}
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
      <PeriodBars
        title="Por mês"
        subtitle="Em reais"
        rows={withMoney(shownMonths)}
        labelKey="month"
        valueKey="value"
        valueLabel="Economia"
        format={money}
        detail={(r) => `${fmt(r.energy_kwh, 1)} kWh gerados`}
        formatLabel={shortMonth}
        formatTitle={shortMonth}
      />

      <div className="filters">
        <h2>Como foi o dia</h2>
        <div className="date-nav">
          <button onClick={() => setDate(addDays(shownDate, -1))} aria-label="Dia anterior">
            ‹
          </button>
          <input type="date" value={shownDate} max={today} onChange={(e) => setDate(e.target.value)} aria-label="Dia" />
          <button onClick={() => setDate(addDays(shownDate, 1))} disabled={shownDate >= today} aria-label="Dia seguinte">
            ›
          </button>
        </div>
      </div>
      <DayChart
        title="Força das placas"
        subtitle={`Quanto mais alto, mais energia. Em watts, ${dayLabel}`}
        points={points}
        dataKey="pac_w"
        unit="W"
        color="var(--series-1)"
        area
      />

      <details className="technical">
        <summary>Detalhes técnicos</summary>
        <div className="tiles">
          <Tile
            label="Potência agora"
            value={pacValue}
            unit={pacUnit}
            note={latest ? `última amostra ${latest.ts.slice(11, 16)}` : null}
          />
          <Tile
            label="Gerado hoje"
            value={fmt(todayKwh, 1)}
            unit="kWh"
            note={peak_today_w != null ? `pico ${peakValue} ${peakUnit}` : null}
          />
          <Tile label="Gerado no mês" value={fmt(energy.month_kwh, 1)} unit="kWh" />
          <Tile label="Total acumulado" value={fmt(energy.total_kwh)} unit="kWh" />
        </div>
        <div className="pair">
          <DayChart
            title="Tensão da string"
            subtitle={`Entrada CC em V, ${dayLabel}`}
            points={points.filter((p) => p.vpv1_v != null)}
            dataKey="vpv1_v"
            unit="V"
            digits={1}
            color="var(--series-2)"
          />
          <DayChart
            title="Corrente da string"
            subtitle={`Entrada CC em A, ${dayLabel}`}
            points={points.filter((p) => p.ipv1_a != null)}
            dataKey="ipv1_a"
            unit="A"
            digits={2}
            color="var(--series-3)"
          />
        </div>
        {collector && (
          <p className="subtitle">
            Última coleta: {collector.last_run_at.slice(11, 16)} de {longDate(collector.last_run_at)}
            {collector.ok ? "" : ` (falhou: ${collector.error})`}
          </p>
        )}
      </details>

      <p className="footnote">
        Os valores em reais são estimativas: energia gerada multiplicada pela {SETTINGS.tariffNote}. A economia real
        depende da sua fatura. Clima por Open-Meteo.
      </p>
    </main>
  );
}
