import Image from "next/image";
import Link from "next/link";
import { COPY, LEGAL_NOTICE, NAV, SECONDARY_NAV } from "@/data/site";
import { RoleSelect } from "./role-context";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-sky-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Image src="/brand/paymex-isotipo-blanco.png" alt="Isotipo Pay Mex" width={962} height={1296} className="h-12 w-auto" />
          <p className="mt-4 text-sm text-sky-200">{COPY.agents}</p>
          <RoleSelect className="mt-4 text-sky-100 [&_select]:text-slate-800" />
        </div>
        <nav aria-label="Secciones">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Secciones</p>
          <ul className="mt-3 grid grid-cols-2 gap-1 text-sm">
            {NAV.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Herramientas">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Dashboards y herramientas</p>
          <ul className="mt-3 grid gap-1 text-sm">
            {SECONDARY_NAV.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs leading-relaxed text-sky-300 sm:px-6">
          <p>{LEGAL_NOTICE}</p>
          <p className="mt-2">
            La relación con ICMAM es una colaboración potencial pendiente de acuerdo formal; no existe alianza confirmada ni uso autorizado de su marca.
            Ningún inversionista, fondo o institución ha aceptado invertir o participar. Kiilonova y Pay Mex son marcas del proyecto.
          </p>
        </div>
      </div>
    </footer>
  );
}
