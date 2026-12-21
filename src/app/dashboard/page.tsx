import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageHeader, Section, StatTile } from "@/components/ui";
import { DEMO_DEALS } from "@/data/deals";
import { EVIDENCE_MATRIX } from "@/data/evidence";
import { ROADMAP } from "@/data/roadmap";
import { UNITS } from "@/data/units";
import { PENDING } from "@/lib/format";
import { EVIDENCE_STATUSES, STAGES } from "@/lib/types";

export const metadata: Metadata = { title: "Dashboard ejecutivo" };

function CountBars({ title, rows }: { title: string; rows: readonly { label: string; value: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <Card>
      <h2 className="text-sm font-semibold text-navy-900">{title}</h2>
      <ul className="mt-3 space-y-2">
        {rows.map((r) => (
          <li key={r.label} className="grid grid-cols-[minmax(0,10rem)_1fr_2rem] items-center gap-2 text-xs" title={`${r.label}: ${r.value}`}>
            <span className="truncate text-slate-600">{r.label}</span>
            <span className="h-2.5 rounded-full bg-slate-100"><span className="block h-2.5 rounded-full bg-[#257de0]" style={{ width: `${(r.value / max) * 100}%` }} /></span>
            <span className="text-right font-semibold text-slate-800">{r.value}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function DashboardPage() {
  const unitsByStage = STAGES.map((s) => ({ label: s, value: UNITS.filter((u) => u.stage === s).length }));
  const claimsByStatus = EVIDENCE_STATUSES.map((s) => ({ label: s, value: EVIDENCE_MATRIX.filter((c) => c.status === s).length }));
  return (
    <>
      <PageHeader kicker="Dashboard ejecutivo" title="Dónde estamos, sin maquillaje." subtitle="Indicadores reales en cero o pendientes; datos DEMO marcados." />
      <Section>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile label="Clientes pagadores" value="0" hint="Meta día 90: ≥ 1" />
          <StatTile label="MRR" value={PENDING} />
          <StatTile label="Pilotos activos" value="0" hint="Meta día 60: ≥ 1" />
          <StatTile label="Afirmaciones verificadas" value={`0 de ${EVIDENCE_MATRIX.length}`} hint="Ver matriz de evidencia" />
          <StatTile label="Unidades del portafolio" value={String(UNITS.length)} hint="Ninguna en producción" />
          <StatTile label="Oportunidades en deal flow" value={String(DEMO_DEALS.length)} demo />
          <StatTile label="Fase del roadmap" value={ROADMAP[0]?.title ?? ""} hint="Por iniciar" />
          <StatTile label="Alianzas firmadas" value="0" hint="ICMAM: propuesta por explorar" />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <CountBars title="Unidades por etapa" rows={unitsByStage} />
          <CountBars title="Afirmaciones técnicas por estado de evidencia" rows={claimsByStatus} />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[["/colombia#dashboard", "Dashboard Colombia"], ["/venture-capital", "Dashboard Venture Capital"], ["/deal-flow", "Deal flow"]].map(([href, label]) => (
            <Link key={href} href={href} className="rounded-xl bg-navy-900 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-navy-800">{label}</Link>
          ))}
        </div>
      </Section>
    </>
  );
}
