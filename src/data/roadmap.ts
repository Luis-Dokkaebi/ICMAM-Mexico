export interface RoadmapPhase {
  readonly days: string;
  readonly title: string;
  readonly items: readonly string[];
  readonly exit: string;
}

export const ROADMAP: readonly RoadmapPhase[] = [
  { days: "Días 1–30", title: "Validación", exit: "Segmento elegido, problema confirmado y al menos 2 cartas de interés.",
    items: [
      "Elegir un segmento inicial colombiano.",
      "Entrevistar al menos 15 compradores potenciales.",
      "Identificar un flujo repetido de pagos/importación.",
      "Mapear requisitos legales y proveedores habilitados.",
      "Seleccionar una funcionalidad MVP.",
      "Obtener cartas de interés o acuerdos de piloto, sin llamarlos contratos pagados.",
      "Definir métricas de línea base.",
    ] },
  { days: "Días 31–60", title: "MVP y piloto", exit: "Piloto operando con datos autorizados y disposición de pago medida.",
    items: [
      "Construir onboarding y flujo operativo.",
      "Implementar un caso de uso Kiilonova.",
      "Incorporar trazabilidad y permisos.",
      "Probar con datos sintéticos y luego autorizados.",
      "Medir tiempo, errores, costo y satisfacción.",
      "Validar disposición de pago.",
    ] },
  { days: "Días 61–90", title: "Monetización", exit: "Decisión basada en evidencia: profundizar, ajustar o detener.",
    items: [
      "Convertir piloto en contrato pagado si hay validación.",
      "Medir MRR, ingresos transaccionales, margen y retención.",
      "Documentar resultados.",
      "Preparar data room.",
      "Decidir si profundizar Colombia, México o una ruta adicional.",
      "Escalar solo con evidencia.",
    ] },
];
