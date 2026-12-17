-- ===== Khata Buddy – Supabase database setup =====
-- Supabase dashboard -> SQL Editor -> New query -> ye poora paste karo -> Run.
-- Dobara run karna bhi safe hai.

create table if not exists public.shops (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,   -- dukaan ka poora khata (items, bills, udhar, settings)
  updated_at timestamptz not null default now()
);

-- Row Level Security: har owner sirf apni row dekh/badal sakta hai.
alter table public.shops enable row level security;

drop policy if exists "shops_select_own" on public.shops;
drop policy if exists "shops_insert_own" on public.shops;
drop policy if exists "shops_update_own" on public.shops;
drop policy if exists "shops_delete_own" on public.shops;

create policy "shops_select_own" on public.shops
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "shops_insert_own" on public.shops
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "shops_update_own" on public.shops
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "shops_delete_own" on public.shops
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- updated_at server par apne aap badle (multi-device sync isi se pata chalta hai).
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists shops_touch on public.shops;
create trigger shops_touch
  before update on public.shops
  for each row execute function public.touch_updated_at();
