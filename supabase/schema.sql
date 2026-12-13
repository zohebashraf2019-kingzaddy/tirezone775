-- Tire Zone 775 · Supabase schema
-- Run once in Supabase → SQL Editor. Then add your staff login (see bottom of file).

create extension if not exists "pgcrypto";

-- Staff allowed into /admin -------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

drop policy if exists "admins read admin_users" on public.admin_users;
create policy "admins read admin_users" on public.admin_users for select using (public.is_admin());

-- Customer inquiries (tire finder, estimates, contact) ------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  kind text not null check (kind in ('tire','estimate','contact')),
  lang text not null default 'en',
  name text not null,
  phone text not null,
  email text not null,
  payload jsonb not null default '{}'::jsonb,
  photo_path text,
  status text not null default 'new' check (status in ('new','contacted','quoted','scheduled','closed')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists inquiries_created_idx on public.inquiries (created_at desc);
alter table public.inquiries enable row level security;
-- Inserts come only from the server (service role bypasses RLS). Staff can read/update/delete.
drop policy if exists "admins manage inquiries" on public.inquiries;
create policy "admins manage inquiries" on public.inquiries for all using (public.is_admin()) with check (public.is_admin());

-- Tire & wheel inventory ------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('passenger','suv','truck','allseason','winter','performance','wheels','accessories')),
  title_en text not null,
  title_es text,
  brand text,
  size text,
  condition text check (condition in ('new','used')),
  price numeric(10,2),
  image_url text,
  active boolean not null default true,
  sort int default 0,
  created_at timestamptz not null default now()
);
alter table public.products enable row level security;
drop policy if exists "public reads active products" on public.products;
create policy "public reads active products" on public.products for select using (active or public.is_admin());
drop policy if exists "admins manage products" on public.products;
create policy "admins manage products" on public.products for all using (public.is_admin()) with check (public.is_admin());

-- Editable site content (hours, announcement, promotion, service text) --------
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
drop policy if exists "public reads settings" on public.site_settings;
create policy "public reads settings" on public.site_settings for select using (true);
drop policy if exists "admins manage settings" on public.site_settings;
create policy "admins manage settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

-- Storage ---------------------------------------------------------------------
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('inquiry-photos', 'inquiry-photos', false) on conflict (id) do nothing;

drop policy if exists "public reads product images" on storage.objects;
create policy "public reads product images" on storage.objects for select using (bucket_id = 'product-images');
drop policy if exists "admins write product images" on storage.objects;
create policy "admins write product images" on storage.objects for insert with check (bucket_id = 'product-images' and public.is_admin());
drop policy if exists "admins delete product images" on storage.objects;
create policy "admins delete product images" on storage.objects for delete using (bucket_id = 'product-images' and public.is_admin());
drop policy if exists "admins read inquiry photos" on storage.objects;
create policy "admins read inquiry photos" on storage.objects for select using (bucket_id = 'inquiry-photos' and public.is_admin());

-- Add a staff login -----------------------------------------------------------
-- 1) Supabase → Authentication → Users → "Add user" (email + password, auto-confirm).
-- 2) Run (with that email):
--    insert into public.admin_users (user_id) select id from auth.users where email = 'tirezone775@gmail.com';
