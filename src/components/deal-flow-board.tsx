"use client";

import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { RoleSelect, useRole } from "@/components/role-context";
import { toCsv } from "@/lib/csv";
import { fmtCompactUsd, fmtNum, fmtPct, fmtUsd } from "@/lib/format";
import { dealStageUpdateSchema } from "@/lib/schemas";
import { COUNTRIES, ROLES_CAN_EDIT_DEALS, STAGES, type Deal, type Stage } from "@/lib/types";

const SERIES_1 = "#257de0";

const CSV_COLUMNS: readonly { key: keyof Deal; label: string }[] = [
  { key: "id", label: "ID" }, { key: "name", label: "Proyecto" }, { key: "country", label: "País" },
  { key: "sector", label: "Sector" }, { key: "stage", label: "Etapa" }, { key: "capitalUsd", label: "Capital requerido USD" },
  { key: "useOfFunds", label: "Uso de fondos" }, { key: "customers", label: "Clientes" }, { key: "mrrUsd", label: "MRR USD" },
  { key: "retentionPct", label: "Retención %" }, { key: "cacUsd", label: "CAC USD" }, { key: "ltvUsd", label: "LTV USD" },
  { key: "grossMarginPct", label: "Margen bruto %" }, { key: "burnUsd", label: "Burn USD" }, { key: "runwayMonths", label: "Runway meses" },
  { key: "pipeline", label: "Pipeline" }, { key: "risks", label: "Riesgos" }, { key: "nextMilestone", label: "Siguiente hito" },
];

