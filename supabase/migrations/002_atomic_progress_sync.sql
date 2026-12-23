create or replace function public.save_user_progress(
  p_state jsonb,
  p_expected_revision bigint
)
returns table (
  state jsonb,
  revision bigint,
  updated_at timestamptz,
  conflict boolean
)
language plpgsql
security invoker
set search_path = public
as $$
declare
  current_user_id uuid := auth.uid();
  current_row public.user_progress%rowtype;
begin
  if current_user_id is null then
    raise exception 'Authentication is required';
  end if;

  select *
    into current_row
    from public.user_progress
   where user_id = current_user_id
   for update;

  if not found then
    if p_expected_revision > 0 then
      -- A row existed when the client loaded it but is no longer present.
      return query
        select
          null::jsonb,
          0::bigint,
          null::timestamptz,
          true;
      return;
    end if;

    insert into public.user_progress (user_id, state, revision)
    values (current_user_id, p_state, 1)
    returning
      user_progress.state,
      user_progress.revision,
      user_progress.updated_at
      into state, revision, updated_at;

    conflict := false;
    return next;
    return;
  end if;

  if current_row.revision <> p_expected_revision then
    state := current_row.state;
    revision := current_row.revision;
    updated_at := current_row.updated_at;
    conflict := true;
    return next;
    return;
  end if;

  update public.user_progress
     set state = p_state
   where user_id = current_user_id
  returning
    user_progress.state,
    user_progress.revision,
    user_progress.updated_at
    into state, revision, updated_at;

  conflict := false;
  return next;
end;
$$;

revoke all on function public.save_user_progress(jsonb, bigint) from public;
revoke all on function public.save_user_progress(jsonb, bigint) from anon;
grant execute on function public.save_user_progress(jsonb, bigint) to authenticated;

do $$
begin
  if exists (
    select 1
      from pg_publication_tables
     where pubname = 'supabase_realtime'
       and schemaname = 'public'
       and tablename = 'user_progress'
  ) then
    return;
  end if;

  alter publication supabase_realtime add table public.user_progress;
exception
  when duplicate_object then
    null;
end;
$$;
