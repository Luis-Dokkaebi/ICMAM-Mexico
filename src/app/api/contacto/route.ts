import { NextResponse } from "next/server";
import { createRateLimiter } from "@/lib/rate-limit";
import { contactSchema, flattenErrors } from "@/lib/schemas";
import { insertContactRequest, isSupabaseConfigured } from "@/lib/supabase-server";

const MAX_BODY_BYTES = 10_000;
const allow = createRateLimiter(5, 10 * 60 * 1000);

type ApiResponse = { success: boolean; data: { mode: "demo" | "stored" } | null; error: string | null; fieldErrors?: Record<string, string | undefined> };

function json(body: ApiResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allow(ip)) return json({ success: false, data: null, error: "Demasiadas solicitudes. Intenta más tarde." }, 429);

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return json({ success: false, data: null, error: "Formato no admitido." }, 415);

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ success: false, data: null, error: "Solicitud demasiado grande." }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ success: false, data: null, error: "JSON no válido." }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json({ success: false, data: null, error: "Revisa los campos marcados.", fieldErrors: flattenErrors(parsed.error) }, 422);
  }

  if (!isSupabaseConfigured()) {
    return json({ success: true, data: { mode: "demo" }, error: null }, 200);
  }

  const result = await insertContactRequest(parsed.data);
  if (!result.ok) return json({ success: false, data: null, error: "No pudimos guardar tu solicitud. Intenta más tarde." }, 502);
  return json({ success: true, data: { mode: "stored" }, error: null }, 201);
}
