# ICMAM-Mexico · Pay Mex Colombia | Pay Mex Venture Capital

Sitio institucional y herramientas DEMO: capital, comercio e inteligencia matemática para conectar mercados entre Colombia, México y Asia.

> **Aviso.** Pay Mex Venture Capital es un centro de venture building e inteligencia de oportunidades. No es un fondo regulado, gestor de activos, broker ni asesor financiero. Los datos marcados **DEMO** son sintéticos y los cálculos del simulador son **SIMULACIÓN**. La relación con ICMAM es una propuesta por explorar, sin acuerdo formal.

## Stack

- Next.js 16 (App Router) + TypeScript estricto
- Tailwind CSS 4
- Zod 4 (validación en cliente y servidor)
- Recharts 3 (gráficas)
- Supabase opcional (PostgREST desde el servidor; esquema con RLS en `supabase/schema.sql`)
- Vitest (pruebas unitarias de métricas, simulador, esquemas, CSV y datos)
- Componente compartido `venture-n4` (web component sin dependencias) en `public/n4/venture-n4.js`

## Mapa de páginas

| Ruta | Contenido |
|---|---|
| `/` | Componente venture-n4, portada, tres pilares, “cinco minutos”, estado real |
| `/colombia` | Posicionamiento, problemas a validar, flujos A–D, dashboard Colombia |
| `/venture-capital` | Dashboard VC, tesis de inversión, Startup Studio |
| `/venture-capital/studio/[slug]` | Ficha completa de proyecto (ICP, comprador, MVP, riesgos, 30/60/90) |
| `/comercio-pagos` | Cómo se relacionan pagos, comercio, importación, logística, riesgo y datos |
| `/kiilonova` | Arquitectura de agentes, demo de orquestación, autoevolución con controles, contexto en dos velocidades, gobernanza |
| `/matematicas` | Productos de matemáticas aplicadas, ICMAM + Kiilonova (potencial), research matching |
| `/portafolio` | Catálogo interactivo de las 33 unidades con filtros y referencia original del fundador |
| `/deal-flow` | Registro DEMO con filtros, edición de etapa por rol, gráfica y exportación CSV |
| `/metricas` | MRR, ARR, GMV, take rate, CAC, LTV, margen, churn, NRR, payback, burn, runway |
| `/simulador` | Escenarios conservador/base/optimista con fórmulas visibles y tabla |
| `/data-room` | Data room DEMO, uso de fondos, riesgos, reglas de valoración |
| `/evidencia` | Matriz Afirmación/Estado/Evidencia/Responsable/Próximo paso + material Rust literal |
| `/equipo`, `/roadmap`, `/contacto` | Equipo y alianzas, plan 30/60/90, formulario validado |
| `/dashboard`, `/presentacion`, `/cumplimiento` | Dashboard ejecutivo, presentación para inversionistas (imprimible), checklist |
| `/api/contacto` | POST validado con Zod, rate limit y honeypot; guarda en Supabase si está configurado |

## Desarrollo local

```bash
npm ci
npm run dev        # http://localhost:3000
npm test           # pruebas unitarias
npm run test:coverage
npm run build      # compilación de producción
```

## Variables de entorno

Copia `.env.example` a `.env.local`. Todas son opcionales: sin ellas el sitio funciona en modo DEMO y el formulario de contacto valida pero no almacena.

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública para metadatos y sitemap |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Solo servidor: guarda solicitudes en `public.contact_requests` |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Reservadas para Supabase Auth |

Nunca expongas la service role key en el cliente.

## Supabase

1. Crea un proyecto en Supabase.
2. Ejecuta `supabase/schema.sql` en el SQL editor (tablas, índices y políticas RLS multi-tenant).
3. Define `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` en Vercel (Production y Preview).

## Despliegue en Vercel

Proyecto: `icmam-mexico` (mismo nombre que el repositorio). Framework detectado: Next.js; no requiere configuración extra (`vercel.json` solo fija el framework).

```bash
npx vercel link --project icmam-mexico
npx vercel deploy --prod
```

O conecta el repositorio `Luis-Dokkaebi/ICMAM-Mexico` desde el dashboard de Vercel.

## Componente venture-n4

`public/n4/venture-n4.js` es copia byte a byte de la fuente canónica `Luis-Dokkaebi/Pay-Mex-deep-supplier` → `n4/venture-n4.js`. No editar la copia: cambiar la fuente y volver a copiar. Este sitio usa la venture `15` (Pay Mex VC · Sourcing & Deal Intelligence).

## Reglas de contenido

- No inventar clientes, contratos, inversión, retornos ni relaciones. Sin evidencia: “pendiente de medición”.
- Material técnico del fundador conservado literal en `src/data/founder-reference.ts` (generado del documento fuente) y mostrado con estado de evidencia.
- No usar marcas, logotipos ni datos de ICMAM, universidades, fondos o personas sin autorización escrita.
