import { describe, expect, test } from "vitest";
import { DEMO_DEALS } from "@/data/deals";
import { EVIDENCE_MATRIX } from "@/data/evidence";
import { UNIT_ORIGINAL_BY_NUMBER } from "@/data/founder-reference";
import { UNITS } from "@/data/units";

describe("data integrity", () => {
  test("portfolio has exactly 33 sequential units", () => {
    expect(UNITS.map((u) => u.n)).toEqual(Array.from({ length: 33 }, (_, i) => i + 1));
  });
  test("every unit has the founder's original reference", () => {
    UNITS.forEach((u) => expect(UNIT_ORIGINAL_BY_NUMBER[u.n]).toMatch(new RegExp(`^${u.n}\\. `)));
  });
  test("no unit claims production revenue or scaling", () => {
    expect(UNITS.filter((u) => u.stage === "Ingresos" || u.stage === "Escalamiento")).toHaveLength(0);
  });
  test("no technical claim is marked verified without evidence", () => {
    expect(EVIDENCE_MATRIX.filter((c) => c.status === "Verificado con evidencia")).toHaveLength(0);
  });
  test("all demo deals are labeled DEMO", () => {
    DEMO_DEALS.forEach((d) => expect(d.name.startsWith("DEMO")).toBe(true));
  });
});
