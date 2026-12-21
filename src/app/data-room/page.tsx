import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, Notice, PageHeader, Section } from "@/components/ui";
import { LEGAL_NOTICE } from "@/data/site";

export const metadata: Metadata = { title: "Data room" };

type DocStatus = "Disponible (DEMO)" | "En preparación" | "Pendiente";
const DOCS: readonly { name: string; status: DocStatus; content: string; href?: string }[] = [
  { name: "Resumen ejecutivo", status: "Disponible (DEMO)", content: "Tesis, problema, solución, estado y próximos hitos.", href: "/presentacion" },
  { name: "Producto", status: "Disponible (DEMO)", content: "Flujos A–D de Pay Mex Colombia y módulos de Venture Capital.", href: "/colombia#flujos" },
  { name: "Arquitectura", status: "Disponible (DEMO)", content: "Kiilonova: orquestación, contexto en dos velocidades y gobernanza.", href: "/kiilonova" },
  { name: "Evidencia técnica", status: "Disponible (DEMO)", content: "Matriz Afirmación | Estado | Evidencia | Responsable | Próximo paso.", href: "/evidencia" },
  { name: "Contratos / pilotos", status: "Pendiente", content: "No hay contratos ni pilotos firmados. Se agregarán cartas de interés cuando existan (sin llamarlas contratos pagados)." },
  { name: "Métricas", status: "Pendiente", content: "MRR, ARR, GMV, CAC, LTV, churn, NRR, margen, burn y runway: pendientes de medición.", href: "/metricas" },
  { name: "Propiedad intelectual", status: "En preparación", content: "Inventario de código, titularidad, licencias de terceros y acuerdos con colaboradores." },
  { name: "Riesgos", status: "Disponible (DEMO)", content: "Regulatorio, ejecución, dependencia de proveedores habilitados, datos, concentración.", href: "#riesgos" },
  { name: "Cumplimiento", status: "En preparación", content: "Checklist de seguridad, privacidad y cumplimiento; opiniones legales pendientes.", href: "/cumplimiento" },
  { name: "Uso de fondos", status: "Disponible (DEMO)", content: "Asignación ligada a hitos 30/60/90.", href: "#uso-de-fondos" },
  { name: "Escenarios", status: "Disponible (DEMO)", content: "Simulador conservador / base / optimista con fórmulas visibles.", href: "/simulador" },
];

const STATUS_TONE: Record<DocStatus, "sky" | "gold" | "red"> = { "Disponible (DEMO)": "sky", "En preparación": "gold", Pendiente: "red" };

const USE_OF_FUNDS = [
  { area: "Producto y MVP (Kiilonova + flujo piloto)", pct: 40, milestone: "MVP operando con datos autorizados (día 60)" },
  { area: "Validación comercial en Colombia", pct: 25, milestone: "15 entrevistas y 2+ pilotos (días 1–60)" },
  { area: "Legal, cumplimiento y proveedores habilitados", pct: 20, milestone: "Opiniones legales y proveedor seleccionado (día 30)" },
  { area: "Operación y reserva", pct: 15, milestone: "Runway para llegar al día 90 con margen" },
] as const;

const RISKS = [
  { name: "Regulatorio", body: "Pagos, cambios, activos digitales y crédito requieren entidades habilitadas. Mitigación: operar vía proveedores autorizados y opiniones legales previas." },
  { name: "Ejecución", body: "33 unidades dispersan foco. Mitigación: un problema, un comprador, un piloto." },
  { name: "Demanda", body: "Disposición de pago no validada. Mitigación: entrevistas y piloto con precio antes de escalar." },
  { name: "Dependencia", body: "Proveedores de pago, datos y aduanas. Mitigación: al menos 2 alternativas por capa crítica." },
  { name: "Datos y seguridad", body: "Información sensible de empresas. Mitigación: multi-tenant, RBAC, minimización y auditoría." },
  { name: "Institucional", body: "La colaboración con ICMAM no está acordada. Mitigación: tratarla como opcional en el plan." },
] as const;

const VALUATION_INPUTS = [
  "MRR/ARR verificados", "Crecimiento", "Margen bruto", "Retención", "Clientes y concentración", "GMV y take rate",
  "Ingresos SaaS vs servicios", "Pipeline ponderado", "CAC y payback", "Burn y runway", "IP y evidencia técnica",
  "Riesgo regulatorio", "Comparables fechados y citados",
] as const;

export default function DataRoomPage() {
  return (
    <>
      <PageHeader kicker="Data room · DEMO" title="Lo que un comité necesita ver, con su estado real."
        subtitle="Resumen ejecutivo, producto, arquitectura, evidencia técnica, contratos/pilotos, métricas, propiedad intelectual, riesgos, cumplimiento, uso de fondos y escenarios." />
      <Section>
        <Notice>{LEGAL_NOTICE}</Notice>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {DOCS.map((d) => (
            <Card key={d.name} className="flex flex-col">
              <div className="flex items-center justify-between gap-2"><h2 className="font-bold text-navy-900">{d.name}</h2><Badge tone={STATUS_TONE[d.status]}>{d.status}</Badge></div>
              <p className="mt-2 flex-1 text-sm text-slate-600">{d.content}</p>
              {d.href && <Link href={d.href} className="mt-3 text-sm font-semibold text-sky-700 hover:underline">Abrir</Link>}
            </Card>
          ))}
        </div>
      </Section>

      <Section id="uso-de-fondos" className="bg-slate-50" kicker="Capital" title="Uso de fondos ligado a hitos"
        intro="Asignación porcentual ilustrativa. El monto total se definirá al cerrar la validación de 30 días; no se presenta un monto como hecho.">
        <ul className="space-y-3">
          {USE_OF_FUNDS.map((u) => (
            <li key={u.area} className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex items-baseline justify-between gap-3"><span className="font-semibold text-navy-900">{u.area}</span><span className="text-sm font-bold text-navy-900">{u.pct} %</span></div>
              <div className="mt-2 h-2 rounded-full bg-slate-100" aria-hidden><div className="h-2 rounded-full bg-[#257de0]" style={{ width: `${u.pct}%` }} /></div>
              <p className="mt-2 text-xs text-slate-600">Hito: {u.milestone}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="riesgos" kicker="Riesgos" title="Riesgos principales y mitigación">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RISKS.map((r) => <Card key={r.name}><h3 className="font-bold text-navy-900">{r.name}</h3><p className="mt-2 text-sm text-slate-600">{r.body}</p></Card>)}
        </div>
      </Section>

      <Section className="bg-slate-50" kicker="Valoración" title="Reglas de valoración"
        intro="Los escenarios conservador, base y optimista se construirán con supuestos, método, sensibilidad, riesgos, dilución, uso de fondos e hitos. Hoy no hay base verificada para una valoración.">
        <ul className="flex flex-wrap gap-2">
          {VALUATION_INPUTS.map((v) => <li key={v} className="rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-slate-200">{v} · <span className="text-rose-600">pendiente</span></li>)}
        </ul>
        <div className="mt-6"><Notice>Cifras de valuación mencionadas en materiales previos no se presentan como hechos; cualquier cifra aportada por el fundador se etiquetará como “expectativa del fundador” o “escenario por validar”. No prometemos múltiplos (MOIC), alfa, rendimientos ni ausencia de pérdidas. El capital de venture capital puede perderse.</Notice></div>
      </Section>
    </>
  );
}
