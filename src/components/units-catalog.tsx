"use client";

import { useEffect, useMemo, useState } from "react";
import { UNIT_ORIGINAL_BY_NUMBER } from "@/data/founder-reference";
import { STAGES, UNIT_BLOCKS, type BusinessUnit } from "@/lib/types";
import { StageBadge } from "./ui";

export function UnitsCatalog({ units }: { units: readonly BusinessUnit[] }) {
  const [block, setBlock] = useState<string>("Todos");
  const [stage, setStage] = useState<string>("Todas");
  const [query, setQuery] = useState("");
  const [openUnit, setOpenUnit] = useState<number | null>(null);

  useEffect(() => {
    const u = Number(new URLSearchParams(window.location.search).get("u"));
    if (Number.isInteger(u) && u >= 1 && u <= units.length) {
      setOpenUnit(u);
      window.setTimeout(() => document.getElementById(`unidad-${u}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }
  }, [units.length]);

  const filtered = useMemo(() => units.filter((u) =>
    (block === "Todos" || u.block === block) &&
    (stage === "Todas" || u.stage === stage) &&
    (query.trim() === "" || `${u.name} ${u.problem} ${u.client} ${u.tech}`.toLowerCase().includes(query.trim().toLowerCase())),
  ), [units, block, stage, query]);

  const cls = "rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm";

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
        <label className="grid gap-1 text-xs font-semibold text-slate-600">Bloque
          <select className={cls} value={block} onChange={(e) => setBlock(e.target.value)}>
            <option>Todos</option>{UNIT_BLOCKS.map((b) => <option key={b.id} value={b.id}>{b.id} · {b.title}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-xs font-semibold text-slate-600">Estado
          <select className={cls} value={stage} onChange={(e) => setStage(e.target.value)}>
            <option>Todas</option>{STAGES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="grid flex-1 gap-1 text-xs font-semibold text-slate-600">Buscar
          <input className={cls} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Pagos, aduanas, riesgo…" maxLength={80} />
        </label>
        <p className="text-xs text-slate-500" aria-live="polite">{filtered.length} de {units.length} unidades</p>
      </div>

      {UNIT_BLOCKS.map((b) => {
        const items = filtered.filter((u) => u.block === b.id);
        if (items.length === 0) return null;
        return (
          <section key={b.id} className="mb-10" aria-labelledby={`bloque-${b.id}`}>
            <h2 id={`bloque-${b.id}`} className="mb-4 text-lg font-bold text-navy-900">Bloque {b.id} — {b.title} <span className="text-sm font-normal text-slate-500">({b.range})</span></h2>
            <div className="grid gap-4 md:grid-cols-2">
              {items.map((u) => {
                const isOpen = openUnit === u.n;
                return (
                  <article id={`unidad-${u.n}`} key={u.n} className={`scroll-mt-28 rounded-2xl border bg-white p-5 shadow-sm ${isOpen ? "border-sky-400" : "border-slate-200"}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-bold text-navy-900"><span className="mr-2 text-sky-600">{u.n}.</span>{u.name}</h3>
                      <StageBadge stage={u.stage} />
                    </div>
                    <dl className="mt-3 grid gap-2 text-sm">
                      <div><dt className="inline font-semibold text-slate-700">Problema: </dt><dd className="inline text-slate-600">{u.problem}</dd></div>
                      <div><dt className="inline font-semibold text-slate-700">Solución: </dt><dd className="inline text-slate-600">{u.solution}</dd></div>
                      <div><dt className="inline font-semibold text-slate-700">Cliente: </dt><dd className="inline text-slate-600">{u.client}</dd></div>
                    </dl>
                    {u.caveat && <p className="mt-3 rounded-lg bg-yellow-50 px-3 py-2 text-xs text-yellow-900">{u.caveat}</p>}
                    <button type="button" onClick={() => setOpenUnit(isOpen ? null : u.n)} aria-expanded={isOpen}
                      className="mt-3 text-sm font-semibold text-sky-700 hover:underline">
                      {isOpen ? "Ocultar detalle" : "Ver detalle, riesgos y referencia técnica"}
                    </button>
                    {isOpen && (
                      <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-sm">
                        <p><span className="font-semibold text-slate-700">Matemáticas / tecnología: </span><span className="text-slate-600">{u.tech}</span></p>
                        <p><span className="font-semibold text-slate-700">Evidencia: </span><span className="text-slate-600">{u.evidence}</span></p>
                        <p><span className="font-semibold text-slate-700">Riesgo: </span><span className="text-slate-600">{u.risk}</span></p>
                        <p><span className="font-semibold text-slate-700">Modelo de ingresos: </span><span className="text-slate-600">{u.revenue}</span></p>
                        <p><span className="font-semibold text-slate-700">Próximo hito: </span><span className="text-slate-600">{u.nextMilestone}</span></p>
                        <div className="rounded-lg bg-slate-50 p-3">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Referencia técnica original del fundador (literal, sin verificar)</p>
                          <p className="mt-1 text-xs text-slate-700">{UNIT_ORIGINAL_BY_NUMBER[u.n]}</p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
      {filtered.length === 0 && <p className="py-10 text-center text-slate-500">Ninguna unidad coincide con los filtros.</p>}
    </div>
  );
}
