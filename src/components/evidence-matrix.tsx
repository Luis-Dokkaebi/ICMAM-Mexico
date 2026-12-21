"use client";

import { useMemo, useState } from "react";
import { EVIDENCE_STATUSES, type EvidenceClaim } from "@/lib/types";
import { EvidenceBadge } from "./ui";

export function EvidenceMatrix({ claims }: { claims: readonly EvidenceClaim[] }) {
  const [status, setStatus] = useState("Todos");
  const rows = useMemo(() => claims.filter((c) => status === "Todos" || c.status === status), [claims, status]);
  const counts = useMemo(() => Object.fromEntries(EVIDENCE_STATUSES.map((s) => [s, claims.filter((c) => c.status === s).length])), [claims]);
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Filtrar por estado">
        {["Todos", ...EVIDENCE_STATUSES].map((s) => (
          <button key={s} role="radio" aria-checked={status === s} onClick={() => setStatus(s)}
            className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${status === s ? "bg-navy-900 text-white ring-navy-900" : "bg-white text-slate-700 ring-slate-300 hover:bg-slate-50"}`}>
            {s} {s !== "Todos" && `(${counts[s] ?? 0})`}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-[900px] w-full text-left text-sm">
          <caption className="sr-only">Matriz de evidencia técnica</caption>
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>{["Afirmación", "Estado", "Evidencia", "Responsable", "Próximo paso"].map((h) => <th key={h} scope="col" className="px-3 py-2">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100 align-top">
            {rows.map((c) => (
              <tr key={c.id}>
                <td className="px-3 py-3">
                  <span className="text-xs text-slate-400">{c.id}</span>
                  <p className="font-medium text-navy-900">{c.claim}</p>
                  {c.review && <p className="mt-1 rounded bg-yellow-50 px-2 py-1 text-xs text-yellow-900">Revisión: {c.review}</p>}
                </td>
                <td className="px-3 py-3"><EvidenceBadge status={c.status} /></td>
                <td className="px-3 py-3 text-xs text-slate-600">{c.evidence}</td>
                <td className="px-3 py-3 text-xs text-slate-600">{c.owner}</td>
                <td className="px-3 py-3 text-xs text-slate-600">{c.nextStep}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="px-3 py-8 text-center text-slate-500">Ninguna afirmación tiene este estado todavía.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
