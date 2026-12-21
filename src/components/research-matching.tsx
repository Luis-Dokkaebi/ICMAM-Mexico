"use client";

import { useState } from "react";
import type { ResearchProblem } from "@/data/math";

export function ResearchMatching({ problems }: { problems: readonly ResearchProblem[] }) {
  const [id, setId] = useState(problems[0]?.id ?? "");
  const p = problems.find((x) => x.id === id) ?? problems[0];
  if (!p) return null;
  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <div role="radiogroup" aria-label="Problema empresarial (DEMO)" className="grid gap-2">
        {problems.map((x) => (
          <button key={x.id} role="radio" aria-checked={x.id === p.id} onClick={() => setId(x.id)}
            className={`rounded-xl border p-3 text-left text-sm ${x.id === p.id ? "border-sky-400 bg-sky-50" : "border-slate-200 bg-white hover:border-sky-200"}`}>
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">{x.sector}</span>
            {x.problem}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Ficha técnica generada (DEMO)</p>
        <h3 className="mt-1 font-bold text-navy-900">{p.problem}</h3>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><dt className="text-xs font-semibold uppercase text-slate-500">Métodos candidatos</dt><dd className="mt-1"><ul className="list-disc pl-5 text-sm">{p.methods.map((m) => <li key={m}>{m}</li>)}</ul></dd></div>
          <div><dt className="text-xs font-semibold uppercase text-slate-500">Competencias buscadas</dt><dd className="mt-1"><ul className="list-disc pl-5 text-sm">{p.competencies.map((m) => <li key={m}>{m}</li>)}</ul></dd></div>
          <div><dt className="text-xs font-semibold uppercase text-slate-500">Datos necesarios</dt><dd className="mt-1 text-sm">{p.data}</dd></div>
          <div><dt className="text-xs font-semibold uppercase text-slate-500">Experimento de validación</dt><dd className="mt-1 text-sm">{p.experiment}</dd></div>
        </dl>
        <p className="mt-4 rounded-lg bg-yellow-50 px-3 py-2 text-xs text-yellow-900">
          Una coincidencia semántica es una hipótesis, no prueba de aplicación comercial. Se valida con un experto y con el comprador. Solo participan investigadores que lo hayan autorizado; este demo no muestra perfiles reales.
        </p>
      </div>
    </div>
  );
}
