import type { Metadata } from "next";
import Link from "next/link";
import { FlowStepper } from "@/components/flow-stepper";
import { Card, Notice, PageHeader, Section } from "@/components/ui";
import { FLOWS } from "@/data/flows";

export const metadata: Metadata = { title: "Comercio y pagos" };

const LAYERS = [
  { title: "Pagos", body: "Cotización transparente: tipo de cambio, comisiones y tiempo. Ejecución por entidad habilitada.", units: [1, 6, 8, 23] },
  { title: "Comercio", body: "Abastecimiento, proveedores verificados y marketplace B2B.", units: [12, 24, 30] },
  { title: "Importación", body: "Clasificación asistida, normas y costo puesto en bodega.", units: [11, 25, 26] },
  { title: "Logística", body: "Consolidación, ruteo multimodal e inspección en origen.", units: [13, 16, 17] },
  { title: "Riesgo", body: "Cambiario, de carga, de proveedor y de fraude.", units: [3, 15, 23] },
  { title: "Datos", body: "Expediente auditable y contexto por empresa; el cliente conserva sus datos.", units: [21, 27, 29] },
] as const;

export default function ComercioPagosPage() {
  return (
    <>
      <PageHeader kicker="Comercio y pagos" title="El problema no es solo mover dinero."
        subtitle="Es coordinar información, pagos, proveedores, documentación, logística, riesgo y capital a través de sistemas fragmentados." />
      <Section kicker="Cómo se relacionan" title="Seis capas, un expediente">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LAYERS.map((l) => (
            <Card key={l.title}>
              <h3 className="text-lg font-bold text-navy-900">{l.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{l.body}</p>
              <p className="mt-3 text-xs text-slate-500">
                Unidades relacionadas:{" "}
                {l.units.map((u, i) => (
                  <span key={u}>{i > 0 && ", "}<Link className="font-semibold text-sky-700 hover:underline" href={`/portafolio?u=${u}`}>#{u}</Link></span>
                ))}
              </p>
            </Card>
          ))}
        </div>
      </Section>
      <Section className="bg-slate-50" kicker="Flujos" title="Recorre cada flujo paso a paso">
        <FlowStepper flows={FLOWS} />
        <div className="mt-6">
          <Notice>Este sitio no ejecuta pagos, operaciones cambiarias ni trading. Ningún botón mueve dinero.</Notice>
        </div>
      </Section>
    </>
  );
}
