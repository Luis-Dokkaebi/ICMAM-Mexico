import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Card, DemoTag, Notice, PageHeader, Section, StageBadge, StatTile } from "@/components/ui";
import { DEMO_DEALS } from "@/data/deals";
import { LEGAL_NOTICE } from "@/data/site";
import { STUDIO_PROJECTS } from "@/data/studio";
import { UNITS } from "@/data/units";
import { fmtUsd } from "@/lib/format";

export const metadata: Metadata = { title: "Pay Mex Venture Capital" };

const THESIS_SECTORS = [
  "Comercio transfronterizo", "Pagos empresariales", "Automatización documental", "Logística",
  "Riesgo actuarial", "Software B2B", "Inteligencia matemática", "Activos digitales sujetos a controles y regulación",
] as const;

const MODULES = [
  { title: "Tesis de inversión", body: "Sectores, criterios y qué no hacemos.", href: "#tesis" },
  { title: "Startup Studio", body: "Fichas con ICP, comprador, MVP, riesgos e hitos 30/60/90.", href: "#studio" },
  { title: "Deal flow", body: "Registro con filtros, etapas por rol y exportación CSV.", href: "/deal-flow" },
  { title: "Data room", body: "Resumen, arquitectura, evidencia, riesgos y uso de fondos.", href: "/data-room" },
  { title: "Portafolio", body: "33 unidades: estado, evidencia, riesgo e hito.", href: "/portafolio" },
  { title: "Simulador", body: "Escenarios conservador, base y optimista con fórmulas visibles.", href: "/simulador" },
] as const;

export default function VentureCapitalPage() {
  const totalCapital = DEMO_DEALS.reduce((acc, d) => acc + d.capitalUsd, 0);
  const withRevenue = DEMO_DEALS.filter((d) => (d.mrrUsd ?? 0) > 0).length;
  return (
    <>
      <PageHeader kicker="Pay Mex Venture Capital" title="Centro de venture building e inteligencia de oportunidades."
        subtitle="Análisis de oportunidades, construcción de compañías y seguimiento de capital. Un producto entra al portafolio cuando muestra problema, comprador, presupuesto, resultado, implementación y evidencia.">
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/deal-flow">Abrir deal flow</ButtonLink>
          <ButtonLink href="/simulador" variant="secondary">Simulador</ButtonLink>
          <ButtonLink href="/data-room" variant="secondary">Data room</ButtonLink>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6"><Notice>{LEGAL_NOTICE}</Notice></div>

      <Section kicker="Dashboard VC" title="Vista del portafolio de oportunidades">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile label="Oportunidades en deal flow" value={String(DEMO_DEALS.length)} demo hint="Sintéticas" />
          <StatTile label="Capital requerido agregado" value={fmtUsd(totalCapital)} demo hint="Suma de solicitudes DEMO" />
          <StatTile label="Con ingresos (DEMO)" value={`${withRevenue} de ${DEMO_DEALS.length}`} demo />
          <StatTile label="Unidades en portafolio" value={String(UNITS.length)} hint="Ninguna en producción" />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => (
            <Link key={m.title} href={m.href} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-300">
              <h3 className="font-bold text-navy-900">{m.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{m.body}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="tesis" className="bg-slate-50" kicker="A · Tesis de inversión" title="El comprador no paga por “IA”."
        intro="Paga por ahorro, reducción de riesgo, eficiencia, ventas o capital de trabajo. La tecnología es ventaja cuando es reproducible, segura, integrada y difícil de sustituir.">
        <ul className="flex flex-wrap gap-2">
          {THESIS_SECTORS.map((s) => <li key={s} className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-navy-900 ring-1 ring-slate-200">{s}</li>)}
        </ul>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Card><h3 className="font-bold text-navy-900">Qué buscamos</h3><p className="mt-2 text-sm text-slate-600">Un flujo repetido, un comprador con presupuesto, una métrica de resultado y un camino a ingresos recurrentes o transaccionales.</p></Card>
          <Card><h3 className="font-bold text-navy-900">Ventajas defendibles</h3><p className="mt-2 text-sm text-slate-600">Distribución, integración, datos consentidos y costos de cambio. No “monopolios garantizados”.</p></Card>
          <Card><h3 className="font-bold text-navy-900">Qué no hacemos</h3><p className="mt-2 text-sm text-slate-600">No gestionamos activos de terceros, no ofrecemos valores, no prometemos retornos, alfa ni múltiplos.</p></Card>
        </div>
      </Section>

      <Section id="studio" kicker="B · Startup Studio" title="Proyectos en construcción" intro="Fichas de trabajo DEMO. Cada proyecto muestra problema, ICP, comprador, solución, competencia, modelo de ingresos, riesgos, MVP, evidencia e hitos.">
        <div className="grid gap-4 md:grid-cols-3">
          {STUDIO_PROJECTS.map((p) => (
            <Link key={p.slug} href={`/venture-capital/studio/${p.slug}`} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-sky-300">
              <div className="flex items-center justify-between gap-2"><StageBadge stage={p.stage} /><DemoTag /></div>
              <h3 className="mt-3 text-lg font-bold text-navy-900">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{p.problem}</p>
              <p className="mt-3 text-xs text-slate-500">ICP: {p.icp}</p>
              <span className="mt-3 text-sm font-semibold text-sky-700">Ver ficha completa</span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
