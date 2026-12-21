export interface FlowStep {
  readonly label: string;
  /** Quién ejecuta el paso. "Persona" marca decisiones críticas con aprobación humana. */
  readonly actor: "Usuario" | "Agentes Kiilonova" | "Persona" | "Entidad habilitada";
}

export interface Flow {
  readonly id: "A" | "B" | "C" | "D";
  readonly title: string;
  readonly summary: string;
  readonly steps: readonly FlowStep[];
  readonly guardrail: string;
}

export const FLOWS: readonly Flow[] = [
  {
    id: "A", title: "Abastecimiento", summary: "De una necesidad de producto a una compra coordinada con proveedores autorizados.",
    steps: [
      { label: "Empresa indica producto, especificación y cantidad.", actor: "Usuario" },
      { label: "Agentes estructuran la solicitud.", actor: "Agentes Kiilonova" },
      { label: "Buscan proveedores y comparan condiciones.", actor: "Agentes Kiilonova" },
      { label: "Evalúan señales de riesgo y documentación disponible.", actor: "Agentes Kiilonova" },
      { label: "Calculan costo estimado puesto en destino.", actor: "Agentes Kiilonova" },
      { label: "Usuario revisa y aprueba.", actor: "Persona" },
      { label: "Se coordina compra y logística con proveedores autorizados.", actor: "Entidad habilitada" },
    ],
    guardrail: "Ninguna compra se ejecuta sin aprobación explícita del usuario.",
  },
  {
    id: "B", title: "Pago empresarial", summary: "Cotización transparente y ejecución por entidad legalmente habilitada.",
    steps: [
      { label: "Usuario inicia pago.", actor: "Usuario" },
      { label: "Se validan identidad, beneficiario y documentos.", actor: "Agentes Kiilonova" },
      { label: "Se consultan proveedores y rieles de pago habilitados.", actor: "Agentes Kiilonova" },
      { label: "Se calcula costo total, tipo de cambio y comisiones.", actor: "Agentes Kiilonova" },
      { label: "Se muestra cotización transparente.", actor: "Agentes Kiilonova" },
      { label: "Usuario autoriza.", actor: "Persona" },
      { label: "Ejecución por entidad/proveedor legalmente habilitado.", actor: "Entidad habilitada" },
      { label: "Conciliación y evidencia auditable.", actor: "Agentes Kiilonova" },
    ],
    guardrail: "Pay Mex no custodia ni mueve fondos: la ejecución la realiza una entidad habilitada. Este sitio no ejecuta pagos.",
  },
  {
    id: "C", title: "Importación", summary: "De la factura proforma al costo puesto en bodega con revisión especializada.",
    steps: [
      { label: "Captura de factura proforma y descripción.", actor: "Usuario" },
      { label: "Extracción documental.", actor: "Agentes Kiilonova" },
      { label: "Sugerencia de clasificación arancelaria con evidencia y confianza.", actor: "Agentes Kiilonova" },
      { label: "Identificación de requisitos, permisos y normas.", actor: "Agentes Kiilonova" },
      { label: "Cálculo de impuestos, flete, seguro y costo puesto en bodega.", actor: "Agentes Kiilonova" },
      { label: "Revisión por agente aduanal o especialista.", actor: "Persona" },
      { label: "Seguimiento de hitos.", actor: "Agentes Kiilonova" },
      { label: "Conciliación documental y financiera.", actor: "Agentes Kiilonova" },
    ],
    guardrail: "La clasificación es una sugerencia: la firma un especialista. La estimación no es la liquidación oficial.",
  },
  {
    id: "D", title: "Tendencias", summary: "Señales públicas de demanda para decidir qué productos validar.",
    steps: [
      { label: "Selección de ciudad/región.", actor: "Usuario" },
      { label: "Detección de señales públicas de demanda.", actor: "Agentes Kiilonova" },
      { label: "Análisis de fuentes públicas y APIs autorizadas.", actor: "Agentes Kiilonova" },
      { label: "Estimación de adquisición, logística y margen.", actor: "Agentes Kiilonova" },
      { label: "Recomendación para validar productos.", actor: "Agentes Kiilonova" },
      { label: "Conexión con proveedores/distribuidores.", actor: "Persona" },
      { label: "Medición de conversión, margen y rotación.", actor: "Agentes Kiilonova" },
    ],
    guardrail: "Solo fuentes públicas y APIs autorizadas; no se accede a datos privados ni se identifica a “todos los influencers”. Una señal de tendencia no es una venta verificada.",
  },
];

export const COLOMBIA_PROBLEMS: readonly string[] = [
  "Fricción y costo de pagos empresariales internacionales.",
  "Riesgo cambiario y poca visibilidad del costo total.",
  "Fragmentación documental.",
  "Incertidumbre sobre proveedores.",
  "Complejidad de importación y logística.",
  "Dificultad para conectar compradores, proveedores y distribuidores.",
  "Falta de inteligencia de demanda y tendencias.",
];
