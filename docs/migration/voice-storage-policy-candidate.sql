-- Unapplied candidate for a dedicated development project only.
-- Create a PRIVATE bucket named haven-voice via the supported Storage API or dashboard.
-- Configure max size 5242880, allowed MIME audio/webm, no object versioning.
-- Review existing storage policies first. Restrictive guards are scoped to this bucket.
begin;
create policy haven_voice_guard on storage.objects as restrictive for all to authenticated
using (
  bucket_id <> 'haven-voice' or (
    owner_id = (select auth.uid()::text)
    and name ~ ('^' || (select auth.uid()::text) || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webm$')
    and (select auth.jwt()->>'is_anonymous') = 'false'
    and ((select auth.jwt()->>'aal') = 'aal2'
      or not exists (select 1 from auth.mfa_factors where user_id = (select auth.uid()) and status = 'verified'))
  )
)
with check (
  bucket_id <> 'haven-voice' or (
    owner_id = (select auth.uid()::text)
    and name ~ ('^' || (select auth.uid()::text) || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webm$')
    and (select auth.jwt()->>'is_anonymous') = 'false'
    and ((select auth.jwt()->>'aal') = 'aal2'
      or not exists (select 1 from auth.mfa_factors where user_id = (select auth.uid()) and status = 'verified'))
  )
);
create policy haven_voice_no_anon on storage.objects as restrictive for all to anon
using (bucket_id <> 'haven-voice') with check (bucket_id <> 'haven-voice');
create policy haven_voice_no_update on storage.objects as restrictive for update to authenticated
using (bucket_id <> 'haven-voice') with check (bucket_id <> 'haven-voice');
create policy haven_voice_select on storage.objects for select to authenticated using (bucket_id = 'haven-voice');
create policy haven_voice_insert on storage.objects for insert to authenticated with check (bucket_id = 'haven-voice');
create policy haven_voice_delete on storage.objects for delete to authenticated using (bucket_id = 'haven-voice');
commit;
-- Test owner_id availability during insert and auth.mfa_factors visibility under
-- the Storage API. Do not broaden auth-schema grants to resolve a failed test.
-- Validate direct REST access, AAL1/AAL2, cross-owner, upload size, no public URL,
-- no update/upsert, deletion and unrelated bucket isolation before enabling.
