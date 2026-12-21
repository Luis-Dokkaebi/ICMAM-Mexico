export const SITE = {
  name: "Pay Mex Colombia | Pay Mex Venture Capital",
  shortName: "Pay Mex",
  repo: "ICMAM-Mexico",
  thesis:
    "Pay Mex conecta capital, comercio e inteligencia matemática para resolver problemas financieros y operativos entre Colombia, México y Asia. Kiilonova convierte datos y conocimiento especializado en decisiones y flujos de trabajo coordinados mediante agentes.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://icmam-mexico.vercel.app",
} as const;

export interface NavItem {
  readonly href: string;
  readonly label: string;
  /** Etiqueta corta para la barra de escritorio. */
  readonly short?: string;
}

export const NAV: readonly NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/colombia", label: "Pay Mex Colombia", short: "Colombia" },
  { href: "/venture-capital", label: "Pay Mex Venture Capital", short: "Venture Capital" },
  { href: "/comercio-pagos", label: "Comercio y pagos", short: "Comercio y pagos" },
  { href: "/kiilonova", label: "Kiilonova Intelligence", short: "Kiilonova" },
  { href: "/matematicas", label: "Matemáticas aplicadas", short: "Matemáticas" },
  { href: "/portafolio", label: "Portafolio de 33 unidades", short: "33 unidades" },
  { href: "/deal-flow", label: "Oportunidades / Deal Flow", short: "Deal flow" },
  { href: "/metricas", label: "Métricas y Data Room", short: "Métricas" },
  { href: "/equipo", label: "Equipo y alianzas", short: "Equipo" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/contacto", label: "Contacto" },
];

/** Rutas secundarias (dashboards y herramientas). */
export const SECONDARY_NAV: readonly NavItem[] = [
  { href: "/dashboard", label: "Dashboard ejecutivo" },
  { href: "/simulador", label: "Simulador" },
  { href: "/data-room", label: "Data room" },
  { href: "/evidencia", label: "Evidencia técnica" },
  { href: "/presentacion", label: "Presentación ejecutiva" },
  { href: "/cumplimiento", label: "Seguridad y cumplimiento" },
];

export const COPY = {
  friction: "Convertimos fricción operativa en flujos medibles.",
  connect: "Conectamos comercio, capital e inteligencia matemática.",
  math: "La matemática crea valor cuando resuelve un problema que alguien necesita pagar.",
  agents: "Los agentes coordinan; la evidencia valida; las personas autorizan decisiones críticas.",
  noPromise: "No vendemos una promesa de IA: construimos flujos verificables.",
  validateFirst: "Primero validamos un problema. Después escalamos la infraestructura.",
} as const;

export const LEGAL_NOTICE =
  "Pay Mex Venture Capital es un centro de venture building e inteligencia de oportunidades. No es un fondo regulado, gestor de activos, broker ni asesor financiero. Nada en este sitio es una oferta de valores ni una recomendación de inversión. El capital de venture capital puede perderse. Los datos marcados DEMO son sintéticos.";
