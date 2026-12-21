import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Card, Container, Notice, Section } from "@/components/ui";
import { VentureN4 } from "@/components/venture-n4";
import { COPY, SITE } from "@/data/site";

const PILLARS = [
  { letter: "A", title: "Comercio", body: "Pagos, abastecimiento, importación, logística y distribución.", href: "/comercio-pagos" },
  { letter: "B", title: "Inteligencia", body: "Agentes semánticos, automatización y gobernanza de datos.", href: "/kiilonova" },
  { letter: "C", title: "Capital", body: "Riesgo, venture building y oportunidades de inversión.", href: "/venture-capital" },
] as const;

const FIVE_MINUTES = [
  { q: "Qué problema resuelve Pay Mex", a: "La fricción de coordinar pagos, proveedores, documentos, logística, riesgo y capital en sistemas fragmentados.", href: "/colombia" },
  { q: "Por qué Colombia, México y Asia", a: "Corredores de importación con costos poco visibles. Es una hipótesis a validar con un segmento y una ruta.", href: "/colombia#problemas" },
  { q: "Cómo se conectan pagos, comercio y riesgo", a: "Cuatro flujos: abastecimiento, pago empresarial, importación y tendencias.", href: "/comercio-pagos" },
  { q: "Qué hace Kiilonova", a: "Organiza contexto, coordina agentes y deja evidencia; las personas aprueban lo crítico.", href: "/kiilonova" },
  { q: "Matemáticas que se vuelven producto", a: "Actuaría, riesgo cuantitativo, activos digitales e industria, con comprador identificado.", href: "/matematicas" },
  { q: "Qué está construido y qué es hipótesis", a: "Matriz de evidencia con estado por afirmación. Hoy: prototipos y roadmap, sin clientes pagadores.", href: "/evidencia" },
  { q: "Cómo se monetiza y qué métricas faltan", a: "SaaS + take rate. MRR, CAC, LTV y churn: pendientes de medición.", href: "/metricas" },
  { q: "Qué capital se necesita y para qué", a: "Uso de fondos ligado a hitos 30/60/90; escenarios como SIMULACIÓN.", href: "/data-room" },
] as const;

const STATUS_LEGEND = [
  { label: "Construido", body: "Sitio, simulador, catálogo y componentes DEMO. Prototipos técnicos del fundador pendientes de auditoría.", tone: "bg-sky-brand" },
  { label: "En piloto", body: "Ninguno todavía. Meta: un piloto en días 31–60.", tone: "bg-gold" },
  { label: "Roadmap", body: "Kernel bypass, SIMD, WASM, verificación formal y 31 de las 33 unidades.", tone: "bg-slate-400" },
  { label: "Hipótesis", body: "Demanda en Colombia, disposición de pago, spreads y ahorros.", tone: "bg-rose-400" },
] as const;

export default function HomePage() {
  return (
    <>
      <VentureN4 venture="15" />

      <header className="relative overflow-hidden bg-navy-900 text-white">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-sky-brand/25 blur-3xl" aria-hidden />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-gold/15 blur-3xl" aria-hidden />
        <Container className="relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div className="animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Pay Mex Colombia · Pay Mex Venture Capital</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Capital, comercio e inteligencia matemática para conectar mercados.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-sky-100">
              Infraestructura tecnológica para convertir problemas complejos en operaciones medibles.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/colombia">Explorar Pay Mex Colombia</ButtonLink>
              <ButtonLink href="/venture-capital" variant="secondary">Explorar Venture Capital</ButtonLink>
              <ButtonLink href="/kiilonova" variant="secondary">Ver Kiilonova</ButtonLink>
              <ButtonLink href="/contacto" variant="secondary">Solicitar reunión</ButtonLink>
            </div>
          </div>
          <div className="mx-auto hidden w-full max-w-xs lg:block" aria-hidden>
            <div className="rounded-3xl bg-white/5 p-10 ring-1 ring-white/10">
              <Image src="/brand/paymex-isotipo-blanco.png" alt="" width={962} height={1296} className="mx-auto h-56 w-auto" priority />
            </div>
          </div>
        </Container>
      </header>

      <Section kicker="Tres pilares" title={COPY.connect} intro={SITE.thesis}>
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map((p) => (
            <Link key={p.letter} href={p.href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-lg font-bold text-gold">{p.letter}</span>
              <h3 className="mt-4 text-xl font-bold text-navy-900">{p.title}</h3>
              <p className="mt-2 text-slate-600">{p.body}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-sky-700 group-hover:underline">Ver más</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50" kicker="Cinco minutos" title="Lo que un visitante debe entender" intro="Explicar mucho con poco. La complejidad técnica está disponible bajo demanda en cada sección.">
        <ol className="grid gap-3 sm:grid-cols-2">
          {FIVE_MINUTES.map((item, idx) => (
            <li key={item.q}>
              <Link href={item.href} className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-4 hover:border-sky-300">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy-950">{idx + 1}</span>
                <span>
                  <span className="block font-semibold text-navy-900">{item.q}</span>
                  <span className="mt-1 block text-sm text-slate-600">{item.a}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section kicker="Estado real" title="Qué está construido, qué es roadmap y qué es hipótesis">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATUS_LEGEND.map((s) => (
            <Card key={s.label}>
              <div className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${s.tone}`} aria-hidden />
                <h3 className="font-bold text-navy-900">{s.label}</h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">{s.body}</p>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Notice>
            {COPY.noPromise} Las cifras marcadas DEMO o SIMULACIÓN son sintéticas. Ninguna institución, fondo o inversionista ha aceptado participar.
          </Notice>
        </div>
      </Section>

      <section className="bg-navy-950 py-14 text-white">
        <Container className="grid gap-8 md:grid-cols-2">
          <blockquote className="text-2xl font-bold leading-snug sm:text-3xl">
            “{COPY.validateFirst}”
          </blockquote>
          <div className="space-y-3 text-sky-100">
            <p>No lanzamos las 33 unidades a la vez. Elegimos un problema inicial, identificamos al comprador, ejecutamos un piloto, demostramos que paga y reutilizamos la infraestructura para expandirnos.</p>
            <p className="text-sm text-sky-300">{COPY.math}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="/roadmap">Ver plan 30/60/90</ButtonLink>
              <ButtonLink href="/presentacion" variant="secondary">Presentación ejecutiva</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
