import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { COPY, LEGAL_NOTICE, SITE } from "@/data/site";
import { ROADMAP } from "@/data/roadmap";

export const metadata: Metadata = { title: "Presentación ejecutiva" };

function Slide({ n, kicker, title, children, dark = false }: { n: number; kicker: string; title: string; children: ReactNode; dark?: boolean }) {
  return (
    <section className={`print-break flex min-h-[85vh] flex-col justify-center border-b px-6 py-16 sm:px-12 ${dark ? "bg-navy-900 text-white" : "bg-white"}`} aria-label={`Diapositiva ${n}`}>
      <div className="mx-auto w-full max-w-5xl">
        <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${dark ? "text-gold" : "text-sky-600"}`}>{String(n).padStart(2, "0")} · {kicker}</p>
        <h2 className={`mt-3 text-3xl font-extrabold leading-tight sm:text-4xl ${dark ? "" : "text-navy-900"}`}>{title}</h2>
        <div className={`mt-8 text-base sm:text-lg ${dark ? "text-sky-100" : "text-slate-700"}`}>{children}</div>
      </div>
    </section>
  );
}

const bullets = (items: readonly string[]) => <ul className="grid gap-3">{items.map((i) => <li key={i} className="flex gap-3"><span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gold" />{i}</li>)}</ul>;

export default function PresentacionPage() {
  return (
    <div>
      <div className="no-print border-b bg-yellow-50 px-4 py-2 text-center text-xs text-yellow-900">
        Presentación para socios e inversionistas · usa Imprimir del navegador para exportar a PDF · cifras DEMO o pendientes
      </div>
      <Slide n={1} kicker="Pay Mex Colombia · Pay Mex Venture Capital" title="Capital, comercio e inteligencia matemática para conectar mercados." dark>
        <Image src="/brand/paymex-logotipo-blanco.png" alt="PAYMEX BTC" width={1763} height={249} className="h-8 w-auto" />
        <p className="mt-6 max-w-3xl">{SITE.thesis}</p>
      </Slide>
      <Slide n={2} kicker="Problema" title="Mover dinero es la parte fácil.">
        <p>Las empresas que importan coordinan información, pagos, proveedores, documentación, logística, riesgo y capital en sistemas fragmentados. El costo total, el riesgo del proveedor y el estado de cada operación quedan poco visibles.</p>
      </Slide>
      <Slide n={3} kicker="Solución" title="Una capa de infraestructura con evidencia.">
        {bullets(["Pay Mex Colombia: abastecimiento, pago empresarial, importación y tendencias.", "Kiilonova: agentes que interpretan contexto, coordinan tareas y dejan evidencia de cada decisión.", "Ejecución de pagos solo por entidades habilitadas; personas autorizan lo crítico."])}
      </Slide>
      <Slide n={4} kicker="Por qué ahora y por qué Colombia" title="Validar una ruta antes de escalar.">
        {bullets(["Validar un segmento y una ruta específica.", "Entender regulación local, pagos, importación, datos y contratación.", "Seleccionar proveedores habilitados y conseguir clientes piloto.", "Medir el valor económico antes de expandir."])}
      </Slide>
      <Slide n={5} kicker="Modelo de negocio" title="El comprador paga por resultados, no por “IA”.">
        {bullets(["Suscripción SaaS por empresa (MRR).", "Take rate sobre volumen procesado vía proveedor habilitado (GMV ≠ ingresos).", "Licencias de modelos matemáticos validados (actuaría, riesgo, industria).", "Métricas reales: pendientes de medición."])}
      </Slide>
      <Slide n={6} kicker="Estado" title="Qué existe hoy." dark>
        {bullets(["Construido: sitio, simulador, catálogo de 33 unidades, componentes de demostración.", "Prototipos técnicos del fundador: benchmarks internos pendientes de auditoría.", "Clientes pagadores: 0. Pilotos: 0. Alianzas firmadas: 0.", "ICMAM: colaboración potencial, sin acuerdo."])}
      </Slide>
      <Slide n={7} kicker="Plan" title="30 / 60 / 90 días">
        <div className="grid gap-4 sm:grid-cols-3">
          {ROADMAP.map((p) => <div key={p.days} className="rounded-2xl border border-slate-200 p-4"><p className="text-sm font-semibold text-sky-600">{p.days}</p><p className="font-bold text-navy-900">{p.title}</p><p className="mt-2 text-sm text-slate-600">{p.exit}</p></div>)}
        </div>
      </Slide>
      <Slide n={8} kicker="Capital" title="Capital ligado a hitos, no a promesas.">
        {bullets(["Uso de fondos: producto 40 %, validación comercial 25 %, legal y cumplimiento 20 %, operación y reserva 15 % (ilustrativo).", "Monto a definir tras la validación de 30 días.", "Sin MOIC, alfa ni rendimientos prometidos. El capital de venture capital puede perderse."])}
      </Slide>
      <Slide n={9} kicker="Cierre" title={COPY.validateFirst} dark>
        <p className="max-w-3xl">La ambición es construir una compañía regional de infraestructura financiera, comercial y matemática. La disciplina consiste en probar cada afirmación, medir cada resultado y escalar únicamente lo que funciona.</p>
        <p className="mt-8 text-xs text-sky-300">{LEGAL_NOTICE}</p>
      </Slide>
    </div>
  );
}
