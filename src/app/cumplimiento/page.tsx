import type { Metadata } from "next";
import { Card, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Seguridad, privacidad y cumplimiento" };

type Item = { readonly text: string; readonly done: boolean };
const CHECKLIST: readonly { area: string; items: readonly Item[] }[] = [
  { area: "Seguridad de la aplicación", items: [
    { text: "Sin secretos en el repositorio; variables de entorno y .env.example sin valores.", done: true },
    { text: "Validación de entradas con Zod en cliente y servidor.", done: true },
    { text: "Cabeceras de seguridad (nosniff, frame-ancestors, referrer, permissions).", done: true },
    { text: "Límite de solicitudes en /api/contacto y honeypot anti-bots.", done: true },
    { text: "Exportación CSV protegida contra inyección de fórmulas.", done: true },
    { text: "Autenticación real (Supabase Auth) y RLS por empresa.", done: false },
    { text: "Rate limiting con almacén compartido en producción.", done: false },
    { text: "Pruebas de penetración externas.", done: false },
  ] },
  { area: "Datos y privacidad", items: [
    { text: "Aviso de privacidad y consentimiento en el formulario.", done: true },
    { text: "Minimización: el formulario solo pide datos necesarios.", done: true },
    { text: "Esquema multi-tenant con RLS (supabase/schema.sql).", done: true },
    { text: "Registro como responsable de tratamiento donde aplique (Colombia: Ley 1581 de 2012; México: ley federal de datos personales).", done: false },
    { text: "Política de retención, portabilidad y supresión.", done: false },
    { text: "Contratos de encargo con proveedores (Supabase, Vercel).", done: false },
  ] },
  { area: "Regulatorio y comercial", items: [
    { text: "Sin botones que aparenten ejecutar pagos o trading.", done: true },
    { text: "Avisos: no es fondo regulado, broker, gestor de activos ni asesor.", done: true },
    { text: "Datos sintéticos marcados DEMO; métricas sin evidencia como “pendiente de medición”.", done: true },
    { text: "Opinión legal sobre pagos, cambios y activos digitales en Colombia y México.", done: false },
    { text: "Selección de proveedores de pago habilitados (AML/KYC).", done: false },
    { text: "Acuerdo formal antes de usar cualquier marca institucional.", done: false },
  ] },
];

export default function CumplimientoPage() {
  return (
    <>
      <PageHeader kicker="Checklist" title="Seguridad, privacidad y cumplimiento" subtitle="Qué está hecho en este sitio y qué falta antes de operar con clientes." />
      <Section>
        <div className="grid gap-4 lg:grid-cols-3">
          {CHECKLIST.map((g) => (
            <Card key={g.area}>
              <h2 className="font-bold text-navy-900">{g.area}</h2>
              <ul className="mt-3 space-y-2">
                {g.items.map((i) => (
                  <li key={i.text} className="flex gap-2 text-sm">
                    <span aria-label={i.done ? "Hecho" : "Pendiente"} className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${i.done ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{i.done ? "✓" : "·"}</span>
                    <span className={i.done ? "text-slate-700" : "text-slate-500"}>{i.text}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
