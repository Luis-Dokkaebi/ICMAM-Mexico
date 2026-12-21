const usd0 = new Intl.NumberFormat("es-MX", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num1 = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 1 });
const pct1 = new Intl.NumberFormat("es-MX", { style: "percent", maximumFractionDigits: 2 });

export const PENDING = "Pendiente de medición";

export function fmtUsd(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value) ? PENDING : usd0.format(value);
}

export function fmtNum(value: number | null | undefined): string {
  if (value === Number.POSITIVE_INFINITY) return "Sin consumo de caja";
  return value === null || value === undefined || !Number.isFinite(value) ? PENDING : num1.format(value);
}

export function fmtPct(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value) ? PENDING : pct1.format(value);
}

export function fmtCompactUsd(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (abs >= 1_000_000) return `${sign}$${num1.format(abs / 1_000_000)}M`;
  if (abs >= 1_000) return `${sign}$${num1.format(abs / 1_000)}K`;
  return `${sign}$${num1.format(abs)}`;
}
