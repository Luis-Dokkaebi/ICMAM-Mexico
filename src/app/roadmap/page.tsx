import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { ROADMAP } from "@/data/roadmap";
import { COPY } from "@/data/site";

export const metadata: Metadata = { title: "Roadmap 30/60/90" };

export default function RoadmapPage() {
  return (
    <>
      <PageHeader kicker="Roadmap" title="Plan de ejecución 30 / 60 / 90 días" subtitle={COPY.validateFirst} />
      <Section>
        <ol className="relative grid gap-6 lg:grid-cols-3">
          {ROADMAP.map((p, i) => (
            <li key={p.days} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-gold">{i + 1}</span>
                <div><p className="text-xs font-semibold uppercase tracking-wide text-sky-600">{p.days}</p><h2 className="text-lg font-bold text-navy-900">{p.title}</h2></div>
              </div>
              <ul className="mt-4 space-y-2">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2 text-sm text-slate-700"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{it}</li>
                ))}
              </ul>
              <p className="mt-4 rounded-lg bg-sky-50 px-3 py-2 text-xs text-sky-900"><span className="font-semibold">Criterio de salida: </span>{p.exit}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-slate-600">Estado actual: <strong>fase 1 por iniciar</strong>. Ningún hito tiene evidencia registrada todavía.</p>
      </Section>
    </>
  );
}
