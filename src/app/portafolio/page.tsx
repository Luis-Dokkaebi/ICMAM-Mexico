import type { Metadata } from "next";
import { Notice, PageHeader, Section } from "@/components/ui";
import { UnitsCatalog } from "@/components/units-catalog";
import { UNITS } from "@/data/units";

export const metadata: Metadata = { title: "Portafolio de 33 unidades" };

export default function PortafolioPage() {
  return (
    <>
      <PageHeader kicker="Portafolio de 33 unidades" title="Un portafolio de oportunidades, no 33 productos terminados."
        subtitle="Cada tarjeta muestra problema, solución, cliente, matemáticas/tecnología, estado, evidencia, riesgo, modelo de ingresos y próximo hito." />
      <Section>
        <div className="mb-6"><Notice>Ninguna unidad está en producción ni tiene clientes pagadores. No lanzaremos las 33 simultáneamente: se elige un problema inicial, se valida con un comprador y se reutiliza la infraestructura. La referencia técnica original del fundador se conserva literal dentro de cada detalle; sus afirmaciones tienen estado en la <a className="font-semibold underline" href="/evidencia">matriz de evidencia</a>.</Notice></div>
        <UnitsCatalog units={UNITS} />
      </Section>
    </>
  );
}
