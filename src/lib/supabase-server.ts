import "server-only";
import type { ContactInput } from "./schemas";

/**
 * Integración opcional con Supabase vía PostgREST, solo en servidor.
 * Sin variables de entorno, el sitio opera en modo DEMO y no persiste datos.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function insertContactRequest(input: ContactInput): Promise<{ ok: true } | { ok: false; error: string }> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { ok: false, error: "not_configured" };
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/contact_requests`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: input.name,
      email: input.email,
      company: input.company,
      country: input.country,
      interest: input.interest,
      message: input.message,
      consent: input.consent,
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("[contacto] Supabase insert failed", res.status);
    return { ok: false, error: "storage_failed" };
  }
  return { ok: true };
}
