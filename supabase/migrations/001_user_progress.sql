create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  revision bigint not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

drop policy if exists "Users can read their own progress"
  on public.user_progress;
create policy "Users can read their own progress"
  on public.user_progress
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create their own progress"
  on public.user_progress;
create policy "Users can create their own progress"
  on public.user_progress
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own progress"
  on public.user_progress;
create policy "Users can update their own progress"
  on public.user_progress
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own progress"
  on public.user_progress;
create policy "Users can delete their own progress"
  on public.user_progress
  for delete
  to authenticated
  using (auth.uid() = user_id);

revoke all on table public.user_progress from anon;
revoke all on table public.user_progress from authenticated;
grant select, insert, update, delete on table public.user_progress to authenticated;

create or replace function public.update_progress_metadata()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  new.updated_at = now();
  if tg_op = 'UPDATE' then
    new.revision = old.revision + 1;
  end if;
  return new;
end;
$$;

drop trigger if exists update_user_progress_metadata
  on public.user_progress;
create trigger update_user_progress_metadata
before insert or update on public.user_progress
for each row execute function public.update_progress_metadata();
