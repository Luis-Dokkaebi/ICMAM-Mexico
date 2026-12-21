/**
 * Fórmulas de métricas (sección 5). Funciones puras: devuelven null cuando el cálculo no es válido
 * (división entre cero, datos negativos), para que la UI muestre "pendiente de medición" en vez de inventar.
 */

const isFiniteNonNegative = (...values: number[]): boolean =>
  values.every((v) => Number.isFinite(v) && v >= 0);

/** ARR = MRR recurrente × 12. Solo suscripciones: no incluye transaccional ni proyectos únicos. */
export function arrFromMrr(recurringMrr: number): number | null {
  return isFiniteNonNegative(recurringMrr) ? recurringMrr * 12 : null;
}

/** Take rate = ingresos transaccionales / volumen transaccionado (GMV). */
export function takeRate(transactionalRevenue: number, gmv: number): number | null {
  if (!isFiniteNonNegative(transactionalRevenue, gmv) || gmv === 0) return null;
  return transactionalRevenue / gmv;
}

/** CAC = gasto comercial y de marketing atribuible / nuevos clientes adquiridos. */
export function cac(attributableSpend: number, newCustomers: number): number | null {
  if (!isFiniteNonNegative(attributableSpend, newCustomers) || newCustomers === 0) return null;
  return attributableSpend / newCustomers;
}

/** Margen bruto = (ingresos − costos directos) / ingresos. */
export function grossMargin(revenue: number, directCosts: number): number | null {
  if (!isFiniteNonNegative(revenue, directCosts) || revenue === 0) return null;
  return (revenue - directCosts) / revenue;
}

/** Churn = clientes (o ingresos) perdidos en el periodo / base al inicio del periodo. */
export function churnRate(lost: number, startOfPeriod: number): number | null {
  if (!isFiniteNonNegative(lost, startOfPeriod) || startOfPeriod === 0) return null;
  return lost / startOfPeriod;
}

/** NRR de una cohorte = (MRR inicial + expansión − contracción − cancelación) / MRR inicial. */
export function nrr(
  startMrr: number,
  expansion: number,
  contraction: number,
  churned: number,
): number | null {
  if (!isFiniteNonNegative(startMrr, expansion, contraction, churned) || startMrr === 0) return null;
  return (startMrr + expansion - contraction - churned) / startMrr;
}

/** LTV = margen de contribución mensual por cliente / churn mensual. */
export function ltv(monthlyRevenuePerCustomer: number, margin: number, monthlyChurn: number): number | null {
  if (!isFiniteNonNegative(monthlyRevenuePerCustomer, margin, monthlyChurn) || monthlyChurn === 0) return null;
  return (monthlyRevenuePerCustomer * margin) / monthlyChurn;
}

/** Payback CAC (meses) = CAC / margen bruto mensual por cliente. */
export function paybackMonths(cacValue: number, monthlyRevenuePerCustomer: number, margin: number): number | null {
  const monthlyGrossProfit = monthlyRevenuePerCustomer * margin;
  if (!isFiniteNonNegative(cacValue, monthlyRevenuePerCustomer, margin) || monthlyGrossProfit === 0) return null;
  return cacValue / monthlyGrossProfit;
}

/** Runway (meses) = caja / burn neto mensual. Infinity si la operación no consume caja. */
export function runwayMonths(cash: number, monthlyNetBurn: number): number | null {
  if (!Number.isFinite(cash) || !Number.isFinite(monthlyNetBurn) || cash < 0) return null;
  if (monthlyNetBurn <= 0) return Number.POSITIVE_INFINITY;
  return cash / monthlyNetBurn;
}

export const METRIC_DEFINITIONS = [
  { key: "MRR", name: "Ingreso recurrente mensual", formula: "Σ suscripciones activas del mes", note: "Separar suscripciones de ingresos transaccionales y proyectos únicos." },
  { key: "ARR", name: "Ingreso recurrente anual", formula: "ARR = MRR recurrente × 12", note: "Solo cuando el MRR sea representativo. Implementaciones únicas no cuentan como ARR." },
  { key: "GMV", name: "Volumen bruto transaccionado", formula: "Σ valor de operaciones procesadas", note: "GMV no equivale a ingresos." },
  { key: "Take rate", name: "Tasa de captura", formula: "Ingresos transaccionales / GMV", note: "Medir por rail, proveedor y segmento." },
  { key: "CAC", name: "Costo de adquisición de cliente", formula: "Gasto comercial y marketing atribuible / nuevos clientes", note: "Incluir salarios comerciales atribuibles, no solo pauta." },
  { key: "LTV", name: "Valor de vida del cliente", formula: "(Ingreso mensual por cliente × margen) / churn mensual", note: "Es margen de contribución esperado, no ingreso bruto." },
  { key: "Margen bruto", name: "Margen bruto", formula: "(Ingresos − costos directos) / ingresos", note: "Costos directos: proveedores de pago, infraestructura, soporte de implementación." },
  { key: "Churn", name: "Cancelación", formula: "Clientes (o MRR) perdidos / base inicial del periodo", note: "Reportar churn de logos y de ingresos por separado." },
  { key: "NRR", name: "Retención neta de ingresos", formula: "(MRR inicial + expansión − contracción − cancelación) / MRR inicial", note: "Por cohorte; requiere al menos 12 meses de historia para ser concluyente." },
  { key: "Payback CAC", name: "Recuperación del CAC", formula: "CAC / (ingreso mensual por cliente × margen)", note: "En meses." },
  { key: "Burn", name: "Burn rate", formula: "Salidas de caja − entradas de caja (mensual)", note: "Consumo neto de caja." },
  { key: "Runway", name: "Pista de operación", formula: "Caja disponible / burn neto mensual", note: "En meses; recalcular cada mes." },
] as const;
