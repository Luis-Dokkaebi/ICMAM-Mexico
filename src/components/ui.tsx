import Link from "next/link";
import type { ReactNode } from "react";
import type { EvidenceStatus, Stage } from "@/lib/types";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Section({ id, title, kicker, intro, children, className = "" }: {
  id?: string; title?: string; kicker?: string; intro?: ReactNode; children: ReactNode; className?: string;
}) {
  return (
    <section id={id} className={`py-12 sm:py-16 ${className}`}>
      <Container>
        {kicker && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">{kicker}</p>}
        {title && <h2 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl">{title}</h2>}
        {intro && <div className="mt-3 max-w-3xl text-slate-600">{intro}</div>}
        <div className={title || intro ? "mt-8" : ""}>{children}</div>
      </Container>
    </section>
  );
}

export function PageHeader({ kicker, title, subtitle, children }: {
  kicker: string; title: string; subtitle?: ReactNode; children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-navy-900 text-white">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-brand/20 blur-3xl" aria-hidden />
      <Container className="relative py-12 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{kicker}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
        {subtitle && <div className="mt-4 max-w-3xl text-base text-sky-100 sm:text-lg">{subtitle}</div>}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </header>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</div>;
}

export function Badge({ children, tone = "slate" }: { children: ReactNode; tone?: "slate" | "sky" | "gold" | "navy" | "green" | "red" }) {
  const tones = {
    slate: "bg-slate-100 text-slate-700 ring-slate-200",
    sky: "bg-sky-50 text-sky-700 ring-sky-200",
    gold: "bg-yellow-50 text-yellow-800 ring-yellow-300",
    navy: "bg-navy-900 text-white ring-navy-900",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    red: "bg-rose-50 text-rose-700 ring-rose-200",
  } as const;
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${tones[tone]}`}>{children}</span>;
}

export function DemoTag({ label = "DEMO" }: { label?: string }) {
  return <Badge tone="gold">{label}</Badge>;
}

const STAGE_TONE: Record<Stage, "slate" | "sky" | "gold" | "green"> = {
  Idea: "slate", Investigación: "slate", Prototipo: "sky", Piloto: "sky", Ingresos: "green", Escalamiento: "green",
};
export function StageBadge({ stage }: { stage: Stage }) {
  return <Badge tone={STAGE_TONE[stage]}>{stage}</Badge>;
}

const EVIDENCE_TONE: Record<EvidenceStatus, "green" | "sky" | "gold" | "slate" | "red"> = {
  "Verificado con evidencia": "green",
  "Prototipo reproducible": "sky",
  "Benchmark interno pendiente de auditoría": "gold",
  "En desarrollo": "sky",
  Roadmap: "slate",
  "Hipótesis comercial": "red",
};
export function EvidenceBadge({ status }: { status: EvidenceStatus }) {
  return <Badge tone={EVIDENCE_TONE[status]}>{status}</Badge>;
}

export function Notice({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "sky" }) {
  const cls = tone === "gold" ? "border-yellow-300 bg-yellow-50 text-yellow-900" : "border-sky-200 bg-sky-50 text-sky-900";
  return <div role="note" className={`rounded-xl border px-4 py-3 text-sm ${cls}`}>{children}</div>;
}

export function ButtonLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" | "ghost" }) {
  const styles = {
    primary: "bg-gold text-navy-950 hover:bg-yellow-300",
    secondary: "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20",
    ghost: "bg-navy-900 text-white hover:bg-navy-800",
  } as const;
  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition ${styles[variant]}`}>
      {children}
    </Link>
  );
}

export function KeyValue({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm text-slate-800">{value}</dd>
    </div>
  );
}

export function StatTile({ label, value, hint, demo = false }: { label: string; value: string; hint?: string; demo?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        {demo && <DemoTag />}
      </div>
      <p className="mt-2 text-xl font-bold text-navy-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
