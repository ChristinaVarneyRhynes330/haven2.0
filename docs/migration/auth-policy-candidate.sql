-- Candidate only. Apply after schema-candidate.sql in a disposable Supabase instance.
-- No cloud project has been changed. Do not deploy until JWT and factor tests pass.
-- Preserve optional enrollment; enforce MFA for users with verified factors.
-- Reference: https://supabase.com/docs/guides/auth/auth-mfa#enforce-only-for-users-that-have-opted-in
-- Direct access to auth.mfa_factors must work under authenticated role on the target
-- Supabase version. Do not grant broad auth-schema access to fix a failure.
-- Missing is_anonymous claim fails closed; use current Supabase-issued tokens.
begin;

create policy permanent_user_and_mfa on public."affirmations"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."ai_memories"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."brain_dumps"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."checkins"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."conversations"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."events"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."lesson_progress"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."life_areas"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."notes"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."notifications"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."profiles"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."program_days"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."proposals"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."reminders"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

create policy permanent_user_and_mfa on public."tasks"
  as restrictive for all to authenticated
  using (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
)
  with check (
  (select auth.jwt()->>'is_anonymous') = 'false'
  and (
    (select auth.jwt()->>'aal') = 'aal2'
    or (
      coalesce((select auth.jwt()->>'aal'), 'aal1') = 'aal1'
      and not exists (
        select 1 from auth.mfa_factors
        where user_id = (select auth.uid()) and status = 'verified'
      )
    )
  )
);

commit;
