-- ============================================================================
-- INET Digital · Esquema de Base de Datos en PostgreSQL (Supabase)
-- Instituto Nacional de Estudios Técnicos (INET - Santa Marta)
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Tabla de Programas Académicos
create table if not exists public.programas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  slug text not null unique,
  categoria text not null,
  duracion text not null default 'Por definir',
  modalidad text not null default '',
  descripcion text not null default '',
  materias jsonb not null default '[]'::jsonb,
  inversion jsonb not null default '{}'::jsonb,
  requisitos jsonb not null default '[]'::jsonb,
  pensum_url text,
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_programas_categoria on public.programas (categoria);
create index if not exists idx_programas_activo on public.programas (activo);

-- 2. Tabla de Aspirantes / Leads
create table if not exists public.leads_aspirantes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  telefono text not null,
  correo text not null,
  programa_interes text not null,
  mensaje text default '',
  acepta_datos boolean not null default false,
  estado text not null default 'nuevo',
  created_at timestamptz not null default now()
);

create index if not exists idx_leads_estado on public.leads_aspirantes (estado);
create index if not exists idx_leads_created_at on public.leads_aspirantes (created_at desc);

-- 3. Tabla de Noticias y Convocatorias
create table if not exists public.noticias (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  categoria text not null,
  resumen text not null,
  contenido text not null,
  imagen_url text,
  fecha_publicacion date not null default current_date,
  activa boolean not null default true
);

create index if not exists idx_noticias_activa_fecha on public.noticias (activa, fecha_publicacion desc);

-- 4. Tabla de Galería Multimedia
create table if not exists public.galeria (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  categoria text not null,
  imagen_url text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_galeria_categoria on public.galeria (categoria);

-- ============================================================================
-- Políticas de Seguridad (Row Level Security - RLS)
-- ============================================================================

alter table public.programas enable row level security;
alter table public.leads_aspirantes enable row level security;
alter table public.noticias enable row level security;
alter table public.galeria enable row level security;

-- Políticas para PROGRAMAS
create policy "Publico lee programas activos"
  on public.programas
  for select
  to anon, authenticated
  using (activo = true);

create policy "Admin lee todos los programas"
  on public.programas
  for select
  to authenticated
  using (true);

create policy "Admin crea programas"
  on public.programas
  for insert
  to authenticated
  with check (true);

create policy "Admin edita programas"
  on public.programas
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin elimina programas"
  on public.programas
  for delete
  to authenticated
  using (true);

-- Políticas para LEADS_ASPIRANTES
create policy "Publico inserta leads con autorizacion Ley 1581"
  on public.leads_aspirantes
  for insert
  to anon, authenticated
  with check (acepta_datos = true);

create policy "Admin consulta leads"
  on public.leads_aspirantes
  for select
  to authenticated
  using (true);

create policy "Admin actualiza leads"
  on public.leads_aspirantes
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin elimina leads"
  on public.leads_aspirantes
  for delete
  to authenticated
  using (true);

-- Políticas para NOTICIAS
create policy "Publico lee noticias activas"
  on public.noticias
  for select
  to anon, authenticated
  using (activa = true);

create policy "Admin lee todas las noticias"
  on public.noticias
  for select
  to authenticated
  using (true);

create policy "Admin crea noticias"
  on public.noticias
  for insert
  to authenticated
  with check (true);

create policy "Admin edita noticias"
  on public.noticias
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin elimina noticias"
  on public.noticias
  for delete
  to authenticated
  using (true);

-- Políticas para GALERIA
create policy "Publico lee galeria"
  on public.galeria
  for select
  to anon, authenticated
  using (true);

create policy "Admin agrega elementos a galeria"
  on public.galeria
  for insert
  to authenticated
  with check (true);

create policy "Admin edita galeria"
  on public.galeria
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin elimina elementos de galeria"
  on public.galeria
  for delete
  to authenticated
  using (true);
