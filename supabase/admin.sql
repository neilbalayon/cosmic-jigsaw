-- The Cosmic Jigsaw: suggestions inbox for the site owner.
-- Run this once in Supabase (SQL Editor, New query, paste, Run), AFTER setup.sql,
-- and AFTER you have signed in to the site at least once with your own account.

-- 1. Who is an admin
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;
drop policy if exists "see own admin row" on public.admins;
create policy "see own admin row" on public.admins for select using (auth.uid() = user_id);
grant select on public.admins to authenticated;

-- Make yourself the admin (change the email if you sign in with a different one)
insert into public.admins (user_id)
select id from auth.users where email = 'ncbalayon@gmail.com'
on conflict do nothing;

-- 2. Keep the sender's email with each new suggestion, so you can reply by email if needed
alter table public.suggestions add column if not exists email text default (auth.jwt() ->> 'email');
alter table public.suggestions add column if not exists updated_at timestamptz;

-- 3. Admins can read, answer and delete every suggestion
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "admins read all suggestions" on public.suggestions;
drop policy if exists "admins update suggestions" on public.suggestions;
drop policy if exists "admins delete suggestions" on public.suggestions;
create policy "admins read all suggestions" on public.suggestions for select using (public.is_admin());
create policy "admins update suggestions" on public.suggestions for update using (public.is_admin()) with check (public.is_admin());
create policy "admins delete suggestions" on public.suggestions for delete using (public.is_admin());
grant update on public.suggestions to authenticated;

-- Check: this should list your account
select u.email from public.admins a join auth.users u on u.id = a.user_id;

-- 4. Read / unread marker for the inbox (safe to run again)
alter table public.suggestions add column if not exists is_read boolean not null default false;
