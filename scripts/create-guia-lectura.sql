-- Guías: el progreso de lectura de cada alumno (30-11-2026).
-- Ejecutar entero en el SQL Editor de Supabase. Se puede lanzar más de una vez.
--
-- Una fila por usuario y guía: la lista de apartados (los id de SECCIONES)
-- que el alumno ha confirmado con «Lo he leído». Sin cuenta, el progreso vive
-- solo en su navegador; con cuenta, además aquí, y así le sigue de un
-- dispositivo a otro. Escribe la API (/api/guia-lectura) con la sesión del
-- usuario: RLS le deja solo lo suyo.

create table if not exists public.guia_lectura (
  user_id uuid not null references auth.users(id) on delete cascade,
  guide_slug text not null check (guide_slug ~ '^[a-z0-9-]{1,80}$'),
  secciones text[] not null default '{}' check (cardinality(secciones) <= 40),
  updated_at timestamptz not null default now(),
  primary key (user_id, guide_slug)
);

alter table public.guia_lectura enable row level security;

drop policy if exists "guia_lectura: leer lo propio" on public.guia_lectura;
create policy "guia_lectura: leer lo propio"
  on public.guia_lectura for select
  using (auth.uid() = user_id);

drop policy if exists "guia_lectura: crear lo propio" on public.guia_lectura;
create policy "guia_lectura: crear lo propio"
  on public.guia_lectura for insert
  with check (auth.uid() = user_id);

drop policy if exists "guia_lectura: editar lo propio" on public.guia_lectura;
create policy "guia_lectura: editar lo propio"
  on public.guia_lectura for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "guia_lectura: borrar lo propio" on public.guia_lectura;
create policy "guia_lectura: borrar lo propio"
  on public.guia_lectura for delete
  using (auth.uid() = user_id);

grant select, insert, update, delete on public.guia_lectura to authenticated;
