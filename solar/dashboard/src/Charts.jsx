import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { clock, fmt } from "./format.js";

const AXIS = { fontSize: 11.5, fill: "var(--text-secondary)" };
const HEIGHT = 210;

function ChartTooltip({ active, payload, title, unit, digits, color }) {
  const value = active && payload?.[0]?.value;
  if (value == null || value === false) return null;
  return (
    <div className="tooltip">
      <div className="tooltip-title">{title(payload[0].payload)}</div>
      <div className="tooltip-value">
        <span className="swatch" style={{ background: color }} />
        {fmt(value, digits)} {unit}
      </div>
    </div>
  );
}

function Card({ title, subtitle, empty, table, summary, children }) {
  return (
    <section className="card">
      <h3>{title}</h3>
      <p className="subtitle">{subtitle}</p>
      {empty ? <p className="empty">Sem dados neste período.</p> : children}
      {!empty && summary}
      {!empty && table && (
        <details className="table-view">
          <summary>Ver tabela</summary>
          <div className="table-scroll">{table}</div>
        </details>
      )}
    </section>
  );
}

function DataTable({ rows, columns }) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.label}>{c.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {columns.map((c) => (
              <td key={c.label}>{c.value(row)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Uma grandeza ao longo do dia. Um gráfico por grandeza: escalas diferentes não dividem eixo. */
export function DayChart({ title, subtitle, points, dataKey, unit, digits = 0, color, area = false, summary }) {
  const Chart = area ? AreaChart : LineChart;
  const Series = area ? Area : Line;
  const first = points[0]?.minute ?? 360;
  const last = points[points.length - 1]?.minute ?? 1080;
  const ticks = [];
  for (let m = Math.ceil(first / 120) * 120; m <= last; m += 120) ticks.push(m);

  return (
    <Card
      title={title}
      subtitle={subtitle}
      empty={points.length === 0}
      summary={summary}
      table={
        <DataTable
          rows={points}
          columns={[
            { label: "Hora", value: (p) => p.time },
            { label: `${title} (${unit})`, value: (p) => fmt(p[dataKey], digits) },
          ]}
        />
      }
    >
      <ResponsiveContainer width="100%" height={HEIGHT}>
        <Chart data={points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--grid)" />
          <XAxis
            dataKey="minute"
            type="number"
            domain={[first, Math.max(last, first + 1)]}
            ticks={ticks}
            tickFormatter={clock}
            tick={AXIS}
            tickLine={false}
            axisLine={{ stroke: "var(--axis)" }}
          />
          <YAxis
            width={40}
            tick={AXIS}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => fmt(v)}
            domain={[0, "auto"]}
          />
          <Tooltip
            cursor={{ stroke: "var(--axis)" }}
            isAnimationActive={false}
            content={<ChartTooltip title={(p) => p.time} unit={unit} digits={digits} color={color} />}
          />
          <Series
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={color}
            fillOpacity={area ? 0.1 : 0}
            dot={false}
            activeDot={{ r: 5, fill: color, stroke: "var(--surface)", strokeWidth: 2 }}
            isAnimationActive={false}
            connectNulls
          />
        </Chart>
      </ResponsiveContainer>
    </Card>
  );
}

/**
 * Um valor por período (dia ou mês) em colunas: energia em kWh ou economia em reais.
 * `format` formata o valor no tooltip e na tabela; `detail` acrescenta uma linha ao tooltip.
 */
export function PeriodBars({ title, subtitle, rows, labelKey, valueKey, valueLabel, format, detail, formatLabel, formatTitle, controls, summary, average }) {
  const best = rows.reduce((top, r) => (r[valueKey] != null && (top == null || r[valueKey] > top) ? r[valueKey] : top), null);
  const interval = Math.max(0, Math.ceil(rows.length / 8) - 1);
  return (
    <Card
      title={title}
      subtitle={subtitle}
      empty={rows.every((r) => r[valueKey] == null)}
      summary={summary}
      table={
        <DataTable
          rows={[...rows].reverse()}
          columns={[
            { label: "Período", value: (r) => formatTitle(r[labelKey]) },
            { label: valueLabel, value: (r) => format(r[valueKey]) },
          ]}
        />
      }
    >
      {controls}
      <ResponsiveContainer width="100%" height={HEIGHT}>
        <BarChart data={rows} margin={{ top: 14, right: 8, bottom: 0, left: 0 }} barCategoryGap={2}>
          <CartesianGrid vertical={false} stroke="var(--grid)" />
          <XAxis
            dataKey={labelKey}
            tickFormatter={formatLabel}
            interval={interval}
            tick={AXIS}
            tickLine={false}
            axisLine={{ stroke: "var(--axis)" }}
          />
          <YAxis width={34} tick={AXIS} tickLine={false} axisLine={false} tickFormatter={(v) => fmt(v)} />
          <Tooltip
            cursor={{ fill: "var(--hover)" }}
            isAnimationActive={false}
            content={({ active, payload }) => {
              const row = active && payload?.[0]?.payload;
              if (!row || row[valueKey] == null) return null;
              return (
                <div className="tooltip">
                  <div className="tooltip-title">{formatTitle(row[labelKey])}</div>
                  <div className="tooltip-value">
                    <span className="swatch" style={{ background: "var(--series-1)" }} />
                    {format(row[valueKey])}
                  </div>
                  {detail && <div className="tooltip-title">{detail(row)}</div>}
                </div>
              );
            }}
          />
          <Bar
            dataKey={valueKey}
            fill="var(--series-1)"
            maxBarSize={24}
            radius={[4, 4, 0, 0]}
            isAnimationActive={false}
          >
            {rows.map((r, i) => (
              <Cell key={i} fill={best != null && r[valueKey] === best ? "var(--good)" : "var(--series-1)"} />
            ))}
          </Bar>
          {average != null && (
            <ReferenceLine
              y={average}
              stroke="var(--text-secondary)"
              strokeDasharray="4 4"
            />
          )}
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
