"use client";

import { useMemo, useState } from "react";
import { CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fmtCompactUsd, fmtNum, fmtPct, fmtUsd } from "@/lib/format";
import {
  DEFAULT_INPUTS, INPUT_LIMITS, SCENARIO_FACTORS, SCENARIO_LABELS, clampInputs, runAllScenarios,
  type ScenarioKey, type SimulatorInputs,
} from "@/lib/simulator";

/** Slots categóricos 1–3 validados (paleta de referencia dataviz). */
const SCENARIO_COLORS: Record<ScenarioKey, string> = { conservador: "#f47230", base: "#257de0", optimista: "#00b894" };
const KEYS: readonly ScenarioKey[] = ["conservador", "base", "optimista"];

type FieldKind = "count" | "usd" | "pct";
const FIELDS: readonly { key: keyof SimulatorInputs; label: string; kind: FieldKind; step: number }[] = [
  { key: "startCustomers", label: "Clientes iniciales", kind: "count", step: 1 },
  { key: "newCustomersPerMonth", label: "Clientes nuevos por mes", kind: "count", step: 1 },
  { key: "arpaUsd", label: "Suscripción mensual por cliente (USD)", kind: "usd", step: 50 },
  { key: "gmvPerCustomerUsd", label: "GMV mensual por cliente (USD)", kind: "usd", step: 1000 },
  { key: "takeRate", label: "Take rate (%)", kind: "pct", step: 0.05 },
  { key: "grossMargin", label: "Margen bruto (%)", kind: "pct", step: 1 },
  { key: "cacUsd", label: "CAC (USD)", kind: "usd", step: 100 },
  { key: "monthlyChurn", label: "Churn mensual (%)", kind: "pct", step: 0.5 },
  { key: "fixedCostsUsd", label: "Costos fijos mensuales (USD)", kind: "usd", step: 1000 },
  { key: "startingCashUsd", label: "Caja inicial (USD)", kind: "usd", step: 10000 },
  { key: "months", label: "Horizonte (meses)", kind: "count", step: 1 },
];

const toDisplay = (kind: FieldKind, v: number) => (kind === "pct" ? Number((v * 100).toFixed(4)) : v);
const fromDisplay = (kind: FieldKind, v: number) => (kind === "pct" ? v / 100 : v);

