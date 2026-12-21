/** Estados de evidencia para afirmaciones técnicas y comerciales (sección 14). */
export const EVIDENCE_STATUSES = [
  "Verificado con evidencia",
  "Prototipo reproducible",
  "Benchmark interno pendiente de auditoría",
  "En desarrollo",
  "Roadmap",
  "Hipótesis comercial",
] as const;
export type EvidenceStatus = (typeof EVIDENCE_STATUSES)[number];

/** Etapas de un proyecto del Startup Studio / portafolio (sección 4.B). */
export const STAGES = ["Idea", "Investigación", "Prototipo", "Piloto", "Ingresos", "Escalamiento"] as const;
export type Stage = (typeof STAGES)[number];

export const UNIT_BLOCKS = [
  { id: "I", title: "Liquidez, divisas y tesorería", range: "1–9" },
  { id: "II", title: "Aduanas, logística y cadena de suministro", range: "10–18" },
  { id: "III", title: "Software operativo, fiscal y compras B2B", range: "19–27" },
  { id: "IV", title: "Red, datos y efecto compuesto", range: "28–33" },
] as const;
export type UnitBlockId = (typeof UNIT_BLOCKS)[number]["id"];

export interface BusinessUnit {
  readonly n: number;
  readonly block: UnitBlockId;
  readonly name: string;
  readonly problem: string;
  readonly solution: string;
  readonly client: string;
  readonly tech: string;
  readonly stage: Stage;
  readonly evidence: string;
  readonly risk: string;
  readonly revenue: string;
  readonly nextMilestone: string;
  /** Advertencia de integridad (secciones 9 y 14 del prompt maestro). */
  readonly caveat?: string;
}

export interface StudioProject {
  readonly slug: string;
  readonly name: string;
  readonly unitRefs: readonly number[];
  readonly stage: Stage;
  readonly problem: string;
  readonly icp: string;
  readonly economicBuyer: string;
  readonly user: string;
  readonly solution: string;
  readonly differentiation: string;
  readonly tech: readonly string[];
  readonly competitors: readonly string[];
  readonly revenueModel: string;
  readonly costs: readonly string[];
  readonly risks: readonly string[];
  readonly mvp: string;
  readonly demandEvidence: string;
  readonly metrics: readonly string[];
  readonly milestones: { readonly d30: string; readonly d60: string; readonly d90: string };
}

export const COUNTRIES = ["Colombia", "México", "Colombia–México", "México–Asia"] as const;
export type Country = (typeof COUNTRIES)[number];

export interface Deal {
  readonly id: string;
  readonly name: string;
  readonly country: Country;
  readonly sector: string;
  readonly stage: Stage;
  readonly capitalUsd: number;
  readonly useOfFunds: string;
  /** null = pendiente de medición. */
  readonly customers: number | null;
  readonly mrrUsd: number | null;
  readonly retentionPct: number | null;
  readonly cacUsd: number | null;
  readonly ltvUsd: number | null;
  readonly grossMarginPct: number | null;
  readonly burnUsd: number | null;
  readonly runwayMonths: number | null;
  readonly pipeline: string;
  readonly risks: string;
  readonly nextMilestone: string;
}

export interface EvidenceClaim {
  readonly id: string;
  readonly claim: string;
  readonly status: EvidenceStatus;
  readonly evidence: string;
  readonly owner: string;
  readonly nextStep: string;
  /** Revisión obligatoria de integridad técnica (sección 14). */
  readonly review?: string;
}

export const ROLES = [
  "Visitante",
  "Fundador/admin",
  "Analista",
  "Socio institucional",
  "Inversionista invitado",
  "Investigador",
  "Empresa cliente",
] as const;
export type Role = (typeof ROLES)[number];

/** Roles que pueden cambiar la etapa de un deal (demo de permisos por rol). */
export const ROLES_CAN_EDIT_DEALS: readonly Role[] = ["Fundador/admin", "Analista"];
