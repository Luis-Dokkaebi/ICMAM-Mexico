"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_INTERESTS, contactSchema, flattenErrors, type FieldErrors } from "@/lib/schemas";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok"; mode: string } | { kind: "error"; message: string };

const input = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 aria-[invalid=true]:border-rose-400";

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""), email: String(fd.get("email") ?? ""), company: String(fd.get("company") ?? ""),
      country: String(fd.get("country") ?? ""), interest: String(fd.get("interest") ?? ""), message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on", website: String(fd.get("website") ?? ""),
    };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) { setErrors(flattenErrors(parsed.error)); setStatus({ kind: "idle" }); return; }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const json = (await res.json()) as { success: boolean; data: { mode: string } | null; error: string | null; fieldErrors?: FieldErrors };
      if (!res.ok || !json.success) {
        setErrors(json.fieldErrors ?? {});
        setStatus({ kind: "error", message: json.error ?? "Error inesperado." });
        return;
      }
      form.reset();
      setStatus({ kind: "ok", mode: json.data?.mode ?? "demo" });
    } catch {
      setStatus({ kind: "error", message: "Sin conexión. Intenta de nuevo." });
    }
  }

  const err = (k: string) => errors[k] ? <p id={`${k}-error`} className="mt-1 text-xs text-rose-600">{errors[k]}</p> : null;
  const aria = (k: string) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${k}-error` : undefined });

  if (status.kind === "ok") {
    return (
      <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <h2 className="text-lg font-bold text-emerald-900">Solicitud recibida</h2>
        <p className="mt-2 text-sm text-emerald-800">
          {status.mode === "stored" ? "Guardamos tu solicitud y te contactaremos." : "Modo DEMO: la solicitud se validó correctamente pero no se almacenó (Supabase no está configurado)."}
        </p>
        <button className="mt-4 text-sm font-semibold text-emerald-900 underline" onClick={() => setStatus({ kind: "idle" })}>Enviar otra</button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
      <label className="text-sm font-semibold text-slate-700">Nombre<input name="name" autoComplete="name" maxLength={120} className={`mt-1 ${input}`} {...aria("name")} />{err("name")}</label>
      <label className="text-sm font-semibold text-slate-700">Correo<input name="email" type="email" autoComplete="email" maxLength={200} className={`mt-1 ${input}`} {...aria("email")} />{err("email")}</label>
      <label className="text-sm font-semibold text-slate-700">Empresa o institución<input name="company" autoComplete="organization" maxLength={160} className={`mt-1 ${input}`} {...aria("company")} />{err("company")}</label>
      <label className="text-sm font-semibold text-slate-700">País
        <select name="country" defaultValue="" className={`mt-1 ${input}`} {...aria("country")}>
          <option value="" disabled>Selecciona</option><option>Colombia</option><option>México</option><option>Otro</option>
        </select>{err("country")}
      </label>
      <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Interés
        <select name="interest" defaultValue="" className={`mt-1 ${input}`} {...aria("interest")}>
          <option value="" disabled>Selecciona</option>{CONTACT_INTERESTS.map((i) => <option key={i}>{i}</option>)}
        </select>{err("interest")}
      </label>
      <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Mensaje
        <textarea name="message" rows={5} maxLength={2000} placeholder="Describe el problema, el flujo o la reunión que buscas (mínimo 20 caracteres)." className={`mt-1 ${input}`} {...aria("message")} />{err("message")}
      </label>
      <div className="hidden" aria-hidden><label>No llenar<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex gap-2 text-xs text-slate-600 sm:col-span-2">
        <input type="checkbox" name="consent" className="mt-0.5" {...aria("consent")} />
        <span>Acepto que Pay Mex use estos datos solo para responder esta solicitud. No se comparten con terceros ni se usan para otros fines. Puedo pedir su supresión en cualquier momento.</span>
      </label>
      {err("consent")}
      {status.kind === "error" && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 sm:col-span-2">{status.message}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status.kind === "sending"} className="rounded-xl bg-gold px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-yellow-300 disabled:opacity-50">
          {status.kind === "sending" ? "Enviando…" : "Solicitar reunión"}
        </button>
      </div>
    </form>
  );
}
