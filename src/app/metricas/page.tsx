import type { Metadata } from "next";
import { ButtonLink, Card, Notice, PageHeader, Section } from "@/components/ui";
import { METRIC_DEFINITIONS } from "@/lib/metrics";
import { PENDING } from "@/lib/format";

export const metadata: Metadata = { title: "Métricas y Data Room" };

const CAPTURE: Record<string, string> = {
  MRR: "Facturación de suscripciones activas al cierre de mes, desde el sistema de cobro.",
  ARR: "Derivado del MRR solo cuando hay 3+ meses estables.",
  GMV: "Suma de operaciones procesadas reportadas por el proveedor habilitado.",
  "Take rate": "Ingresos transaccionales del mes / GMV del mes.",
  CAC: "Gasto comercial del mes (CRM + contabilidad) / clientes nuevos.",
  LTV: "Cohortes con al menos 6 meses de historia.",
  "Margen bruto": "Estado de resultados mensual separando costos directos.",
  Churn: "Base de clientes al inicio y al cierre del mes.",
  NRR: "Cohortes por mes de alta, 12 meses.",
  "Payback CAC": "CAC / margen bruto mensual por cliente.",
  Burn: "Flujo de caja mensual conciliado con bancos.",
  Runway: "Caja conciliada / burn de los últimos 3 meses.",
};

export default function MetricasPage() {
  return (
    <>
      <PageHeader kicker="Métricas y data room" title="Métricas explicadas en español. Sin inventar números."
        subtitle="Si no hay evidencia, mostramos “pendiente de medición” y cómo se capturará.">
        <div className="flex flex-wrap gap-3"><ButtonLink href="/simulador">Abrir simulador</ButtonLink><ButtonLink href="/data-room" variant="secondary">Ver data room</ButtonLink></div>
      </PageHeader>
      <Section>
        <Notice>Hoy Pay Mex Colombia y Pay Mex Venture Capital no tienen clientes pagadores registrados: todas las métricas reales están pendientes de medición.</Notice>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {METRIC_DEFINITIONS.map((m) => (
            <Card key={m.key}>
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-lg font-bold text-navy-900">{m.key}</h2>
                <span className="text-xs font-semibold text-rose-600">{PENDING}</span>
              </div>
              <p className="text-sm text-slate-600">{m.name}</p>
              <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-navy-900">{m.formula}</p>
              <p className="mt-2 text-xs text-slate-600">{m.note}</p>
              <p className="mt-2 text-xs text-slate-500"><span className="font-semibold">Cómo capturarla: </span>{CAPTURE[m.key]}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
