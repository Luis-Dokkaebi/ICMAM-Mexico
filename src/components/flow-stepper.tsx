"use client";

import { useEffect, useState } from "react";
import type { Flow } from "@/data/flows";

const ACTOR_STYLE: Record<string, string> = {
  Usuario: "bg-sky-100 text-sky-800",
  "Agentes Kiilonova": "bg-navy-900 text-white",
  Persona: "bg-gold text-navy-950",
  "Entidad habilitada": "bg-emerald-100 text-emerald-800",
};

export function FlowStepper({ flows }: { flows: readonly Flow[] }) {
  const [flowId, setFlowId] = useState(flows[0]?.id);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const flow = flows.find((f) => f.id === flowId) ?? flows[0];

  useEffect(() => {
    if (!playing || !flow) return;
    if (step >= flow.steps.length - 1) { setPlaying(false); return; }
    const t = window.setTimeout(() => setStep((s) => s + 1), 1100);
    return () => window.clearTimeout(t);
  }, [playing, step, flow]);

  if (!flow) return null;
  const select = (id: Flow["id"]) => { setFlowId(id); setStep(0); setPlaying(false); };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div role="tablist" aria-label="Flujos" className="flex flex-wrap gap-2 border-b border-slate-200 p-3">
        {flows.map((f) => (
          <button key={f.id} role="tab" aria-selected={f.id === flow.id} onClick={() => select(f.id)}
            className={`rounded-lg px-3 py-2 text-sm font-semibold ${f.id === flow.id ? "bg-navy-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}>
            Flujo {f.id} · {f.title}
          </button>
        ))}
      </div>
      <div className="p-5">
        <p className="text-slate-600">{flow.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => { setStep(0); setPlaying(true); }} className="rounded-lg bg-gold px-3 py-1.5 text-sm font-bold text-navy-950 hover:bg-yellow-300">
            Recorrer flujo
          </button>
          <button onClick={() => setStep((s) => Math.max(0, s - 1))} className="rounded-lg px-3 py-1.5 text-sm ring-1 ring-slate-300 hover:bg-slate-50">Anterior</button>
          <button onClick={() => setStep((s) => Math.min(flow.steps.length - 1, s + 1))} className="rounded-lg px-3 py-1.5 text-sm ring-1 ring-slate-300 hover:bg-slate-50">Siguiente</button>
          <span className="self-center text-xs text-slate-500">Paso {step + 1} de {flow.steps.length} · ilustrativo, no ejecuta operaciones</span>
        </div>
        <ol className="mt-5 space-y-2" aria-live="polite">
          {flow.steps.map((s, i) => {
            const state = i < step ? "done" : i === step ? "active" : "todo";
            return (
              <li key={s.label} className={`flex items-start gap-3 rounded-xl border p-3 transition ${state === "active" ? "border-sky-400 bg-sky-50" : state === "done" ? "border-slate-200 bg-slate-50" : "border-slate-100 opacity-60"}`}>
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${state === "active" ? "animate-pulse-ring bg-sky-brand text-navy-950" : state === "done" ? "bg-navy-900 text-white" : "bg-slate-200 text-slate-600"}`}>
                  {state === "done" ? "✓" : i + 1}
                </span>
                <span className="flex-1 text-sm text-slate-800">{s.label}</span>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${ACTOR_STYLE[s.actor]}`}>{s.actor}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 rounded-lg bg-yellow-50 px-3 py-2 text-xs text-yellow-900">{flow.guardrail}</p>
      </div>
    </div>
  );
}
