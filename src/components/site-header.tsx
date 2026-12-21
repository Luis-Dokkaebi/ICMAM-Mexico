"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SECONDARY_NAV } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Pay Mex — inicio">
          <Image src="/brand/paymex-logotipo-blanco.png" alt="PAYMEX BTC" width={1763} height={249} priority className="h-5 w-auto sm:h-6" />
          <span className="hidden border-l border-white/20 pl-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold sm:inline">
            Colombia · Venture Capital
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/contacto" className="hidden rounded-lg bg-gold px-3 py-1.5 text-xs font-bold text-navy-950 hover:bg-yellow-300 md:inline-block">
            Solicitar reunión
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="main-menu"
            className="rounded-lg px-3 py-2 text-sm font-semibold ring-1 ring-white/25 hover:bg-white/10"
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>
      <nav aria-label="Principal" className="mx-auto hidden max-w-6xl px-4 pb-2 sm:px-6 lg:block">
        <ul className="flex flex-wrap gap-x-0.5 gap-y-1 whitespace-nowrap text-[13px]">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-md px-2.5 py-1.5 transition ${isActive(item.href) ? "bg-white/15 text-gold" : "text-sky-100 hover:bg-white/10"}`}
              >
                {item.short ?? item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <nav id="main-menu" aria-label="Menú completo" className="border-t border-white/10 bg-navy-950">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:grid-cols-2 sm:px-6">
            <ul className="grid gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={`block rounded-lg px-3 py-2 ${isActive(item.href) ? "bg-white/15 text-gold" : "hover:bg-white/10"}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div>
              <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">Dashboards y herramientas</p>
              <ul className="mt-2 grid gap-1">
                {SECONDARY_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={`block rounded-lg px-3 py-2 ${isActive(item.href) ? "bg-white/15 text-gold" : "hover:bg-white/10"}`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
