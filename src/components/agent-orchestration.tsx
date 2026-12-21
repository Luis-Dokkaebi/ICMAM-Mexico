"use client";

import { useEffect, useState } from "react";

interface AgentStep { readonly agent: string; readonly context: "Operativo" | "Semántico" | "Persona"; readonly action: string; readonly output: string }

const CASE_STEPS: readonly AgentStep[] = [
  { agent: "Coordinador", context: "Operativo", action: "Recibe la solicitud “importar 2.000 unidades de un producto” y la descompone en tareas.", output: "Plan de 5 tareas con permisos mínimos." },
  { agent: "Extractor documental", context: "Semántico", action: "Lee la factura proforma DEMO y extrae proveedor, cantidades, Incoterm y valores.", output: "Entidades estructuradas con su fragmento de origen." },
  { agent: "Clasificador", context: "Semántico", action: "Sugiere subpartida arancelaria con evidencia y nivel de confianza.", output: "Sugerencia + confianza; requiere firma de especialista." },
  { agent: "Calculador de costo", context: "Operativo", action: "Estima arancel, IVA, flete, seguro y costo puesto en bodega.", output: "Estimación con supuestos visibles (no es liquidación oficial)." },
  { agent: "Validador", context: "Semántico", action: "Verifica cada salida contra la evidencia; marca inconsistencias.", output: "2 verificaciones OK, 1 dato a confirmar." },
  { agent: "Persona responsable", context: "Persona", action: "Revisa, corrige y autoriza o rechaza la decisión crítica.", output: "Decisión registrada con usuario, versión y hora." },
  { agent: "Auditoría", context: "Operativo", action: "Registra decisiones, versiones, permisos y evidencia en bitácora.", output: "Expediente auditable del caso." },
];

const CONTEXT_STYLE = { Operativo: "bg-sky-100 text-sky-800", Semántico: "bg-navy-900 text-white", Persona: "bg-gold text-navy-950" } as const;

export function AgentOrchestration() {
  const [active, setActive] = useState(-1);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    if (active >= CASE_STEPS.length - 1) { setRunning(false); return; }
    const t = window.setTimeout(() => setActive((a) => a + 1), 1200);
    return () => window.clearTimeout(t);
  }, [running, active]);

  return (
    <div className="rounded-2xl bg-navy-950 p-5 text-white sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Demo de orquestación · datos sintéticos</p>
          <p className="mt-1 text-sm text-sky-200">Caso: pre-análisis de una importación. No conecta sistemas externos.</p>
        </div>
        <button type="button" onClick={() => { setActive(-1); setRunning(true); window.setTimeout(() => setActive(0), 50); }}
          className="rounded-lg bg-gold px-4 py-2 text-sm font-bold text-navy-950 hover:bg-yellow-300">
          {active >= CASE_STEPS.length - 1 ? "Repetir demo" : "Iniciar demo"}
        </button>
      </div>
      <ol className="mt-5 grid gap-2" aria-live="polite">
        {CASE_STEPS.map((s, i) => {
          const state = i < active ? "done" : i === active ? "active" : "todo";
          return (
            <li key={s.agent} className={`rounded-xl border p-3 transition ${state === "active" ? "border-sky-brand bg-white/10" : state === "done" ? "border-white/15 bg-white/5" : "border-white/5 opacity-50"}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${state === "active" ? "animate-pulse-ring bg-sky-brand text-navy-950" : state === "done" ? "bg-emerald-400 text-navy-950" : "bg-white/15"}`}>{state === "done" ? "✓" : i + 1}</span>
                <span className="font-semibold">{s.agent}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${CONTEXT_STYLE[s.context]}`}>{s.context === "Persona" ? "Aprobación humana" : `Contexto ${s.context.toLowerCase()}`}</span>
              </div>
              {state !== "todo" && (
                <div className="mt-2 grid gap-1 pl-8 text-sm">
                  <p className="text-sky-100">{s.action}</p>
                  <p className="text-xs text-sky-300">Salida: {s.output}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
