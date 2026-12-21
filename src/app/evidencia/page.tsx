import type { Metadata } from "next";
import { EvidenceMatrix } from "@/components/evidence-matrix";
import { Notice, PageHeader, Section } from "@/components/ui";
import { EVIDENCE_MATRIX } from "@/data/evidence";
import { RUST_FOUNDER_REFERENCE, UNITS_ORIGINAL_REFERENCE } from "@/data/founder-reference";

export const metadata: Metadata = { title: "Evidencia técnica" };

const REVIEWS = [
  "“0 ns” no es una medición física válida; reportar distribución, percentiles, metodología y hardware.",
  "2.57 ns/orden calculado desde una prueba agregada no equivale necesariamente a latencia real por orden ni throughput sostenido.",
  "Benchmark de memoria compartida no demuestra latencia wire-to-wire.",
  "AVX-512 no significa que una operación financiera completa se ejecute en una instrucción.",
  "Kani/Prusti verifican propiedades concretas; no prueban que todo el sistema jamás tendrá errores.",
  "Hashes Merkle dan integridad y evidencia de alteración, no certifican por sí solos cumplimiento CNBV.",
  "VPIN es una métrica/modelo; no garantiza bloqueo efectivo en 100 ns.",
  "AtomicPtr/hot reload requieren seguridad de memoria, sincronización, pruebas y rollback.",
  "ROOT es un framework de análisis científico principalmente basado en C++, no un lenguaje.",
  "No afirmar integraciones con bancos, CME, SAFE, SAT, CNBV, VUCEM o exchanges sin evidencia y permisos.",
  "Spreads, ahorros, factoraje, retornos, drawdown y tarifas deben ser hipótesis hasta contar con datos y contratos.",
  "“Max Drawdown 0.000%” no es promesa admisible.",
  "Evitar “monopolio garantizado”; explicar ventajas defendibles, distribución, integración, datos consentidos y costos de cambio.",
] as const;

export default function EvidenciaPage() {
  return (
    <>
      <PageHeader kicker="Evidencia técnica" title="Cada afirmación tiene un estado."
        subtitle="Afirmación | Estado | Evidencia | Responsable | Próximo paso. El material del fundador se conserva literal como referencia, no como claim verificado." />
      <Section kicker="Matriz" title="Matriz de evidencia">
        <EvidenceMatrix claims={EVIDENCE_MATRIX} />
      </Section>
      <Section className="bg-slate-50" kicker="Integridad" title="Revisiones obligatorias">
        <ul className="grid gap-2 md:grid-cols-2">
          {REVIEWS.map((r) => <li key={r} className="rounded-xl bg-white p-3 text-sm text-slate-700 ring-1 ring-slate-200">{r}</li>)}
        </ul>
      </Section>
      <Section kicker="Material técnico del fundador" title="Rust: lo construido y la frontera (referencia literal)">
        <Notice>Texto conservado literalmente del fundador. Sus cifras y afirmaciones NO están verificadas por este sitio; su estado está en la matriz de arriba.</Notice>
        <details className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer font-semibold text-navy-900">Parte I · Rust: lo que ya hicimos vs. la frontera máxima</summary>
          <pre className="mt-4 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-700">{RUST_FOUNDER_REFERENCE}</pre>
        </details>
        <details className="mt-3 rounded-2xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer font-semibold text-navy-900">Detalle técnico original de las 33 unidades</summary>
          <pre className="mt-4 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-700">{UNITS_ORIGINAL_REFERENCE}</pre>
        </details>
      </Section>
    </>
  );
}
