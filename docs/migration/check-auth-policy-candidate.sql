-- Catalog check only, after both schema candidates have been installed locally.
do $$
declare t text;
begin
  foreach t in array array['affirmations','ai_memories','brain_dumps','checkins','conversations','events','lesson_progress','life_areas','notes','notifications','profiles','program_days','proposals','reminders','tasks'] loop
    if not exists (
      select 1 from pg_policies
      where schemaname='public' and tablename=t
        and policyname='permanent_user_and_mfa' and permissive='RESTRICTIVE'
        and cmd='ALL' and roles=array['authenticated']::name[]
        and qual is not null and with_check is not null
    ) then
      raise exception 'Missing restrictive auth policy: %', t;
    end if;
  end loop;
  raise notice 'Restrictive policy definitions present on all 15 tables. Live AAL tests still required.';
end $$;
