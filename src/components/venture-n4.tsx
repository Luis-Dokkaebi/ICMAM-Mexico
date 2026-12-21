"use client";

import Script from "next/script";

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "venture-n4": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { venture?: string };
    }
  }
}

/**
 * Componente compartido PAY MEX × KIILONOVA (web component sin dependencias).
 * Fuente canónica: Luis-Dokkaebi/Pay-Mex-deep-supplier · n4/venture-n4.js (copia byte a byte en public/n4/).
 * Venture 15 = "Pay Mex VC · Sourcing & Deal Intelligence". Todo su contenido es DEMO / SIMULACIÓN.
 */
export function VentureN4({ venture = "15" }: { venture?: string }) {
  return (
    <section aria-label="Venture N4 · demo de agentes PAY MEX × KIILONOVA" className="bg-[#0c0b12]">
      <Script src="/n4/venture-n4.js" strategy="afterInteractive" />
      <venture-n4 venture={venture} />
    </section>
  );
}
