import type { Metadata, Viewport } from "next";
import "./globals.css";
import { RoleProvider } from "@/components/role-context";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s · ${SITE.shortName}` },
  description: "Capital, comercio e inteligencia matemática para conectar mercados entre Colombia, México y Asia. Venture building, Kiilonova y matemáticas aplicadas. Datos DEMO.",
  openGraph: {
    title: SITE.name,
    description: "Infraestructura tecnológica para convertir problemas complejos en operaciones medibles.",
    images: ["/brand/paymex-logotipo-negro.png"],
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#050f24", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-gold focus:px-3 focus:py-2 focus:text-navy-950">
          Saltar al contenido
        </a>
        <RoleProvider>
          <SiteHeader />
          <main id="contenido">{children}</main>
          <SiteFooter />
        </RoleProvider>
      </body>
    </html>
  );
}
