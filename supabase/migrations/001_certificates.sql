-- =====================================================================
-- Migration 001: Certificates (admin-managed, shown on /certifications)
-- Run once in Supabase -> SQL Editor -> New query, AFTER schema.sql.
-- Safe to re-run.
-- =====================================================================

create table if not exists public.certificates (
  id             uuid primary key default gen_random_uuid(),
  title          text not null,
  issuer         text,           -- issuing body, e.g. "Bureau of Indian Standards"
  certificate_no text,
  issued_on      date,
  valid_until    date,           -- null = no expiry
  description    text,
  image_url      text not null,  -- scan / photo of the certificate
  file_url       text,           -- optional PDF copy
  sort_order     int not null default 0,
  is_active      boolean not null default true,
  created_at     timestamptz not null default now()
);

create index if not exists certificates_active_idx on public.certificates (is_active, sort_order);

-- Row Level Security: visitors read visible certificates, admins manage all.
alter table public.certificates enable row level security;

drop policy if exists "public read certificates" on public.certificates;
create policy "public read certificates" on public.certificates
  for select using (is_active or public.is_admin());

drop policy if exists "admins manage certificates" on public.certificates;
create policy "admins manage certificates" on public.certificates
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
