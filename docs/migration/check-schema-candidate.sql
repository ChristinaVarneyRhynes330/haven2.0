-- Read-only catalog assertions for an isolated Supabase test database.
-- Run after installing schema-candidate.sql; does not create or delete user data.
do $$
declare
  t text;
  c text;
  p integer;
  names text[] := array['affirmations','ai_memories','brain_dumps','checkins','conversations','events','lesson_progress','life_areas','notes','notifications','profiles','program_days','proposals','reminders','tasks'];
begin
  foreach t in array names loop
    if not exists (select 1 from pg_class k join pg_namespace n on n.oid=k.relnamespace
                   where n.nspname='public' and k.relname=t and k.relrowsecurity) then
      raise exception 'RLS missing on %', t;
    end if;
    select count(*) into p from pg_policies where schemaname='public' and tablename=t
      and policyname in ('owner_select','owner_insert','owner_update','owner_delete');
    if p <> 4 then raise exception 'Owner policies missing on %', t; end if;
    if has_table_privilege('anon', format('public.%I',t), 'SELECT')
       or has_any_column_privilege('anon', format('public.%I',t), 'INSERT, UPDATE')
       or has_table_privilege('anon', format('public.%I',t), 'DELETE') then
      raise exception 'Unexpected anonymous access on %', t;
    end if;
    if not has_table_privilege('authenticated', format('public.%I',t), 'SELECT')
       or not has_table_privilege('authenticated', format('public.%I',t), 'DELETE') then
      raise exception 'Missing authenticated access on %', t;
    end if;
    foreach c in array array['id','created_by_id','created_date','updated_date'] loop
      if has_column_privilege('authenticated', format('public.%I',t), c, 'INSERT')
         or has_column_privilege('authenticated', format('public.%I',t), c, 'UPDATE') then
        raise exception 'Protected metadata writable: %.%', t,c;
      end if;
    end loop;
  end loop;
  raise notice '15 candidate tables: structural privilege checks passed; JWT tests still required';
end $$;