export function ScenarioSimulator() {
  const [inputs, setInputs] = useState<SimulatorInputs>(DEFAULT_INPUTS);
  const [showTable, setShowTable] = useState(false);
  const results = useMemo(() => runAllScenarios(inputs), [inputs]);

  const chartData = useMemo(() => results.base.rows.map((r, i) => ({
    month: r.month,
    conservador: results.conservador.rows[i]?.cash ?? null,
    base: r.cash,
    optimista: results.optimista.rows[i]?.cash ?? null,
  })), [results]);

  const update = (key: keyof SimulatorInputs, kind: FieldKind, raw: string) => {
    const parsed = Number(raw);
    if (raw === "" || !Number.isFinite(parsed)) return;
    setInputs((prev) => clampInputs({ ...prev, [key]: fromDisplay(kind, parsed) }));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-dashed border-yellow-400 bg-yellow-50 px-4 py-3 text-sm font-semibold text-yellow-900">
        SIMULACIÓN · Resultados calculados a partir de supuestos editables. No es un pronóstico ni una promesa de resultados.
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <form className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4" onSubmit={(e) => e.preventDefault()} aria-label="Supuestos del escenario base">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-navy-900">Supuestos · escenario base</h2>
            <button type="button" onClick={() => setInputs(DEFAULT_INPUTS)} className="text-xs font-semibold text-sky-700 hover:underline">Restablecer</button>
          </div>
          {FIELDS.map((f) => {
            const lim = INPUT_LIMITS[f.key];
            return (
              <label key={f.key} className="grid gap-1 text-xs font-semibold text-slate-600">
                {f.label}
                <input type="number" inputMode="decimal" step={f.step}
                  min={toDisplay(f.kind, lim.min)} max={toDisplay(f.kind, lim.max)}
                  value={toDisplay(f.kind, inputs[f.key])}
                  onChange={(e) => update(f.key, f.kind, e.target.value)}
                  className="rounded-lg border border-slate-300 px-2 py-1.5 text-sm font-normal text-slate-900" />
              </label>
            );
          })}
        </form>

        <div className="space-y-6 min-w-0">
          <div className="grid gap-3 md:grid-cols-3">
            {KEYS.map((k) => {
              const r = results[k];
              return (
                <div key={k} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ background: SCENARIO_COLORS[k] }} aria-hidden />
                    <h3 className="font-bold text-navy-900">{SCENARIO_LABELS[k]}</h3>
                  </div>
                  <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                    <dt className="text-slate-500">ARR al cierre</dt><dd className="text-right font-semibold">{fmtUsd(r.endingArr)}</dd>
                    <dt className="text-slate-500">Clientes al cierre</dt><dd className="text-right font-semibold">{fmtNum(r.endingCustomers)}</dd>
                    <dt className="text-slate-500">LTV</dt><dd className="text-right font-semibold">{fmtUsd(r.ltv)}</dd>
                    <dt className="text-slate-500">LTV / CAC</dt><dd className="text-right font-semibold">{r.ltvToCac === null ? fmtNum(null) : `${fmtNum(r.ltvToCac)}×`}</dd>
                    <dt className="text-slate-500">Payback CAC</dt><dd className="text-right font-semibold">{r.paybackMonths === null ? fmtNum(null) : `${fmtNum(r.paybackMonths)} meses`}</dd>
                    <dt className="text-slate-500">Equilibrio operativo</dt><dd className="text-right font-semibold">{r.breakevenMonth ? `Mes ${r.breakevenMonth}` : "No en horizonte"}</dd>
                    <dt className="text-slate-500">Caja se agota</dt><dd className="text-right font-semibold">{r.cashOutMonth ? `Mes ${r.cashOutMonth}` : "No en horizonte"}</dd>
                  </dl>
                </div>
              );
            })}
          </div>

          <figure className="rounded-2xl border border-slate-200 bg-white p-4">
            <figcaption className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-navy-900">Caja proyectada por escenario (USD) · SIMULACIÓN</span>
              <button type="button" onClick={() => setShowTable((v) => !v)} className="text-xs font-semibold text-sky-700 hover:underline">
                {showTable ? "Ver gráfica" : "Ver tabla"}
              </button>
            </figcaption>
            {showTable ? (
              <div className="mt-3 max-h-80 overflow-auto">
                <table className="w-full text-right text-xs">
                  <thead className="sticky top-0 bg-white text-slate-500"><tr><th className="py-1 text-left">Mes</th>{KEYS.map((k) => <th key={k} className="py-1">{SCENARIO_LABELS[k]}</th>)}</tr></thead>
                  <tbody>{chartData.map((row) => (
                    <tr key={row.month} className="border-t border-slate-100"><td className="py-1 text-left">{row.month}</td>{KEYS.map((k) => <td key={k} className="py-1">{fmtUsd(row[k])}</td>)}</tr>
                  ))}</tbody>
                </table>
              </div>
            ) : (
              <div className="mt-3 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} label={{ value: "Mes", position: "insideBottomRight", offset: -2, fontSize: 11, fill: "#475569" }} />
                    <YAxis tickFormatter={(v: number) => fmtCompactUsd(v)} tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} width={60} />
                    <ReferenceLine y={0} stroke="#94a3b8" strokeDasharray="4 4" />
                    <Tooltip formatter={(v, name) => [fmtUsd(Number(v)), SCENARIO_LABELS[name as ScenarioKey] ?? String(name)]} labelFormatter={(m) => `Mes ${m}`} />
                    <Legend formatter={(v: string) => <span className="text-xs text-slate-700">{SCENARIO_LABELS[v as ScenarioKey]}</span>} />
                    {KEYS.map((k) => <Line key={k} type="monotone" dataKey={k} stroke={SCENARIO_COLORS[k]} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />)}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </figure>

          <details className="rounded-2xl border border-slate-200 bg-white p-4" open>
            <summary className="cursor-pointer text-sm font-bold text-navy-900">Fórmulas visibles</summary>
            <ul className="mt-3 space-y-1 font-mono text-xs text-slate-700">
              <li>clientes(t) = clientes(t−1) × (1 − churn) + nuevos</li>
              <li>MRR recurrente(t) = clientes(t) × suscripción mensual</li>
              <li>GMV(t) = clientes(t) × GMV por cliente · ingreso transaccional = GMV × take rate</li>
              <li>utilidad bruta = (MRR + transaccional) × margen bruto</li>
              <li>burn neto = costos fijos + nuevos × CAC − utilidad bruta</li>
              <li>caja(t) = caja(t−1) − burn neto</li>
              <li>ARR = MRR recurrente × 12 (no incluye transaccional ni proyectos únicos)</li>
              <li>LTV = (suscripción + GMV × take rate) × margen / churn · payback = CAC / ((suscripción + GMV × take rate) × margen)</li>
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              Escenarios = base × factores. Conservador: nuevos ×{SCENARIO_FACTORS.conservador.newCustomers}, churn ×{SCENARIO_FACTORS.conservador.churn}, suscripción ×{SCENARIO_FACTORS.conservador.arpa}, take rate ×{SCENARIO_FACTORS.conservador.takeRate}.
              Optimista: nuevos ×{SCENARIO_FACTORS.optimista.newCustomers}, churn ×{SCENARIO_FACTORS.optimista.churn}, suscripción ×{SCENARIO_FACTORS.optimista.arpa}, take rate ×{SCENARIO_FACTORS.optimista.takeRate}.
              Take rate base actual: {fmtPct(inputs.takeRate)}.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
