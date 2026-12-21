import type { Metadata } from "next";
import { ResearchMatching } from "@/components/research-matching";
import { Card, Notice, PageHeader, Section } from "@/components/ui";
import { MATH_PRODUCTS, RESEARCH_PROBLEMS } from "@/data/math";
import { COPY } from "@/data/site";

export const metadata: Metadata = { title: "Matemáticas aplicadas" };

const MODULES = [
  { name: "Academic Talent Graph", body: "Perfiles autorizados de investigadores, líneas, publicaciones, habilidades y disponibilidad." },
  { name: "Thesis-to-Market", body: "Analiza tesis para sugerir métodos, industrias, problemas compatibles, datos necesarios, riesgos y experimentos." },
  { name: "Research Matching", body: "Matching entre investigadores, empresas, laboratorios y proyectos." },
  { name: "Grant Intelligence", body: "Convocatorias, elegibilidad y preparación de expedientes. Nunca garantiza adjudicaciones." },
  { name: "Industrial Math Exchange", body: "Empresas describen problemas; agentes los estructuran; expertos proponen métodos; se gestionan entregables y licencias." },
  { name: "Quant Research Lab", body: "Investigación aplicada a riesgo, portafolios, seguros y activos digitales." },
] as const;

const PROCESS = [
  "Empresa describe el problema.", "Kiilonova lo convierte en ficha técnica.", "Agentes identifican métodos y competencias.",
  "Se buscan investigadores que hayan autorizado participar.", "Se propone equipo.", "Se acuerdan alcance, datos, presupuesto, IP y entregables.",
  "Piloto.", "Validación.", "Licenciamiento, implementación o expansión.",
] as const;

export default function MatematicasPage() {
  return (
    <>
      <PageHeader kicker="Matemáticas aplicadas" title={COPY.math}
        subtitle="Cuatro líneas de producto con comprador identificado, y un puente potencial entre academia e industria." />

      <Section kicker="Productos" title="Del método al comprador">
        <div className="grid gap-4 md:grid-cols-2">
          {MATH_PRODUCTS.map((p) => (
            <Card key={p.id}>
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">{p.id} · {p.area}</p>
              <h3 className="mt-1 text-lg font-bold text-navy-900">{p.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.methods.map((m) => <li key={m} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{m}</li>)}
              </ul>
              <dl className="mt-4 grid gap-2 text-sm">
                <div><dt className="inline font-semibold">Compradores: </dt><dd className="inline text-slate-600">{p.buyers}</dd></div>
                <div><dt className="inline font-semibold">Valor vendido: </dt><dd className="inline text-slate-600">{p.value}</dd></div>
              </dl>
              <p className="mt-3 rounded-lg bg-yellow-50 px-3 py-2 text-xs text-yellow-900">{p.limits}</p>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">Nombres de trabajo. El uso de cualquier marca institucional (incluida ICMAM) en nombres de producto requiere autorización escrita.</p>
      </Section>

      <Section id="icmam" className="bg-slate-50" kicker="ICMAM + Kiilonova · colaboración potencial" title="Academia con industria"
        intro="La academia produce conocimiento especializado; las empresas tienen problemas financieros, industriales y operativos. Kiilonova puede estructurar problemas, encontrar correspondencias entre métodos y necesidades y coordinar la validación.">
        <Notice>Propuesta por explorar, pendiente de acuerdo formal. No existe alianza confirmada, no se usan logotipos ni datos de ICMAM, universidades o personas, y ningún investigador figura sin su autorización escrita. Participación voluntaria y consentida; contratos claros de IP, confidencialidad, remuneración y publicación.</Notice>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m, i) => (
            <Card key={m.name}><p className="text-xs font-bold text-sky-600">{i + 1}</p><h3 className="font-bold text-navy-900">{m.name}</h3><p className="mt-1 text-sm text-slate-600">{m.body}</p></Card>
          ))}
        </div>
        <h3 className="mt-10 text-lg font-bold text-navy-900">Proceso</h3>
        <ol className="mt-3 grid gap-2 sm:grid-cols-3">
          {PROCESS.map((s, i) => (
            <li key={s} className="flex gap-3 rounded-xl bg-white p-3 text-sm ring-1 ring-slate-200">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">{i + 1}</span>{s}
            </li>
          ))}
        </ol>
      </Section>

      <Section kicker="Research matching · DEMO" title="De un problema empresarial a una ficha técnica">
        <ResearchMatching problems={RESEARCH_PROBLEMS} />
      </Section>
    </>
  );
}
