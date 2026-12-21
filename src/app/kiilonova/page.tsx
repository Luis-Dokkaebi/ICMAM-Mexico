import type { Metadata } from "next";
import { AgentOrchestration } from "@/components/agent-orchestration";
import { Card, Notice, PageHeader, Section } from "@/components/ui";
import { COPY } from "@/data/site";

export const metadata: Metadata = { title: "Kiilonova Intelligence" };

const RESPONSIBILITIES = [
  "Ingesta de datos estructurados y no estructurados.",
  "Extracción de entidades, relaciones y eventos.",
  "Clasificación documental.",
  "Construcción de contexto por empresa y caso.",
  "Selección y coordinación de agentes.",
  "Descomposición de tareas.",
  "Ejecución de herramientas autorizadas.",
  "Verificación contra evidencia.",
  "Escalamiento de decisiones de riesgo a humanos.",
  "Registro de decisiones, versiones, permisos y auditoría.",
  "Evaluación del desempeño.",
  "Propuesta controlada de mejoras.",
] as const;

const EVOLUTION = ["Observación", "Propuesta", "Pruebas offline", "Evaluación", "Aprobación humana", "Despliegue versionado", "Monitoreo", "Rollback"] as const;

const GOVERNANCE = [
  "Aislamiento multi-tenant", "RBAC", "Consentimiento", "Finalidad", "Cifrado", "Minimización", "Retención", "Logs de auditoría",
  "Gestión de secretos", "Separación de ambientes", "Revisión humana", "Privacidad diferencial solo si está implementada y validada",
] as const;

export default function KiilonovaPage() {
  return (
    <>
      <PageHeader kicker="Kiilonova Intelligence" title="Arquitectura semántica de agentes autoevolutivos."
        subtitle="Software dinámico de orquestación de agentes autoevolutivos: convierte datos y conocimiento especializado en decisiones y flujos de trabajo coordinados. No es un chatbot ni un OCR." />

      <Section kicker="Demo" title={COPY.agents}>
        <AgentOrchestration />
      </Section>

      <Section className="bg-slate-50" kicker="Responsabilidades" title="Doce responsabilidades del orquestador">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RESPONSIBILITIES.map((r, i) => (
            <li key={r} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-sm font-bold text-sky-600">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm text-slate-700">{r}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section kicker="Autoevolución con controles" title="“Autoevolutivo” no significa cambiar producción sin permiso."
        intro="No modifica código de producción, no mueve dinero y no cambia límites de riesgo sin controles. Toda mejora sigue este ciclo obligatorio:">
        <ol className="flex flex-wrap items-center gap-2">
          {EVOLUTION.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1.5 text-sm font-semibold ${s === "Aprobación humana" ? "bg-gold text-navy-950" : "bg-navy-900 text-white"}`}>{i + 1}. {s}</span>
              {i < EVOLUTION.length - 1 && <span aria-hidden className="text-slate-400">›</span>}
            </li>
          ))}
        </ol>
      </Section>

      <Section className="bg-slate-50" kicker="Contexto en dos velocidades" title="Recuperar solo lo pertinente"
        intro="No es una “ventana de contexto masiva”: no se almacena todo indiscriminadamente. Se usa recuperación contextual, partición por cliente, políticas de acceso, trazabilidad y minimización.">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">A · Hot context (operativo)</p>
            <h3 className="mt-1 text-lg font-bold text-navy-900">Estado crítico mínimo</h3>
            <p className="mt-2 text-sm text-slate-600">Saldos, límites, estado de pago, exposición, permisos y alertas estrictamente necesarios para operar rápido.</p>
          </Card>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">B · Deep context (semántico)</p>
            <h3 className="mt-1 text-lg font-bold text-navy-900">Evidencia recuperada por relevancia</h3>
            <p className="mt-2 text-sm text-slate-600">Documentos, contratos, historial, facturas, pedimentos, catálogos y evidencia. Se recupera solo el subconjunto pertinente al caso.</p>
          </Card>
        </div>
      </Section>

      <Section kicker="Gobernanza" title="Controles, no promesas absolutas">
        <ul className="flex flex-wrap gap-2">
          {GOVERNANCE.map((g) => <li key={g} className="rounded-full bg-sky-50 px-3 py-1.5 text-sm text-sky-900 ring-1 ring-sky-200">{g}</li>)}
        </ul>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Notice tone="sky">La empresa conserva derechos sobre sus datos según contrato y ley. Pay Mex/Kiilonova no es dueño de la capa de datos del cliente: se definen controlador, encargado, finalidad, derechos, retención y portabilidad conforme a la ley aplicable (p. ej. Ley 1581 de 2012 en Colombia; LFPDPPP en México).</Notice>
          <Notice>No prometemos “gobernanza absoluta”, “cero fugas” ni “cero alucinaciones”. Medimos errores, los documentamos y escalamos a personas las decisiones de riesgo.</Notice>
        </div>
      </Section>
    </>
  );
}
