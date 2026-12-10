-- The Cosmic Jigsaw: accounts, saved progress and suggestions.
-- Run this once in Supabase: SQL Editor, New query, paste, Run.

-- One row per user holding their progress (read cases, bookmarks, badges, quiz best, streak).
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
create policy "read own progress"   on public.progress for select using (auth.uid() = user_id);
create policy "insert own progress" on public.progress for insert with check (auth.uid() = user_id);
create policy "delete own progress" on public.progress for delete using (auth.uid() = user_id);
create policy "update own progress" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Suggestions sent from the site. Users can add their own and see their own; only you (in the dashboard) see all of them.
create table if not exists public.suggestions (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  display_name text,
  kind text not null check (kind in ('new case','correction','feature','other')),
  title text not null check (char_length(title) between 3 and 140),
  body text not null check (char_length(body) between 10 and 4000),
  case_name text,
  status text not null default 'new' check (status in ('new','reading','planned','added','declined')),
  reply text,
  created_at timestamptz not null default now()
);
alter table public.suggestions enable row level security;
create policy "read own suggestions" on public.suggestions for select using (auth.uid() = user_id);
create policy "add own suggestions"  on public.suggestions for insert with check (auth.uid() = user_id and status = 'new' and reply is null);
create policy "delete own suggestions" on public.suggestions for delete using (auth.uid() = user_id);
-- No update policy for users: only you can change status or write a reply, from the Supabase dashboard.

-- Let signed-in users reach these tables through the site (the rules above still limit them to their own rows).
-- Needed when "Grant API access to new tables automatically" was left off when the project was created.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.progress to authenticated;
grant select, insert, delete on public.suggestions to authenticated;
