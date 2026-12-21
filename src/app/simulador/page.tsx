import type { Metadata } from "next";
import { ScenarioSimulator } from "@/components/scenario-simulator";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Simulador de escenarios" };

export default function SimuladorPage() {
  return (
    <>
      <PageHeader kicker="Venture Capital · Simulador" title="Escenarios conservador, base y optimista."
        subtitle="Clientes, ingreso recurrente, GMV, take rate, margen, CAC, churn, costos, caja y runway. Cambia un supuesto y observa su efecto." />
      <Section><ScenarioSimulator /></Section>
    </>
  );
}
