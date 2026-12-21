import { arrFromMrr, ltv, paybackMonths, runwayMonths } from "./metrics";

/**
 * Simulador de escenarios (sección 4.F). Todo resultado es SIMULACIÓN basada en supuestos editables,
 * nunca un pronóstico garantizado.
 */
export interface SimulatorInputs {
  readonly startCustomers: number;
  readonly newCustomersPerMonth: number;
  /** Suscripción mensual promedio por cliente (USD). */
  readonly arpaUsd: number;
  /** GMV mensual promedio por cliente (USD). */
  readonly gmvPerCustomerUsd: number;
  /** Fracción, p. ej. 0.004 = 0.4 %. */
  readonly takeRate: number;
  /** Fracción, p. ej. 0.65 = 65 %. */
  readonly grossMargin: number;
  readonly cacUsd: number;
  /** Fracción mensual, p. ej. 0.03 = 3 %. */
  readonly monthlyChurn: number;
  readonly fixedCostsUsd: number;
  readonly startingCashUsd: number;
  readonly months: number;
}

export type ScenarioKey = "conservador" | "base" | "optimista";

export const SCENARIO_LABELS: Record<ScenarioKey, string> = {
  conservador: "Conservador",
  base: "Base",
  optimista: "Optimista",
};

/** Multiplicadores visibles aplicados al escenario base. */
export const SCENARIO_FACTORS: Record<ScenarioKey, { readonly newCustomers: number; readonly churn: number; readonly arpa: number; readonly takeRate: number }> = {
  conservador: { newCustomers: 0.6, churn: 1.5, arpa: 0.9, takeRate: 0.8 },
  base: { newCustomers: 1, churn: 1, arpa: 1, takeRate: 1 },
  optimista: { newCustomers: 1.4, churn: 0.7, arpa: 1.1, takeRate: 1.15 },
};

export const DEFAULT_INPUTS: SimulatorInputs = {
  startCustomers: 0,
  newCustomersPerMonth: 3,
  arpaUsd: 400,
  gmvPerCustomerUsd: 20000,
  takeRate: 0.004,
  grossMargin: 0.65,
  cacUsd: 1500,
  monthlyChurn: 0.03,
  fixedCostsUsd: 18000,
  startingCashUsd: 250000,
  months: 24,
};

export const INPUT_LIMITS: Record<keyof SimulatorInputs, { readonly min: number; readonly max: number }> = {
  startCustomers: { min: 0, max: 10000 },
  newCustomersPerMonth: { min: 0, max: 1000 },
  arpaUsd: { min: 0, max: 100000 },
  gmvPerCustomerUsd: { min: 0, max: 100000000 },
  takeRate: { min: 0, max: 0.2 },
  grossMargin: { min: 0, max: 1 },
  cacUsd: { min: 0, max: 1000000 },
  monthlyChurn: { min: 0, max: 1 },
  fixedCostsUsd: { min: 0, max: 10000000 },
  startingCashUsd: { min: 0, max: 1000000000 },
  months: { min: 1, max: 60 },
};

export interface MonthRow {
  readonly month: number;
  readonly customers: number;
  readonly recurringMrr: number;
  readonly transactionalRevenue: number;
  readonly gmv: number;
  readonly revenue: number;
  readonly grossProfit: number;
  readonly acquisitionSpend: number;
  readonly netBurn: number;
  readonly cash: number;
}

export interface ScenarioResult {
  readonly key: ScenarioKey;
  readonly inputs: SimulatorInputs;
  readonly rows: readonly MonthRow[];
  readonly endingArr: number | null;
  readonly endingCustomers: number;
  readonly ltv: number | null;
  readonly ltvToCac: number | null;
  readonly paybackMonths: number | null;
  readonly breakevenMonth: number | null;
  readonly cashOutMonth: number | null;
  readonly runwayAtEnd: number | null;
}

export function clampInputs(inputs: SimulatorInputs): SimulatorInputs {
  const entries = Object.entries(inputs) as [keyof SimulatorInputs, number][];
  return Object.fromEntries(
    entries.map(([k, v]) => {
      const { min, max } = INPUT_LIMITS[k];
      const safe = Number.isFinite(v) ? v : min;
      const clamped = Math.min(max, Math.max(min, safe));
      return [k, k === "months" ? Math.round(clamped) : clamped];
    }),
  ) as unknown as SimulatorInputs;
}

export function applyScenario(base: SimulatorInputs, key: ScenarioKey): SimulatorInputs {
  const f = SCENARIO_FACTORS[key];
  return clampInputs({
    ...base,
    newCustomersPerMonth: base.newCustomersPerMonth * f.newCustomers,
    monthlyChurn: base.monthlyChurn * f.churn,
    arpaUsd: base.arpaUsd * f.arpa,
    takeRate: base.takeRate * f.takeRate,
  });
}

export function projectMonths(raw: SimulatorInputs): readonly MonthRow[] {
  const i = clampInputs(raw);
  const rows: MonthRow[] = [];
  let customers = i.startCustomers;
  let cash = i.startingCashUsd;
  for (let month = 1; month <= i.months; month += 1) {
    customers = customers * (1 - i.monthlyChurn) + i.newCustomersPerMonth;
    const recurringMrr = customers * i.arpaUsd;
    const gmv = customers * i.gmvPerCustomerUsd;
    const transactionalRevenue = gmv * i.takeRate;
    const revenue = recurringMrr + transactionalRevenue;
    const grossProfit = revenue * i.grossMargin;
    const acquisitionSpend = i.newCustomersPerMonth * i.cacUsd;
    const netBurn = i.fixedCostsUsd + acquisitionSpend - grossProfit;
    cash -= netBurn;
    rows.push({ month, customers, recurringMrr, transactionalRevenue, gmv, revenue, grossProfit, acquisitionSpend, netBurn, cash });
  }
  return rows;
}

export function runScenario(base: SimulatorInputs, key: ScenarioKey): ScenarioResult {
  const inputs = applyScenario(base, key);
  const rows = projectMonths(inputs);
  const last = rows[rows.length - 1];
  const revenuePerCustomer = inputs.arpaUsd + inputs.gmvPerCustomerUsd * inputs.takeRate;
  const ltvValue = ltv(revenuePerCustomer, inputs.grossMargin, inputs.monthlyChurn);
  const breakeven = rows.find((r) => r.netBurn <= 0);
  const cashOut = rows.find((r) => r.cash < 0);
  return {
    key,
    inputs,
    rows,
    endingArr: last ? arrFromMrr(last.recurringMrr) : null,
    endingCustomers: last ? last.customers : inputs.startCustomers,
    ltv: ltvValue,
    ltvToCac: ltvValue !== null && inputs.cacUsd > 0 ? ltvValue / inputs.cacUsd : null,
    paybackMonths: paybackMonths(inputs.cacUsd, revenuePerCustomer, inputs.grossMargin),
    breakevenMonth: breakeven ? breakeven.month : null,
    cashOutMonth: cashOut ? cashOut.month : null,
    runwayAtEnd: last ? runwayMonths(Math.max(last.cash, 0), last.netBurn) : null,
  };
}

export function runAllScenarios(base: SimulatorInputs): Record<ScenarioKey, ScenarioResult> {
  return {
    conservador: runScenario(base, "conservador"),
    base: runScenario(base, "base"),
    optimista: runScenario(base, "optimista"),
  };
}
