const number = (digits) =>
  new Intl.NumberFormat("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits });

const formatters = [number(0), number(1), number(2)];

export function fmt(value, digits = 0) {
  return value == null ? "—" : formatters[digits].format(value);
}

/** Potência em W abaixo de 1 kW, em kW acima. Devolve [valor, unidade]. */
export function power(watts) {
  if (watts == null) return ["—", "W"];
  return watts >= 1000 ? [fmt(watts / 1000, 2), "kW"] : [fmt(watts), "W"];
}

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** "2026-11-17" -> "17/11" */
export const shortDate = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

/** "2026-11-17" -> "17/11/2026" */
export const longDate = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;

/** "2026-11" -> "nov/26" */
export const shortMonth = (iso) => `${MONTHS[Number(iso.slice(5, 7)) - 1]}/${iso.slice(2, 4)}`;

/** minutos desde 00:00 -> "HH:MM" */
export const clock = (minute) =>
  `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;

/** Soma `days` a uma data ISO, sem passar por fuso horário. */
export function addDays(iso, days) {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** 12.5 -> "R$ 12,50" */
export const money = (value) => (value == null ? "—" : brl.format(value));
