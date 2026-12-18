import { useRef, useState } from "react";
import { useApi } from "./api.js";
import { DayChart, PeriodBars } from "./Charts.jsx";
import { addDays, fmt, longDate, money, power, shortDate, shortMonth } from "./format.js";
import HouseHero from "./hero/HouseHero.jsx";
import { Facts, Kpis, PaybackCard, dayFacts, periodFacts } from "./Insights.jsx";
import { SETTINGS } from "./settings.js";
import { useWeather } from "./weather.js";

const RANGES = [7, 30, 90];
const NO_POINTS = [];
const toMoney = (kwh) => (kwh == null ? null : kwh * SETTINGS.tariff);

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
  const history = useApi("daily", { device, days: 90 });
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
  const withMoney = (rows) => rows.map((r) => ({ ...r, value: toMoney(r.energy_kwh) }));
  // Meses anteriores à instalação não ocupam espaço no gráfico.
  const months = monthly.data ?? [];
  const firstMonth = months.findIndex((r) => r.energy_kwh != null);
  const shownMonths = firstMonth < 0 ? months : months.slice(firstMonth);

  const mean = (rows) => {
    const known = rows.filter((r) => r.value != null);
    return known.length > 1 ? known.reduce((sum, r) => sum + r.value, 0) / known.length : null;
  };
  const dailyRows = withMoney(daily.data ?? []);
  const monthRows = withMoney(shownMonths);
  const shownDayKwh = (history.data ?? []).find((r) => r.date === shownDate)?.energy_kwh ?? null;
  // Projeções usam o histórico mais longo disponível (até 90 dias completos), menos sensível a uma semana boa.
  const longDays = (history.data ?? []).filter((r) => r.date !== today && r.energy_kwh != null);
  const longRun = longDays.length ? longDays.reduce((sum, r) => sum + r.energy_kwh, 0) / longDays.length : typical;
  const firstMonthRow = shownMonths.find((r) => r.energy_kwh != null);
  const firstDay = longDays.length && longDays.length < 88 ? longDays[0].date : firstMonthRow ? `${firstMonthRow.month}-01` : null;
  // Meses já fechados viram pontos da linha "já economizado" (o mês atual termina no ponto de hoje).
  const paybackHistory = shownMonths
    .filter((r) => r.energy_kwh != null && r.month < today.slice(0, 7))
    .map((r) => ({ date: addDays(`${r.month}-28`, 4).slice(0, 8) + "01", value: toMoney(r.energy_kwh) }));
  const daysInMonth = new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)), 0)).getUTCDate();
  const monthForecast =
    typical != null && energy.month_kwh != null
      ? toMoney(energy.month_kwh + typical * Math.max(0, daysInMonth - Number(today.slice(8, 10))))
      : null;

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

      <Kpis
        showToday
        today={toMoney(todayKwh ?? 0)}
        month={toMoney(energy.month_kwh)}
        total={toMoney(energy.total_kwh)}
        totalKwh={energy.total_kwh}
        typical={typical != null ? toMoney(typical) : null}
        monthForecast={monthForecast}
      />

      <PaybackCard
        cost={SETTINGS.systemCost}
        saved={toMoney(energy.total_kwh)}
        perDay={toMoney(longRun)}
        today={today}
        startDate={firstDay}
        history={paybackHistory}
        basisDays={longDays.length}
      />

      <div className="filters">
        <div>
          <h2>Como foi o dia</h2>
          <p className="subtitle">A curva sobe com o Sol e cai com nuvem ou fim de tarde</p>
        </div>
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
        subtitle={`Em watts, ${dayLabel}. Quanto mais alta a curva, mais energia.`}
        points={points}
        dataKey="pac_w"
        unit="W"
        color="var(--sun)"
        area
        summary={<Facts items={dayFacts(points, shownDate === today ? todayKwh : shownDayKwh, SETTINGS.tariff)} />}
      />
      <Equivalents kwh={todayKwh} />
      <Weather weather={weather} />

      <h2>Economia por período</h2>
      <p className="subtitle section-note">Cada coluna é quanto as placas economizaram. A verde é a melhor; a linha tracejada é a média.</p>
      <PeriodBars
        title="Dia a dia"
        subtitle={`Em reais, últimos ${days} dias`}
        rows={dailyRows}
        labelKey="date"
        valueKey="value"
        valueLabel="Economia"
        format={money}
        detail={(r) => `${fmt(r.energy_kwh, 1)} kWh gerados`}
        formatLabel={shortDate}
        formatTitle={longDate}
        average={mean(dailyRows)}
        summary={<Facts items={periodFacts(dailyRows, "date", shortDate, "dia")} />}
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
        title="Mês a mês"
        subtitle="Em reais. O primeiro mês (instalação) e o atual são parciais."
        rows={monthRows}
        labelKey="month"
        valueKey="value"
        valueLabel="Economia"
        format={money}
        detail={(r) => `${fmt(r.energy_kwh, 1)} kWh gerados`}
        formatLabel={shortMonth}
        formatTitle={shortMonth}
        summary={<Facts items={periodFacts(monthRows.slice(1, -1), "month", shortMonth, "mês")} />}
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
