import type { Metadata } from "next";
import { DealFlowBoard } from "@/components/deal-flow-board";
import { Notice, PageHeader, Section } from "@/components/ui";
import { DEMO_DEALS } from "@/data/deals";

export const metadata: Metadata = { title: "Oportunidades / Deal Flow" };

export default function DealFlowPage() {
  return (
    <>
      <PageHeader kicker="Oportunidades · Deal flow" title="Registro de oportunidades con disciplina de comité."
        subtitle="País, sector, etapa, capital requerido, uso de fondos, clientes, ingresos, retención, CAC, LTV, margen, burn, runway, pipeline, riesgos y siguiente hito." />
      <Section>
        <div className="mb-6"><Notice>DEMO: todas las oportunidades son sintéticas. No representan empresas reales, inversión comprometida ni resultados históricos. Los cambios de etapa se guardan solo en tu navegador durante la sesión.</Notice></div>
        <DealFlowBoard initialDeals={DEMO_DEALS} />
      </Section>
    </>
  );
}
