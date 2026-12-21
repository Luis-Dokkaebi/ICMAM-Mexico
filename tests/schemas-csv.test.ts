import { describe, expect, test } from "vitest";
import { csvCell, toCsv } from "@/lib/csv";
import { createRateLimiter } from "@/lib/rate-limit";
import { contactSchema, dealStageUpdateSchema, flattenErrors } from "@/lib/schemas";
import { fmtNum, fmtPct, fmtUsd, PENDING } from "@/lib/format";

const valid = {
  name: "Ana Pérez", email: "ANA@empresa.co", company: "Importadora Demo", country: "Colombia",
  interest: "Pay Mex Colombia (piloto empresarial)", message: "Queremos validar un flujo de importación recurrente.", consent: true, website: "",
};

describe("contact schema", () => {
  test("accepts valid input and normalizes email", () => {
    const r = contactSchema.safeParse(valid);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.email).toBe("ana@empresa.co");
  });
  test("rejects missing consent", () => expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  test("rejects angle brackets", () => expect(contactSchema.safeParse({ ...valid, name: "<script>" }).success).toBe(false));
  test("rejects filled honeypot", () => expect(contactSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false));
  test("rejects short message and returns field errors", () => {
    const r = contactSchema.safeParse({ ...valid, message: "hola" });
    expect(r.success).toBe(false);
    if (!r.success) expect(flattenErrors(r.error).message).toBeTruthy();
  });
});

describe("deal stage schema", () => {
  test("accepts known stage", () => expect(dealStageUpdateSchema.safeParse({ dealId: "D-001", stage: "Piloto" }).success).toBe(true));
  test("rejects unknown stage", () => expect(dealStageUpdateSchema.safeParse({ dealId: "D-001", stage: "IPO" }).success).toBe(false));
});

describe("csv", () => {
  test("neutralizes formula injection", () => expect(csvCell("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)"));
  test("quotes commas and quotes", () => expect(csvCell('a,"b"')).toBe('"a,""b"""'));
  test("empty for null", () => expect(csvCell(null)).toBe(""));
  test("keeps negative numbers intact", () => expect(csvCell(-5)).toBe("-5"));
  test("builds header and rows", () => {
    expect(toCsv([{ a: 1, b: "x" }], [{ key: "a", label: "A" }, { key: "b", label: "B" }])).toBe("A,B\r\n1,x");
  });
});

describe("rate limiter", () => {
  test("blocks after limit within window and resets after", () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow("ip", 0)).toBe(true);
    expect(allow("ip", 1)).toBe(true);
    expect(allow("ip", 2)).toBe(false);
    expect(allow("ip", 1500)).toBe(true);
  });
});

describe("format", () => {
  test("null shows pending label", () => {
    expect(fmtUsd(null)).toBe(PENDING);
    expect(fmtPct(null)).toBe(PENDING);
    expect(fmtNum(null)).toBe(PENDING);
  });
});
