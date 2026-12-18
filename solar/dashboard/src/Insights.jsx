import { addDays, longDate, money, shortDate, shortMonth } from "./format.js";

const whole = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
/** 12000 -> "R$ 12.000" (sem centavos: para valores grandes e projeções). */
export const moneyWhole = (value) => (value == null ? "—" : whole.format(value));
const compact = (value) => (value >= 1000 ? `R$ ${String(Math.round(value / 100) / 10).replace(".", ",")} mil` : whole.format(value));

const dayNumber = (iso) => Math.round(Date.parse(`${iso}T12:00:00Z`) / 86_400_000);
const daysBetween = (a, b) => dayNumber(b) - dayNumber(a);

/** "2 anos e 5 meses" a partir de um número de dias. */
export function spanText(days) {
  const years = Math.floor(days / 365);
  const months = Math.round((days % 365) / 30.4);
  const parts = [
    years ? `${years} ${years === 1 ? "ano" : "anos"}` : null,
    months ? `${months} ${months === 1 ? "mês" : "meses"}` : null,
  ].filter(Boolean);
  return parts.join(" e ") || "menos de 1 mês";
}

/** Linha de destaques curtos (rótulo em cima, valor embaixo) que explica um gráfico. */
export function Facts({ items }) {
  const shown = items.filter((item) => item && item.value != null);
  if (!shown.length) return null;
  return (
    <dl className="facts">
      {shown.map((item) => (
        <div key={item.label} className={item.tone ? `fact tone-${item.tone}` : "fact"}>
          <dt>{item.label}</dt>
          <dd>
            {item.value}
            {item.note && <small>{item.note}</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Kpi({ icon, label, value, children, share }) {
  return (
    <div className="kpi">
      <div className="kpi-label">
        <span aria-hidden="true">{icon}</span> {label}
      </div>
      <div className="kpi-value">{value}</div>
      {share != null && (
        <div className="kpi-bar" role="img" aria-label={`${Math.round(share * 100)}% de um dia normal`}>
          <span style={{ width: `${Math.round(Math.min(1, Math.max(0, share)) * 100)}%` }} />
        </div>
      )}
      <div className="kpi-note">{children}</div>
    </div>
  );
}

/** Quatro indicadores em reais, cada um com uma frase que diz o que o número significa. */
export function Kpis({ today, month, total, typical, monthForecast, totalKwh, showToday }) {
  return (
    <section className="kpis" aria-label="Resumo da economia">
      {showToday && (
        <Kpi icon="☀️" label="Hoje" value={money(today)} share={typical ? today / typical : null}>
          {typical ? (
            <>
              <strong>{Math.round((today / typical) * 100)}%</strong> de um dia normal ({money(typical)})
            </>
          ) : (
            "Economia das placas até agora"
          )}
        </Kpi>
      )}
      <Kpi icon="📅" label="Este mês" value={money(month)}>
        {monthForecast != null ? (
          <>
            Nesse ritmo fecha o mês em <strong>{moneyWhole(monthForecast)}</strong>
          </>
        ) : (
          "Economia acumulada no mês"
        )}
      </Kpi>
      <Kpi icon="🏠" label="Desde a instalação" value={moneyWhole(total)}>
        {totalKwh != null ? `${Math.round(totalKwh).toLocaleString("pt-BR")} kWh que não vieram da rede` : "Total economizado"}
      </Kpi>
      {typical != null && (
        <Kpi icon="📈" label="Por ano" value={moneyWhole(typical * 365)}>
          Estimativa: {money(typical)} por dia × 365 dias
        </Kpi>
      )}
    </section>
  );
}

/**
 * Retorno do investimento: o que já voltou (linha cheia), a projeção no ritmo atual (tracejada) e o custo do
 * sistema (linha horizontal). O cruzamento é o mês em que o sistema se paga; dali para cima é lucro.
 */
export function PaybackCard({ cost, saved, perDay, today, startDate, history, basisDays }) {
  if (!cost || saved == null) return null;
  const left = Math.max(0, cost - saved);
  const paid = left === 0;
  const canProject = perDay > 0;
  const daysLeft = canProject ? Math.ceil(left / perDay) : null;
  const payoffDate = canProject ? addDays(today, daysLeft) : null;
  const percent = Math.min(100, Math.round((saved / cost) * 100));

  // --- gráfico ---------------------------------------------------------------
  const W = 340;
  const H = 210;
  const pad = { l: 8, r: 8, t: 26, b: 24 };
  const start = startDate && startDate < today ? startDate : addDays(today, -30);
  const elapsed = Math.max(1, daysBetween(start, today));
  const horizon = canProject ? Math.max(elapsed * 1.15, (elapsed + daysLeft) * 1.22) : elapsed * 1.3;
  const yMax = Math.max(cost * 1.3, saved * 1.15);
  const x = (days) => pad.l + (Math.min(days, horizon) / horizon) * (W - pad.l - pad.r);
  const y = (value) => H - pad.b - (Math.min(value, yMax) / yMax) * (H - pad.t - pad.b);
  const past = [[0, Math.max(0, saved - (history ?? []).reduce((sum, p) => sum + p.value, 0))]];
  for (const p of history ?? []) past.push([Math.max(0, daysBetween(start, p.date)), past[past.length - 1][1] + p.value]);
  past.push([elapsed, saved]);
  const pastPath = past.map(([d, v], i) => `${i ? "L" : "M"}${x(d).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const endValue = saved + (canProject ? perDay * (horizon - elapsed) : 0);
  const payoffX = canProject ? x(elapsed + daysLeft) : null;
  const years = [];
  for (let yr = Number(start.slice(0, 4)) + 1; ; yr++) {
    const d = daysBetween(start, `${yr}-01-01`);
    if (d >= horizon) break;
    if (d > 0) years.push([d, yr]);
  }
  const stepYears = Math.max(1, Math.ceil(years.length / 5));

  return (
    <section className="card payback">
      <h3>Quando o sistema se paga</h3>
      <p className="subtitle">
        Custou {moneyWhole(cost)}. Cada real economizado na conta de luz devolve um pedaço desse valor.
      </p>

      <div className="payback-head">
        <div>
          <span className="payback-big">{percent}%</span>
          <span className="payback-sub">já voltou</span>
        </div>
        <div className="payback-track" role="img" aria-label={`${percent}% do investimento já voltou`}>
          <span style={{ width: `${Math.max(2, percent)}%` }} />
        </div>
      </div>

      <svg className="payback-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Projeção de retorno do investimento">
        {/* lucro: área acima do custo depois do mês de quitação */}
        {canProject && !paid && (
          <path
            className="pb-profit"
            d={`M${payoffX.toFixed(1)},${y(cost).toFixed(1)} L${x(horizon).toFixed(1)},${y(endValue).toFixed(1)} L${x(horizon).toFixed(1)},${y(cost).toFixed(1)} Z`}
          />
        )}
        <line className="pb-axis" x1={pad.l} x2={W - pad.r} y1={y(0)} y2={y(0)} />
        {years
          .filter((_, i) => i % stepYears === 0)
          .map(([d, yr]) => (
            <g key={yr}>
              <line className="pb-grid" x1={x(d)} x2={x(d)} y1={pad.t} y2={y(0)} />
              <text className="pb-tick" x={x(d)} y={H - 6} textAnchor="middle">
                {yr}
              </text>
            </g>
          ))}
        <line className="pb-cost" x1={pad.l} x2={W - pad.r} y1={y(cost)} y2={y(cost)} />
        <text className="pb-cost-label" x={pad.l + 2} y={y(cost) + 14}>
          Custo do sistema · {moneyWhole(cost)}
        </text>
        {canProject && (
          <line className="pb-projection" x1={x(elapsed)} y1={y(saved)} x2={x(horizon)} y2={y(endValue)} />
        )}
        <path className="pb-past" d={pastPath} />
        {canProject && !paid && (
          <g>
            <line className="pb-drop" x1={payoffX} x2={payoffX} y1={y(cost)} y2={y(0)} />
            <circle className="pb-dot pb-dot-goal" cx={payoffX} cy={y(cost)} r="5.5" />
            <text className="pb-goal-label" x={payoffX - 9} y={y(cost) - 8} textAnchor="end">
              Se paga em {shortMonth(payoffDate)}
            </text>
            <text className="pb-profit-label" x={W - pad.r - 2} y={pad.t - 10} textAnchor="end">
              daqui pra cima é lucro ↗
            </text>
          </g>
        )}
        <circle className="pb-dot" cx={x(elapsed)} cy={y(saved)} r="5" />
        <text className="pb-now-label" x={x(elapsed) + 12} y={Math.min(y(saved) + 5, y(0) - 6)}>
          Hoje · {compact(saved)}
        </text>
      </svg>
      <p className="payback-legend">
        <span className="lg lg-past" /> já economizado
        <span className="lg lg-proj" /> projeção
        <span className="lg lg-cost" /> custo
      </p>

      <Facts
        items={[
          { label: "Já voltou", value: moneyWhole(saved) },
          paid ? { label: "Situação", value: "Sistema pago", tone: "good" } : { label: "Falta", value: moneyWhole(left) },
          canProject && !paid ? { label: "Prazo", value: spanText(daysLeft), note: `até ${shortMonth(payoffDate)}` } : null,
          canProject ? { label: "Depois de pago", value: `${moneyWhole(perDay * 365)}/ano`, tone: "good" } : null,
        ]}
      />
      <p className="subtitle payback-note">
        {canProject
          ? `Projeção com a média ${basisDays ? `dos últimos ${basisDays} dias` : "recente"} (${money(perDay)} por dia), sem contar reajustes da tarifa. Meses de chuva geram menos e a conta de luz tende a subir, então a data pode mudar.`
          : "A projeção aparece quando houver alguns dias completos de histórico."}
      </p>
    </section>
  );
}

/** Destaques do dia (pico, início e fim da geração) a partir das amostras. */
export function dayFacts(points, kwh, tariff) {
  const live = points.filter((p) => p.pac_w > 0);
  if (!live.length) return [];
  const peak = live.reduce((best, p) => (p.pac_w > best.pac_w ? p : best), live[0]);
  return [
    { label: "Pico", value: `${Math.round(peak.pac_w).toLocaleString("pt-BR")} W`, note: `às ${peak.time}` },
    { label: "Começou", value: live[0].time },
    { label: "Última geração", value: live[live.length - 1].time },
    kwh != null ? { label: "Gerou", value: `${String(Math.round(kwh * 10) / 10).replace(".", ",")} kWh`, note: money(kwh * tariff) } : null,
  ];
}

/** Destaques de uma série por período (média, melhor, pior). */
export function periodFacts(rows, labelKey, formatLabel, unitLabel) {
  const known = rows.filter((r) => r.value != null);
  if (known.length < 2) return [];
  const best = known.reduce((a, b) => (b.value > a.value ? b : a));
  const worst = known.reduce((a, b) => (b.value < a.value ? b : a));
  const mean = known.reduce((sum, r) => sum + r.value, 0) / known.length;
  return [
    { label: `Média por ${unitLabel}`, value: money(mean) },
    { label: `Melhor ${unitLabel}`, value: money(best.value), note: formatLabel(best[labelKey]), tone: "good" },
    { label: `Pior ${unitLabel}`, value: money(worst.value), note: formatLabel(worst[labelKey]) },
    { label: "Soma do período", value: money(known.reduce((sum, r) => sum + r.value, 0)) },
  ];
}

export { shortDate, longDate };
