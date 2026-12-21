import type { Metadata } from "next";
import { FlowStepper } from "@/components/flow-stepper";
import { ButtonLink, Card, DemoTag, Notice, PageHeader, Section, StatTile } from "@/components/ui";
import { COLOMBIA_PROBLEMS, FLOWS } from "@/data/flows";
import { PENDING } from "@/lib/format";

export const metadata: Metadata = { title: "Pay Mex Colombia" };

const VALIDATION = [
  { label: "Entrevistas con compradores", target: "15", current: PENDING },
  { label: "Segmento inicial elegido", target: "1", current: "En definición" },
  { label: "Flujo repetido identificado", target: "1", current: PENDING },
  { label: "Proveedores habilitados mapeados", target: "3", current: PENDING },
  { label: "Cartas de interés / acuerdos de piloto", target: "≥ 2", current: PENDING },
  { label: "Clientes pagadores", target: "≥ 1 (día 90)", current: "0" },
] as const;

const SEGMENTS = [
  { name: "Importadores PyME de bienes de consumo desde Asia", why: "Alto dolor en costo total y documentación; decisión rápida." },
  { name: "Distribuidores industriales con compras recurrentes", why: "Flujo repetido de pagos y reabastecimiento." },
  { name: "Agencias de aduanas y despachos contables", why: "Canal multiempresa; reduce CAC si adoptan la herramienta." },
] as const;

export default function ColombiaPage() {
  return (
    <>
      <PageHeader kicker="Pay Mex Colombia" title="Infraestructura comercial y financiera para abastecerse, pagar, importar y distribuir."
        subtitle="Para empresas que gestionan riesgos entre Colombia, México y proveedores internacionales. Iniciativa de expansión y validación comercial: primero un segmento y una ruta.">
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#flujos">Ver flujos</ButtonLink>
          <ButtonLink href="/contacto" variant="secondary">Postular como empresa piloto</ButtonLink>
        </div>
      </PageHeader>

      <Section id="problemas" kicker="Problemas a validar" title="Hipótesis de dolor, no conclusiones"
        intro="Cada problema se valida con entrevistas y datos antes de construir. Si no se confirma, se descarta.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COLOMBIA_PROBLEMS.map((p, i) => (
            <li key={p} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-sm font-bold text-sky-600">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm text-slate-700">{p}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="flujos" className="bg-slate-50" kicker="Producto" title="Cuatro flujos operativos"
        intro="Los agentes coordinan; la evidencia valida; las personas autorizan decisiones críticas.">
        <FlowStepper flows={FLOWS} />
      </Section>

      <Section id="dashboard" kicker="Dashboard Colombia" title="Tablero de validación comercial"
        intro={<span>Indicadores de los días 1–90. Lo que no se ha medido aparece como “{PENDING}”.</span>}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {VALIDATION.map((v) => <StatTile key={v.label} label={v.label} value={v.current} hint={`Meta: ${v.target}`} />)}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SEGMENTS.map((s) => (
            <Card key={s.name}>
              <div className="flex items-center justify-between"><p className="text-xs font-semibold uppercase text-slate-500">Segmento candidato</p><DemoTag label="Hipótesis" /></div>
              <h3 className="mt-2 font-bold text-navy-900">{s.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.why}</p>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Notice>Antes de operar: entender regulación local (cambiaria, aduanera, protección de datos y contratación), seleccionar proveedores habilitados y medir el valor económico con clientes piloto.</Notice>
        </div>
      </Section>
    </>
  );
}
