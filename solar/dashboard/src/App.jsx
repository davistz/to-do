import { useRef, useState } from "react";
import { useApi } from "./api.js";
import { DayChart, PeriodBars } from "./Charts.jsx";
import { addDays, fmt, longDate, money, power, shortDate, shortMonth } from "./format.js";
import HouseHero from "./hero/HouseHero.jsx";
import { SETTINGS } from "./settings.js";
import { useWeather } from "./weather.js";

const RANGES = [7, 30, 90];
const NO_POINTS = [];
const toMoney = (kwh) => (kwh == null ? null : kwh * SETTINGS.tariff);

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

/** Quanto do custo do sistema a economia já devolveu, e quando ele se paga no ritmo atual. */
function Payback({ totalKwh, typicalKwh, today }) {
  const cost = SETTINGS.systemCost;
  if (!cost || totalKwh == null) return null;
  const saved = toMoney(totalKwh);
  const perDay = toMoney(typicalKwh);
  const left = Math.max(0, cost - saved);
  let forecast = null;
  if (left === 0) forecast = "O sistema já se pagou. Daqui para frente é economia.";
  else if (perDay > 0) {
    const daysLeft = Math.ceil(left / perDay);
    const years = Math.floor(daysLeft / 365);
    const months = Math.round((daysLeft % 365) / 30.4);
    const span = [
      years ? `${years} ${years === 1 ? "ano" : "anos"}` : null,
      months ? `${months} ${months === 1 ? "mês" : "meses"}` : null,
    ].filter(Boolean).join(" e ") || "menos de 1 mês";
    forecast = `No ritmo atual (${money(perDay)} por dia), se paga em ${shortMonth(addDays(today, daysLeft))} — faltam cerca de ${span}.`;
  }
  return (
    <section className="card savings">
      <p className="savings-label">O sistema custou {money(cost)}</p>
      <Meter share={saved / cost} label={`Já voltou ${money(saved)}`} />
      {forecast && <p className="subtitle payback-note">{forecast}</p>}
    </section>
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
  // Modo do herói 3D: com a cena ou o pôster no topo, o cartão de economia não repete o valor de hoje.
  const [heroMode, setHeroMode] = useState("webgl");
  // Curva de hoje para o herói: continua a mesma quando o usuário navega por outros dias no gráfico.
  const todayPoints = useRef(null);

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

  const { latest, energy, peak_today_w, today, collector } = overview.data;
  const pacNow = overview.data.state === "generating" ? latest.pac_w : 0;
  const pastDays = (recent.data ?? []).filter((r) => r.date !== today && r.energy_kwh != null);

  // "Dia normal": média dos dias completos do último mês.
  const typical = pastDays.length ? pastDays.reduce((sum, r) => sum + r.energy_kwh, 0) / pastDays.length : null;
  const todayKwh = energy.today_kwh;

  const [pacValue, pacUnit] = power(latest ? pacNow : null);
  const [peakValue, peakUnit] = power(peak_today_w);
  const shownDate = date || day.data?.date || today;
  const points = day.data?.points ?? [];
  const dayLabel = shownDate === today ? "hoje" : longDate(shownDate);
  if (day.data && (day.data.date ?? today) === today) todayPoints.current = day.data.points ?? [];
  // Dias do mês corrente: os últimos 31 dias já cobrem o mês inteiro até hoje.
  const monthDaily = (recent.data ?? []).filter((r) => r.date.slice(0, 7) === today.slice(0, 7));
  const heroShowsMoney = heroMode !== "off";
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

      <HouseHero
        overview={overview.data}
        dayPoints={todayPoints.current ?? NO_POINTS}
        recentDaily={recent.data ?? NO_POINTS}
        monthDaily={monthDaily}
        weather={weather}
        onModeChange={setHeroMode}
      />

      <section className="card savings">
        {heroShowsMoney ? (
          // O valor de hoje já está em destaque na cena logo acima: aqui fica a comparação.
          <p className="savings-label">Economia estimada das placas</p>
        ) : (
          <>
            <p className="savings-label">Hoje as placas já economizaram</p>
            <p className="savings-value">{money(toMoney(todayKwh ?? 0))}</p>
          </>
        )}
        {typical != null && (
          <Meter
            share={(todayKwh ?? 0) / typical}
            label={heroShowsMoney ? `Hoje, de um dia normal (${money(toMoney(typical))})` : `De um dia normal (${money(toMoney(typical))})`}
          />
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

      <Payback totalKwh={energy.total_kwh} typicalKwh={typical} today={today} />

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