function downloadCsv(rows: readonly Deal[]) {
  const blob = new Blob(["\uFEFF" + toCsv(rows, CSV_COLUMNS)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "deal-flow-demo.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export function DealFlowBoard({ initialDeals }: { initialDeals: readonly Deal[] }) {
  const { role } = useRole();
  const canEdit = ROLES_CAN_EDIT_DEALS.includes(role);
  const [deals, setDeals] = useState<readonly Deal[]>(initialDeals);
  const [country, setCountry] = useState<string>("Todos");
  const [stage, setStage] = useState<string>("Todas");
  const [sector, setSector] = useState<string>("Todos");
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const sectors = useMemo(() => ["Todos", ...Array.from(new Set(initialDeals.map((d) => d.sector)))], [initialDeals]);

  const filtered = useMemo(() => deals.filter((d) =>
    (country === "Todos" || d.country === country) &&
    (stage === "Todas" || d.stage === stage) &&
    (sector === "Todos" || d.sector === sector) &&
    (query.trim() === "" || `${d.name} ${d.sector} ${d.risks}`.toLowerCase().includes(query.trim().toLowerCase())),
  ), [deals, country, stage, sector, query]);

  const chartData = useMemo(() => STAGES.map((s) => ({
    stage: s,
    capital: filtered.filter((d) => d.stage === s).reduce((acc, d) => acc + d.capitalUsd, 0),
    count: filtered.filter((d) => d.stage === s).length,
  })), [filtered]);

  const updateStage = (dealId: string, next: string) => {
    if (!canEdit) { setError("Tu rol no puede cambiar etapas."); return; }
    const parsed = dealStageUpdateSchema.safeParse({ dealId, stage: next });
    if (!parsed.success) { setError("Etapa no válida."); return; }
    setError(null);
    setDeals((prev) => prev.map((d) => (d.id === parsed.data.dealId ? { ...d, stage: parsed.data.stage as Stage } : d)));
  };

  const selectCls = "rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <label className="grid gap-1 text-xs font-semibold text-slate-600">País
          <select className={selectCls} value={country} onChange={(e) => setCountry(e.target.value)}>
            <option>Todos</option>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-xs font-semibold text-slate-600">Etapa
          <select className={selectCls} value={stage} onChange={(e) => setStage(e.target.value)}>
            <option>Todas</option>{STAGES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-xs font-semibold text-slate-600">Sector
          <select className={selectCls} value={sector} onChange={(e) => setSector(e.target.value)}>
            {sectors.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="grid flex-1 gap-1 text-xs font-semibold text-slate-600">Buscar
          <input className={selectCls} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nombre, sector o riesgo" maxLength={80} />
        </label>
        <button type="button" onClick={() => downloadCsv(filtered)} disabled={filtered.length === 0}
          className="rounded-lg bg-navy-900 px-3 py-2 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-40">
          Exportar CSV ({filtered.length})
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
        <RoleSelect />
        <span>{canEdit ? "Puedes cambiar la etapa de cada oportunidad (solo en tu navegador)." : "Solo lectura. Elige “Fundador/admin” o “Analista” para editar etapas."}</span>
      </div>
      {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}

      <figure className="rounded-2xl border border-slate-200 bg-white p-4">
        <figcaption className="text-sm font-semibold text-navy-900">Capital requerido por etapa (USD, DEMO)</figcaption>
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">Sin oportunidades con estos filtros.</p>
        ) : (
          <div className="mt-3 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="stage" tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v: number) => fmtCompactUsd(v)} tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} width={56} />
                <Tooltip cursor={{ fill: "#f1f5f9" }} formatter={(v) => [fmtUsd(Number(v)), "Capital requerido"]} />
                <Bar dataKey="capital" fill={SERIES_1} radius={[4, 4, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </figure>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-[1100px] w-full text-left text-sm">
          <caption className="sr-only">Deal flow DEMO</caption>
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {["Proyecto", "País / sector", "Etapa", "Capital", "Uso de fondos", "Clientes", "MRR", "Retención", "CAC", "LTV", "Margen", "Burn", "Runway", "Riesgos", "Siguiente hito"].map((h) => (
                <th key={h} scope="col" className="px-3 py-2 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((d) => (
              <tr key={d.id} className="align-top">
                <td className="px-3 py-2 font-semibold text-navy-900">{d.name}<div className="text-xs font-normal text-slate-500">{d.id} · {d.pipeline}</div></td>
                <td className="px-3 py-2">{d.country}<div className="text-xs text-slate-500">{d.sector}</div></td>
                <td className="px-3 py-2">
                  <select aria-label={`Etapa de ${d.name}`} value={d.stage} disabled={!canEdit} onChange={(e) => updateStage(d.id, e.target.value)}
                    className="rounded-md border border-slate-300 bg-white px-1.5 py-1 text-xs disabled:bg-slate-50">
                    {STAGES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-3 py-2 whitespace-nowrap">{fmtUsd(d.capitalUsd)}</td>
                <td className="px-3 py-2 text-xs text-slate-600">{d.useOfFunds}</td>
                <td className="px-3 py-2 text-xs">{fmtNum(d.customers)}</td>
                <td className="px-3 py-2 text-xs">{fmtUsd(d.mrrUsd)}</td>
                <td className="px-3 py-2 text-xs">{d.retentionPct === null ? fmtPct(null) : fmtPct(d.retentionPct / 100)}</td>
                <td className="px-3 py-2 text-xs">{fmtUsd(d.cacUsd)}</td>
                <td className="px-3 py-2 text-xs">{fmtUsd(d.ltvUsd)}</td>
                <td className="px-3 py-2 text-xs">{d.grossMarginPct === null ? fmtPct(null) : fmtPct(d.grossMarginPct / 100)}</td>
                <td className="px-3 py-2 text-xs">{fmtUsd(d.burnUsd)}</td>
                <td className="px-3 py-2 text-xs">{d.runwayMonths === null ? fmtNum(null) : `${d.runwayMonths} meses`}</td>
                <td className="px-3 py-2 text-xs text-slate-600">{d.risks}</td>
                <td className="px-3 py-2 text-xs text-slate-600">{d.nextMilestone}</td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={15} className="px-3 py-8 text-center text-slate-500">Sin resultados. Ajusta los filtros.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
