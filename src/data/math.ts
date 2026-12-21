export interface MathProduct {
  readonly id: "A" | "B" | "C" | "D";
  readonly area: string;
  readonly name: string;
  readonly methods: readonly string[];
  readonly buyers: string;
  readonly value: string;
  readonly limits: string;
}

/** Nombres de trabajo: el uso de la marca ICMAM requiere autorización escrita. */
export const MATH_PRODUCTS: readonly MathProduct[] = [
  { id: "A", area: "Actuaría y seguros", name: "Actuarial Intelligence",
    methods: ["Frecuencia y severidad de siniestros", "Valores extremos y colas pesadas", "GLM y modelos de credibilidad", "Reservas y proyección de pérdidas", "Monte Carlo", "VaR y CVaR", "Riesgo de acumulación", "Riesgo de transporte y mercancía", "Pricing actuarial", "Detección de fraude", "Validación y backtesting"],
    buyers: "Aseguradoras, reaseguradoras, brokers y empresas logísticas.",
    value: "Mejor estimación de pérdidas, selección de riesgos y precio técnico.",
    limits: "No promete eliminar pérdidas." },
  { id: "B", area: "Fondos y hedge funds", name: "Quant Intelligence",
    methods: ["Optimización de portafolios", "Volatilidad, GARCH y volatilidad estocástica", "Procesos de difusión y EDE", "Optimización robusta", "Liquidez y contraparte", "Riesgo de mercado", "Stress testing", "VaR/CVaR", "Detección de cambios de régimen", "Correlaciones y matrices aleatorias", "Control de drawdown", "Costos de transacción y slippage", "Modelos de ejecución"],
    buyers: "Gestores, family offices, fondos, bancos y tesorerías.",
    value: "Medición de riesgo, robustez de portafolios y calidad de ejecución.",
    limits: "No promete alfa, retornos, ausencia de drawdown ni superar benchmarks. Exige backtesting sin look-ahead, costos realistas, paper trading, controles y revisión regulatoria." },
  { id: "C", area: "Criptoactivos y activos digitales", name: "Digital Asset Risk Observatory",
    methods: ["Liquidez", "Contraparte y custodia", "Riesgo de stablecoins", "Exposición a exchanges", "Riesgo de smart contracts", "Monitoreo on-chain con fuentes legítimas", "Volatilidad y correlación", "Riesgo de mercado y liquidez", "Reconciliación, trazabilidad y límites"],
    buyers: "Tesorerías, fondos y empresas con exposición a activos digitales.",
    value: "Visibilidad de riesgos y controles de exposición.",
    limits: "No es custodio, exchange, emisor ni asesor de inversión." },
  { id: "D", area: "Industria", name: "Industrial Mathematics Exchange",
    methods: ["Optimización combinatoria", "Programación lineal y entera", "Ruteo y asignación", "Simulación", "Predicción de demanda", "Control estadístico", "Gemelos digitales cuando existan datos y validación"],
    buyers: "Manufactura, logística, energía y retail.",
    value: "Menores costos operativos y mejores decisiones de capacidad.",
    limits: "Los resultados dependen de datos disponibles y validación en campo." },
];

export interface ResearchProblem {
  readonly id: string;
  readonly problem: string;
  readonly sector: string;
  readonly methods: readonly string[];
  readonly competencies: readonly string[];
  readonly data: string;
  readonly experiment: string;
}

/** Ejemplos DEMO para el matching problema → método. Una coincidencia es una hipótesis. */
export const RESEARCH_PROBLEMS: readonly ResearchProblem[] = [
  { id: "carga", problem: "Una aseguradora quiere tarificar seguro de carga por ruta y temporada.", sector: "Seguros",
    methods: ["Modelos de frecuencia/severidad", "Teoría de valores extremos", "GLM con efectos de ruta"],
    competencies: ["Actuaría", "Estadística bayesiana", "Riesgo climático"],
    data: "Siniestros históricos por ruta, valores asegurados, clima.", experiment: "Backtesting de pricing en 2 años de pólizas fuera de muestra." },
  { id: "contenedores", problem: "Un consolidador quiere llenar mejor contenedores de varias PyMEs.", sector: "Logística",
    methods: ["Bin packing 3D", "Programación entera", "Recocido simulado"],
    competencies: ["Investigación de operaciones", "Optimización combinatoria"],
    data: "Dimensiones, pesos, restricciones de compatibilidad y fechas.", experiment: "Comparar ocupación vs plan manual en 10 embarques." },
  { id: "tesoreria", problem: "Una tesorería quiere medir el riesgo de su exposición cambiaria por factura.", sector: "Finanzas corporativas",
    methods: ["Simulación Monte Carlo", "VaR/CVaR", "Modelos de volatilidad GARCH"],
    competencies: ["Finanzas cuantitativas", "Series de tiempo"],
    data: "Calendario de pagos en divisas y tipos de cambio históricos.", experiment: "Stress test de 12 meses con escenarios históricos." },
  { id: "demanda", problem: "Un distribuidor quiere anticipar quiebres de inventario de productos importados.", sector: "Retail / distribución",
    methods: ["Filtros de Kalman", "Modelos jerárquicos de demanda", "Control estadístico"],
    competencies: ["Pronóstico", "Estadística aplicada"],
    data: "Ventas por SKU, tiempos de entrega, inventario.", experiment: "Backtest de pronóstico vs reabastecimiento real." },
];
