-- Pay Mex Colombia | Pay Mex Venture Capital — esquema base para Supabase (PostgreSQL).
-- Aislamiento multi-tenant: cada fila de negocio pertenece a una empresa (tenant) y RLS
-- impide que un usuario consulte datos de otra empresa.
-- Ejecutar en el SQL editor de Supabase. Revisar antes de producción.

create extension if not exists "pgcrypto";

-- Empresas / organizaciones (tenants)
create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 160),
  country text not null check (country in ('Colombia', 'México', 'Otro')),
  created_at timestamptz not null default now()
);

-- Membresías: usuario de Supabase Auth ↔ tenant ↔ rol
create table if not exists public.memberships (
  user_id uuid not null references auth.users (id) on delete cascade,
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  role text not null check (role in ('Fundador/admin', 'Analista', 'Socio institucional', 'Inversionista invitado', 'Investigador', 'Empresa cliente')),
  created_at timestamptz not null default now(),
  primary key (user_id, tenant_id)
);

-- Oportunidades (deal flow)
create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  name text not null,
  country text not null,
  sector text not null,
  stage text not null check (stage in ('Idea', 'Investigación', 'Prototipo', 'Piloto', 'Ingresos', 'Escalamiento')),
  capital_usd numeric(14, 2) check (capital_usd >= 0),
  use_of_funds text,
  customers integer check (customers >= 0),
  mrr_usd numeric(14, 2) check (mrr_usd >= 0),
  retention_pct numeric(5, 2),
  cac_usd numeric(14, 2),
  ltv_usd numeric(14, 2),
  gross_margin_pct numeric(5, 2),
  burn_usd numeric(14, 2),
  runway_months numeric(6, 1),
  pipeline text,
  risks text,
  next_milestone text,
  is_demo boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id)
);
create index if not exists deals_tenant_idx on public.deals (tenant_id);

-- Bitácora de auditoría (append-only)
create table if not exists public.audit_log (
  id bigint generated always as identity primary key,
  tenant_id uuid not null references public.tenants (id) on delete cascade,
  actor uuid references auth.users (id),
  action text not null,
  entity text not null,
  entity_id text,
  detail jsonb,
  created_at timestamptz not null default now()
);
create index if not exists audit_tenant_idx on public.audit_log (tenant_id, created_at desc);

-- Solicitudes de contacto (escritas solo por el servidor con service role)
create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 200),
  company text not null check (char_length(company) between 2 and 160),
  country text not null,
  interest text not null,
  message text not null check (char_length(message) between 20 and 2000),
  consent boolean not null check (consent),
  created_at timestamptz not null default now()
);

-- ───────────── Row Level Security ─────────────
alter table public.tenants enable row level security;
alter table public.memberships enable row level security;
alter table public.deals enable row level security;
alter table public.audit_log enable row level security;
alter table public.contact_requests enable row level security;
-- contact_requests: sin políticas => solo la service role (servidor) puede leer/escribir.

create or replace function public.is_member(t uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.memberships m where m.tenant_id = t and m.user_id = auth.uid());
$$;

create or replace function public.has_role(t uuid, roles text[]) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.memberships m where m.tenant_id = t and m.user_id = auth.uid() and m.role = any (roles));
$$;

create policy tenants_select on public.tenants for select using (public.is_member(id));
create policy memberships_select_own on public.memberships for select using (user_id = auth.uid());

create policy deals_select on public.deals for select using (public.is_member(tenant_id));
create policy deals_insert on public.deals for insert with check (public.has_role(tenant_id, array['Fundador/admin', 'Analista']));
create policy deals_update on public.deals for update
  using (public.has_role(tenant_id, array['Fundador/admin', 'Analista']))
  with check (public.has_role(tenant_id, array['Fundador/admin', 'Analista']));
create policy deals_delete on public.deals for delete using (public.has_role(tenant_id, array['Fundador/admin']));

create policy audit_select on public.audit_log for select using (public.has_role(tenant_id, array['Fundador/admin', 'Analista']));
create policy audit_insert on public.audit_log for insert with check (public.is_member(tenant_id) and actor = auth.uid());
-- Sin políticas de update/delete en audit_log: la bitácora es inmutable para usuarios.
