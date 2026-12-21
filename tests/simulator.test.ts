import { describe, expect, test } from "vitest";
import { DEFAULT_INPUTS, applyScenario, clampInputs, projectMonths, runAllScenarios, runScenario } from "@/lib/simulator";

describe("simulator", () => {
  test("projects one row per month", () => {
    expect(projectMonths(DEFAULT_INPUTS)).toHaveLength(DEFAULT_INPUTS.months);
  });

  test("customers follow churn and acquisition recurrence", () => {
    const rows = projectMonths({ ...DEFAULT_INPUTS, startCustomers: 10, newCustomersPerMonth: 2, monthlyChurn: 0.1, months: 2 });
    expect(rows[0]?.customers).toBeCloseTo(11);
    expect(rows[1]?.customers).toBeCloseTo(11.9);
  });

  test("cash decreases by net burn", () => {
    const i = { ...DEFAULT_INPUTS, months: 1, startCustomers: 0, newCustomersPerMonth: 1, arpaUsd: 1000, gmvPerCustomerUsd: 0, grossMargin: 0.5, cacUsd: 500, fixedCostsUsd: 2000, startingCashUsd: 10000, monthlyChurn: 0 };
    const [row] = projectMonths(i);
    expect(row?.netBurn).toBeCloseTo(2000 + 500 - 500);
    expect(row?.cash).toBeCloseTo(8000);
  });

  test("ARR excludes transactional revenue", () => {
    const r = runScenario({ ...DEFAULT_INPUTS, arpaUsd: 0, months: 3 }, "base");
    expect(r.endingArr).toBe(0);
  });

  test("conservative scenario is worse than optimistic on ending customers", () => {
    const all = runAllScenarios(DEFAULT_INPUTS);
    expect(all.conservador.endingCustomers).toBeLessThan(all.base.endingCustomers);
    expect(all.base.endingCustomers).toBeLessThan(all.optimista.endingCustomers);
  });

  test("scenario factors apply to base", () => {
    const s = applyScenario(DEFAULT_INPUTS, "conservador");
    expect(s.newCustomersPerMonth).toBeCloseTo(DEFAULT_INPUTS.newCustomersPerMonth * 0.6);
    expect(s.monthlyChurn).toBeCloseTo(DEFAULT_INPUTS.monthlyChurn * 1.5);
  });

  test("clamps invalid inputs into limits", () => {
    const c = clampInputs({ ...DEFAULT_INPUTS, monthlyChurn: 5, months: 999, arpaUsd: Number.NaN });
    expect(c.monthlyChurn).toBe(1);
    expect(c.months).toBe(60);
    expect(c.arpaUsd).toBe(0);
  });

  test("detects cash-out month when burning heavily", () => {
    const r = runScenario({ ...DEFAULT_INPUTS, startingCashUsd: 10000, fixedCostsUsd: 50000 }, "base");
    expect(r.cashOutMonth).toBe(1);
  });

  test("LTV to CAC null when CAC is zero", () => {
    expect(runScenario({ ...DEFAULT_INPUTS, cacUsd: 0 }, "base").ltvToCac).toBeNull();
  });
});
