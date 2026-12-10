-- Adds the read / unread marker used by the suggestions inbox. Run once in the SQL Editor.
alter table public.suggestions add column if not exists is_read boolean not null default false;
