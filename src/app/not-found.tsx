import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-sky-600">404</p>
      <h1 className="mt-2 text-3xl font-bold text-navy-900">Página no encontrada</h1>
      <p className="mt-3 text-slate-600">La ruta no existe o cambió de lugar.</p>
      <div className="mt-6"><ButtonLink href="/" variant="ghost">Volver al inicio</ButtonLink></div>
    </Container>
  );
}
