/**
 * Limitador simple en memoria por instancia (suficiente para DEMO).
 * En producción usar un almacén compartido (p. ej. Upstash Redis o una tabla en Supabase).
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, readonly number[]>();
  return function allow(key: string, now: number = Date.now()): boolean {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    hits.set(key, [...recent, now]);
    return true;
  };
}
