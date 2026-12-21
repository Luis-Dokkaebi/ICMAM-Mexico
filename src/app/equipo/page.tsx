import type { Metadata } from "next";
import { Badge, ButtonLink, Card, Notice, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Equipo y alianzas" };

const ROLES_NEEDED = [
  { role: "Fundador / CEO-CTO", status: "Activo", body: "Arquitectura Pay Mex y Kiilonova, producto y relación con inversionistas." },
  { role: "Líder comercial Colombia", status: "Por contratar", body: "Entrevistas, pilotos y relación con importadores y agencias." },
  { role: "Asesor legal y de cumplimiento", status: "Por contratar", body: "Regulación cambiaria, pagos, datos personales y contratos en Colombia y México." },
  { role: "Especialista en comercio exterior", status: "Por contratar", body: "Validación de clasificación, normas y costo puesto en bodega." },
  { role: "Ingeniería de datos y agentes", status: "Por contratar", body: "Ingesta, evaluación, seguridad multi-tenant y auditoría." },
] as const;

const ALLIANCES = [
  { name: "ICMAM (colaboración académica)", status: "Propuesta por explorar", body: "Puente académico para identificar talento y convertir investigación matemática en soluciones de mercado, si existe acuerdo formal." },
  { name: "Proveedores de pago habilitados", status: "Por seleccionar", body: "Ejecución de pagos y operaciones cambiarias por entidades autorizadas." },
  { name: "Agencias de aduanas en Colombia", status: "Por contactar", body: "Revisión especializada en el flujo de importación." },
  { name: "Aseguradoras y brokers", status: "Por contactar", body: "Datos y validación para productos actuariales." },
] as const;

export default function EquipoPage() {
  return (
    <>
      <PageHeader kicker="Equipo y alianzas" title="Pocas personas, roles claros, alianzas solo con acuerdo firmado." />
      <Section kicker="Equipo" title="Roles">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ROLES_NEEDED.map((r) => (
            <Card key={r.role}>
              <div className="flex items-center justify-between gap-2"><h3 className="font-bold text-navy-900">{r.role}</h3><Badge tone={r.status === "Activo" ? "green" : "slate"}>{r.status}</Badge></div>
              <p className="mt-2 text-sm text-slate-600">{r.body}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section className="bg-slate-50" kicker="Alianzas" title="Estado de alianzas">
        <Notice>No usamos nombres, logotipos, afiliaciones, datos ni endorsements de instituciones, universidades, fondos o personas sin autorización escrita. Ninguna alianza listada está confirmada.</Notice>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {ALLIANCES.map((a) => (
            <Card key={a.name}>
              <div className="flex items-center justify-between gap-2"><h3 className="font-bold text-navy-900">{a.name}</h3><Badge tone="gold">{a.status}</Badge></div>
              <p className="mt-2 text-sm text-slate-600">{a.body}</p>
            </Card>
          ))}
        </div>
        <div className="mt-6"><ButtonLink href="/contacto" variant="ghost">Proponer una colaboración</ButtonLink></div>
      </Section>
    </>
  );
}
