import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Card, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactoPage() {
  return (
    <>
      <PageHeader kicker="Contacto" title="Solicitar reunión" subtitle="Empresas piloto, socios institucionales, investigadores e inversionistas invitados." />
      <Section>
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <ContactForm />
          <div className="space-y-4">
            <Card><h2 className="font-bold text-navy-900">Empresas en Colombia</h2><p className="mt-2 text-sm text-slate-600">Buscamos importadores con un flujo repetido de pagos o importación para entrevistas y un piloto acotado.</p></Card>
            <Card><h2 className="font-bold text-navy-900">Inversionistas</h2><p className="mt-2 text-sm text-slate-600">Acceso al data room por invitación. Nada en este sitio es oferta de valores.</p></Card>
            <Card><h2 className="font-bold text-navy-900">Investigadores</h2><p className="mt-2 text-sm text-slate-600">La participación es voluntaria; ningún perfil se publica sin autorización escrita.</p></Card>
          </div>
        </div>
      </Section>
    </>
  );
}
