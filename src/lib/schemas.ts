import { z } from "zod";
import { STAGES } from "./types";

export const CONTACT_INTERESTS = [
  "Pay Mex Colombia (piloto empresarial)",
  "Pay Mex Venture Capital",
  "Kiilonova Intelligence",
  "Matemáticas aplicadas / investigación",
  "Data room (inversionista invitado)",
  "Otro",
] as const;

const cleanText = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `Mínimo ${min} caracteres.`)
    .max(max, `Máximo ${max} caracteres.`)
    .refine((v) => !/[<>]/.test(v), "No se permiten los caracteres < o >.");

export const contactSchema = z.object({
  name: cleanText(2, 120),
  email: z.string().trim().toLowerCase().pipe(z.email("Correo no válido.")).refine((v) => v.length <= 200, "Correo demasiado largo."),
  company: cleanText(2, 160),
  country: z.enum(["Colombia", "México", "Otro"], { error: "Selecciona un país." }),
  interest: z.enum(CONTACT_INTERESTS, { error: "Selecciona un interés." }),
  message: cleanText(20, 2000),
  consent: z.literal(true, { error: "Debes aceptar el aviso de privacidad." }),
  /** Honeypot anti-bots: debe llegar vacío. */
  website: z.string().max(0).optional().or(z.literal("")),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const dealStageUpdateSchema = z.object({
  dealId: z.string().regex(/^D-\d{3}$/),
  stage: z.enum(STAGES),
});

export type FieldErrors = Partial<Record<string, string>>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  return error.issues.reduce<FieldErrors>((acc, issue) => {
    const key = String(issue.path[0] ?? "form");
    return acc[key] ? acc : { ...acc, [key]: issue.message };
  }, {});
}
