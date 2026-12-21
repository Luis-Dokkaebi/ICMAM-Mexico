import { describe, expect, test } from "vitest";
import { arrFromMrr, cac, churnRate, grossMargin, ltv, nrr, paybackMonths, runwayMonths, takeRate } from "@/lib/metrics";

describe("metrics", () => {
  test("ARR is recurring MRR times 12", () => expect(arrFromMrr(1000)).toBe(12000));
  test("ARR rejects negative MRR", () => expect(arrFromMrr(-1)).toBeNull());
  test("take rate divides transactional revenue by GMV", () => expect(takeRate(40, 10000)).toBeCloseTo(0.004));
  test("take rate returns null when GMV is zero", () => expect(takeRate(10, 0)).toBeNull());
  test("CAC divides spend by new customers", () => expect(cac(3000, 2)).toBe(1500));
  test("CAC returns null with zero new customers", () => expect(cac(3000, 0)).toBeNull());
  test("gross margin", () => expect(grossMargin(1000, 350)).toBeCloseTo(0.65));
  test("gross margin null on zero revenue", () => expect(grossMargin(0, 10)).toBeNull());
  test("churn rate", () => expect(churnRate(3, 100)).toBeCloseTo(0.03));
  test("NRR includes expansion, contraction and churn", () => expect(nrr(1000, 200, 50, 100)).toBeCloseTo(1.05));
  test("NRR null on zero start", () => expect(nrr(0, 1, 1, 1)).toBeNull());
  test("LTV is contribution margin over churn", () => expect(ltv(480, 0.65, 0.03)).toBeCloseTo(10400));
  test("LTV null with zero churn", () => expect(ltv(480, 0.65, 0)).toBeNull());
  test("payback months", () => expect(paybackMonths(1560, 480, 0.65)).toBeCloseTo(5));
  test("payback null when no gross profit", () => expect(paybackMonths(1000, 0, 0.5)).toBeNull());
  test("runway infinite when not burning", () => expect(runwayMonths(1000, -5)).toBe(Number.POSITIVE_INFINITY));
  test("runway divides cash by burn", () => expect(runwayMonths(100000, 10000)).toBe(10));
  test("runway null for negative cash", () => expect(runwayMonths(-1, 10)).toBeNull());
});
