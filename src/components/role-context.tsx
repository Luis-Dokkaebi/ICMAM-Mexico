"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ROLES, type Role } from "@/lib/types";

/**
 * Selector de rol DEMO (sin autenticación real). En producción el rol vendría de Supabase Auth + RLS.
 */
interface RoleState { readonly role: Role; readonly setRole: (role: Role) => void }
const RoleContext = createContext<RoleState | null>(null);
const STORAGE_KEY = "paymex-demo-role";

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("Visitante");
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && (ROLES as readonly string[]).includes(saved)) setRoleState(saved as Role);
  }, []);
  const setRole = useCallback((next: Role) => {
    setRoleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);
  const value = useMemo(() => ({ role, setRole }), [role, setRole]);
  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole(): RoleState {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole debe usarse dentro de RoleProvider");
  return ctx;
}

export function RoleSelect({ className = "" }: { className?: string }) {
  const { role, setRole } = useRole();
  return (
    <label className={`flex items-center gap-2 text-xs ${className}`}>
      <span className="font-semibold">Rol (DEMO):</span>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as Role)}
        className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800"
      >
        {ROLES.map((r) => <option key={r}>{r}</option>)}
      </select>
    </label>
  );
}
