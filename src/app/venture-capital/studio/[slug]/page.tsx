import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, DemoTag, KeyValue, PageHeader, Section, StageBadge } from "@/components/ui";
import { findStudioProject, STUDIO_PROJECTS } from "@/data/studio";
import { STAGES } from "@/lib/types";

export function generateStaticParams() {
  return STUDIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = findStudioProject(slug);
  return { title: p ? `${p.name} · Startup Studio` : "Proyecto no encontrado" };
}

function List({ items }: { items: readonly string[] }) {
  return <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

export default async function StudioProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = findStudioProject(slug);
  if (!p) notFound();
  const stageIdx = STAGES.indexOf(p.stage);
  return (
    <>
      <PageHeader kicker="Startup Studio · ficha DEMO" title={p.name} subtitle={p.problem}>
        <div className="flex flex-wrap items-center gap-2"><StageBadge stage={p.stage} /><DemoTag /></div>
      </PageHeader>
      <Section>
        <ol className="mb-8 grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Etapa">
          {STAGES.map((s, i) => (
            <li key={s} className={`rounded-lg px-2 py-2 text-center text-xs font-semibold ${i <= stageIdx ? "bg-navy-900 text-white" : "bg-slate-100 text-slate-500"}`}>{s}</li>
          ))}
        </ol>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card><dl className="grid gap-4">
            <KeyValue label="Problema y cliente ideal (ICP)" value={<>{p.problem}<br /><span className="text-slate-600">ICP: {p.icp}</span></>} />
            <KeyValue label="Comprador económico" value={p.economicBuyer} />
            <KeyValue label="Usuario" value={p.user} />
            <KeyValue label="Solución" value={p.solution} />
            <KeyValue label="Diferenciación" value={p.differentiation} />
          </dl></Card>
          <Card><dl className="grid gap-4">
            <KeyValue label="Tecnología necesaria" value={<List items={p.tech} />} />
            <KeyValue label="Competidores y sustitutos" value={<List items={p.competitors} />} />
            <KeyValue label="Modelo de ingresos" value={p.revenueModel} />
            <KeyValue label="Costos" value={<List items={p.costs} />} />
            <KeyValue label="Riesgos" value={<List items={p.risks} />} />
          </dl></Card>
          <Card><dl className="grid gap-4">
            <KeyValue label="MVP" value={p.mvp} />
            <KeyValue label="Evidencia de demanda" value={p.demandEvidence} />
            <KeyValue label="Métricas" value={<List items={p.metrics} />} />
            <KeyValue label="Unidades del portafolio relacionadas" value={p.unitRefs.map((u) => (
              <Link key={u} href={`/portafolio?u=${u}`} className="mr-2 font-semibold text-sky-700 hover:underline">#{u}</Link>
            ))} />
          </dl></Card>
          <Card>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Hitos 30 / 60 / 90 días</h2>
            <ol className="mt-3 space-y-3">
              {([["30", p.milestones.d30], ["60", p.milestones.d60], ["90", p.milestones.d90]] as const).map(([d, m]) => (
                <li key={d} className="flex gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy-950">{d}d</span><span className="text-sm text-slate-700">{m}</span></li>
              ))}
            </ol>
          </Card>
        </div>
        <p className="mt-8"><Link href="/venture-capital#studio" className="text-sm font-semibold text-sky-700 hover:underline">Volver al Startup Studio</Link></p>
      </Section>
    </>
  );
}
