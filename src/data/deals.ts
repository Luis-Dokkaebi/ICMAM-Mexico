import type { Deal } from "@/lib/types";

/**
 * Deal flow DEMO: oportunidades SINTÉTICAS para mostrar el flujo de análisis.
 * No son empresas reales, no hay inversión comprometida y ninguna cifra es histórica.
 */
export const DEMO_DEALS: readonly Deal[] = [
  { id: "D-001", name: "DEMO · Landed Cost Colombia", country: "Colombia", sector: "Comercio transfronterizo", stage: "Investigación",
    capitalUsd: 120000, useOfFunds: "Validación aduanal, MVP y 2 personas comerciales por 9 meses.",
    customers: null, mrrUsd: null, retentionPct: null, cacUsd: null, ltvUsd: null, grossMarginPct: null,
    burnUsd: 11000, runwayMonths: null, pipeline: "15 entrevistas planeadas", risks: "Disposición de pago; tablas desactualizadas", nextMilestone: "15 entrevistas" },
  { id: "D-002", name: "DEMO · Pago Transparente a Proveedores", country: "Colombia–México", sector: "Pagos empresariales", stage: "Idea",
    capitalUsd: 350000, useOfFunds: "Cumplimiento, integración con proveedor habilitado y equipo de operaciones.",
    customers: null, mrrUsd: null, retentionPct: null, cacUsd: null, ltvUsd: null, grossMarginPct: null,
    burnUsd: 18000, runwayMonths: null, pipeline: "Sin pipeline medido", risks: "Regulación cambiaria; proveedor habilitado", nextMilestone: "Seleccionar proveedor habilitado" },
  { id: "D-003", name: "DEMO · Clasificación Arancelaria Asistida", country: "México", sector: "Automatización documental", stage: "Prototipo",
    capitalUsd: 200000, useOfFunds: "Dataset etiquetado por especialistas y evaluación de precisión.",
    customers: 2, mrrUsd: 900, retentionPct: 100, cacUsd: 2500, ltvUsd: 9000, grossMarginPct: 70,
    burnUsd: 14000, runwayMonths: 8, pipeline: "6 agencias interesadas (sintético)", risks: "Responsabilidad legal", nextMilestone: "Precisión ≥ 90 % en 200 casos" },
  { id: "D-004", name: "DEMO · Riesgo de Carga por Ruta", country: "México–Asia", sector: "Riesgo actuarial", stage: "Idea",
    capitalUsd: 250000, useOfFunds: "Datos de siniestros con broker y validación actuarial.",
    customers: null, mrrUsd: null, retentionPct: null, cacUsd: null, ltvUsd: null, grossMarginPct: null,
    burnUsd: 9000, runwayMonths: null, pipeline: "Sin pipeline medido", risks: "Acceso a datos de siniestros", nextMilestone: "Acuerdo de datos con un broker" },
  { id: "D-005", name: "DEMO · Alerta de Suplantación (BEC)", country: "Colombia", sector: "Software B2B", stage: "Piloto",
    capitalUsd: 150000, useOfFunds: "Integraciones con ERPs y fuerza comercial.",
    customers: 4, mrrUsd: 1600, retentionPct: 92, cacUsd: 1800, ltvUsd: 12000, grossMarginPct: 78,
    burnUsd: 12000, runwayMonths: 10, pipeline: "10 cuentas en conversación (sintético)", risks: "Falsos positivos", nextMilestone: "Convertir piloto en contrato" },
  { id: "D-006", name: "DEMO · Reabastecimiento Predictivo", country: "Colombia", sector: "Logística", stage: "Investigación",
    capitalUsd: 180000, useOfFunds: "Backtesting con datos autorizados y MVP.",
    customers: null, mrrUsd: null, retentionPct: null, cacUsd: null, ltvUsd: null, grossMarginPct: null,
    burnUsd: 10000, runwayMonths: null, pipeline: "Sin pipeline medido", risks: "Calidad de datos de ventas", nextMilestone: "Backtest con un distribuidor" },
  { id: "D-007", name: "DEMO · Optimización de Contenedores", country: "México", sector: "Inteligencia matemática", stage: "Prototipo",
    capitalUsd: 100000, useOfFunds: "Integración con consolidadores.",
    customers: 1, mrrUsd: 500, retentionPct: null, cacUsd: 3000, ltvUsd: null, grossMarginPct: 60,
    burnUsd: 7000, runwayMonths: 6, pipeline: "3 consolidadores (sintético)", risks: "Coordinación operativa", nextMilestone: "Ahorro medido en 10 contenedores" },
  { id: "D-008", name: "DEMO · Observatorio de Riesgo de Activos Digitales", country: "México", sector: "Activos digitales (regulado)", stage: "Idea",
    capitalUsd: 220000, useOfFunds: "Fuentes on-chain legítimas y revisión regulatoria.",
    customers: null, mrrUsd: null, retentionPct: null, cacUsd: null, ltvUsd: null, grossMarginPct: null,
    burnUsd: 9000, runwayMonths: null, pipeline: "Sin pipeline medido", risks: "Regulación; no es custodio ni asesor", nextMilestone: "Opinión legal" },
];
