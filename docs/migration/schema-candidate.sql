-- HAVEN independent database candidate. DO NOT APPLY to production.
-- Generated from the 15 personal entity schemas at f55a901f2aefebd464147cdcdec7b919db26d7c3.
-- Not a deployed or CLI-registered migration. Review with local Supabase first.
-- Text IDs preserve legacy references; auth user IDs are mapped explicitly at import.
-- Legacy string dates are retained pending date/time normalization.
begin;

create function public.haven_touch_updated_date() returns trigger
language plpgsql security invoker set search_path = ''
as $$ begin new.updated_date := pg_catalog.now(); return new; end; $$;
revoke all on function public.haven_touch_updated_date() from public, anon, authenticated;

-- Affirmation
create table public."affirmations" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "text" text not null,
  "categories" jsonb check ("categories" is null or jsonb_typeof("categories") = 'array'),
  "favorite" boolean,
  "custom" boolean,
  "active" boolean
);
alter table public."affirmations" enable row level security;
revoke all on public."affirmations" from public, anon, authenticated;
grant select, delete on public."affirmations" to authenticated;
grant insert ("text", "categories", "favorite", "custom", "active") on public."affirmations" to authenticated;
grant update ("text", "categories", "favorite", "custom", "active") on public."affirmations" to authenticated;
create index "affirmations_owner_idx" on public."affirmations" (created_by_id);
create policy owner_select on public."affirmations" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."affirmations" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."affirmations" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."affirmations" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."affirmations" for each row execute function public.haven_touch_updated_date();

-- AiMemory
create table public."ai_memories" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "content" text not null,
  "source" text check ("source" in ('assistant', 'manual', 'onboarding')),
  "active" boolean
);
alter table public."ai_memories" enable row level security;
revoke all on public."ai_memories" from public, anon, authenticated;
grant select, delete on public."ai_memories" to authenticated;
grant insert ("content", "source", "active") on public."ai_memories" to authenticated;
grant update ("content", "source", "active") on public."ai_memories" to authenticated;
create index "ai_memories_owner_idx" on public."ai_memories" (created_by_id);
create policy owner_select on public."ai_memories" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."ai_memories" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."ai_memories" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."ai_memories" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."ai_memories" for each row execute function public.haven_touch_updated_date();

-- BrainDump
create table public."brain_dumps" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "raw_text" text,
  "input_type" text check ("input_type" in ('text', 'voice')),
  "status" text check ("status" in ('new', 'reviewed')),
  "item_count" numeric,
  "reviewed_at" text
);
alter table public."brain_dumps" enable row level security;
revoke all on public."brain_dumps" from public, anon, authenticated;
grant select, delete on public."brain_dumps" to authenticated;
grant insert ("raw_text", "input_type", "status", "item_count", "reviewed_at") on public."brain_dumps" to authenticated;
grant update ("raw_text", "input_type", "status", "item_count", "reviewed_at") on public."brain_dumps" to authenticated;
create index "brain_dumps_owner_idx" on public."brain_dumps" (created_by_id);
create policy owner_select on public."brain_dumps" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."brain_dumps" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."brain_dumps" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."brain_dumps" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."brain_dumps" for each row execute function public.haven_touch_updated_date();

-- Checkin
create table public."checkins" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "kind" text check ("kind" in ('morning', 'evening', 'quick')),
  "energy" numeric,
  "mood" numeric,
  "stress" numeric,
  "focus" numeric,
  "sleep" numeric,
  "motivation" numeric,
  "overwhelm" numeric,
  "gratitude" text,
  "note" text,
  "went_well" text,
  "tomorrow_priority" text,
  "day_key" text
);
alter table public."checkins" enable row level security;
revoke all on public."checkins" from public, anon, authenticated;
grant select, delete on public."checkins" to authenticated;
grant insert ("kind", "energy", "mood", "stress", "focus", "sleep", "motivation", "overwhelm", "gratitude", "note", "went_well", "tomorrow_priority", "day_key") on public."checkins" to authenticated;
grant update ("kind", "energy", "mood", "stress", "focus", "sleep", "motivation", "overwhelm", "gratitude", "note", "went_well", "tomorrow_priority", "day_key") on public."checkins" to authenticated;
create index "checkins_owner_idx" on public."checkins" (created_by_id);
create policy owner_select on public."checkins" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."checkins" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."checkins" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."checkins" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."checkins" for each row execute function public.haven_touch_updated_date();

-- Conversation
create table public."conversations" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "title" text,
  "messages" jsonb check ("messages" is null or jsonb_typeof("messages") = 'array'),
  "last_message_at" text,
  "archived" boolean
);
alter table public."conversations" enable row level security;
revoke all on public."conversations" from public, anon, authenticated;
grant select, delete on public."conversations" to authenticated;
grant insert ("title", "messages", "last_message_at", "archived") on public."conversations" to authenticated;
grant update ("title", "messages", "last_message_at", "archived") on public."conversations" to authenticated;
create index "conversations_owner_idx" on public."conversations" (created_by_id);
create policy owner_select on public."conversations" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."conversations" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."conversations" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."conversations" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."conversations" for each row execute function public.haven_touch_updated_date();

-- Event
create table public."events" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "title" text not null,
  "description" text,
  "area_id" text,
  "start_at" text not null,
  "end_at" text,
  "all_day" boolean,
  "location" text,
  "meeting_link" text,
  "attendees" jsonb check ("attendees" is null or jsonb_typeof("attendees") = 'array'),
  "prep_min" numeric,
  "travel_min" numeric,
  "reminder_at" text,
  "recurrence" text check ("recurrence" in ('none', 'daily', 'weekly', 'monthly', 'yearly')),
  "related_task_ids" jsonb check ("related_task_ids" is null or jsonb_typeof("related_task_ids") = 'array')
);
alter table public."events" enable row level security;
revoke all on public."events" from public, anon, authenticated;
grant select, delete on public."events" to authenticated;
grant insert ("title", "description", "area_id", "start_at", "end_at", "all_day", "location", "meeting_link", "attendees", "prep_min", "travel_min", "reminder_at", "recurrence", "related_task_ids") on public."events" to authenticated;
grant update ("title", "description", "area_id", "start_at", "end_at", "all_day", "location", "meeting_link", "attendees", "prep_min", "travel_min", "reminder_at", "recurrence", "related_task_ids") on public."events" to authenticated;
create index "events_owner_idx" on public."events" (created_by_id);
create policy owner_select on public."events" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."events" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."events" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."events" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."events" for each row execute function public.haven_touch_updated_date();

-- LessonProgress
create table public."lesson_progress" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "lesson_id" text not null,
  "status" text default 'not_started' check ("status" in ('not_started', 'in_progress', 'done')),
  "step_index" numeric,
  "reflection" text,
  "completed_at" text
);
alter table public."lesson_progress" enable row level security;
revoke all on public."lesson_progress" from public, anon, authenticated;
grant select, delete on public."lesson_progress" to authenticated;
grant insert ("lesson_id", "status", "step_index", "reflection", "completed_at") on public."lesson_progress" to authenticated;
grant update ("lesson_id", "status", "step_index", "reflection", "completed_at") on public."lesson_progress" to authenticated;
create index "lesson_progress_owner_idx" on public."lesson_progress" (created_by_id);
create policy owner_select on public."lesson_progress" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."lesson_progress" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."lesson_progress" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."lesson_progress" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."lesson_progress" for each row execute function public.haven_touch_updated_date();

-- LifeArea
create table public."life_areas" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "name" text not null,
  "description" text,
  "tone" text check ("tone" in ('sage', 'clay', 'sky', 'plum', 'sand', 'slate', 'rose', 'moss', 'indigo', 'ember')),
  "icon" text,
  "order" numeric,
  "hidden" boolean,
  "archived" boolean
);
alter table public."life_areas" enable row level security;
revoke all on public."life_areas" from public, anon, authenticated;
grant select, delete on public."life_areas" to authenticated;
grant insert ("name", "description", "tone", "icon", "order", "hidden", "archived") on public."life_areas" to authenticated;
grant update ("name", "description", "tone", "icon", "order", "hidden", "archived") on public."life_areas" to authenticated;
create index "life_areas_owner_idx" on public."life_areas" (created_by_id);
create policy owner_select on public."life_areas" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."life_areas" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."life_areas" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."life_areas" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."life_areas" for each row execute function public.haven_touch_updated_date();

-- Note
create table public."notes" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "title" text not null,
  "body" text,
  "kind" text check ("kind" in ('general', 'idea', 'appointment', 'meeting', 'journal', 'research', 'checklist')),
  "area_id" text,
  "tags" jsonb check ("tags" is null or jsonb_typeof("tags") = 'array'),
  "linked_task_ids" jsonb check ("linked_task_ids" is null or jsonb_typeof("linked_task_ids") = 'array'),
  "linked_event_ids" jsonb check ("linked_event_ids" is null or jsonb_typeof("linked_event_ids") = 'array')
);
alter table public."notes" enable row level security;
revoke all on public."notes" from public, anon, authenticated;
grant select, delete on public."notes" to authenticated;
grant insert ("title", "body", "kind", "area_id", "tags", "linked_task_ids", "linked_event_ids") on public."notes" to authenticated;
grant update ("title", "body", "kind", "area_id", "tags", "linked_task_ids", "linked_event_ids") on public."notes" to authenticated;
create index "notes_owner_idx" on public."notes" (created_by_id);
create policy owner_select on public."notes" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."notes" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."notes" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."notes" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."notes" for each row execute function public.haven_touch_updated_date();

-- Notification
create table public."notifications" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "title" text not null,
  "body" text,
  "kind" text check ("kind" in ('reminder', 'briefing', 'system', 'review')),
  "route" text,
  "read" boolean
);
alter table public."notifications" enable row level security;
revoke all on public."notifications" from public, anon, authenticated;
grant select, delete on public."notifications" to authenticated;
grant insert ("title", "body", "kind", "route", "read") on public."notifications" to authenticated;
grant update ("title", "body", "kind", "route", "read") on public."notifications" to authenticated;
create index "notifications_owner_idx" on public."notifications" (created_by_id);
create policy owner_select on public."notifications" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."notifications" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."notifications" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."notifications" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."notifications" for each row execute function public.haven_touch_updated_date();

-- Profile
create table public."profiles" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "preferred_name" text,
  "timezone" text,
  "wake_time" text,
  "bed_time" text,
  "work_start" text,
  "work_end" text,
  "planning_mode" text check ("planning_mode" in ('time', 'priority', 'energy', 'category')),
  "guidance_style" text check ("guidance_style" in ('gentle', 'direct')),
  "list_tolerance" text check ("list_tolerance" in ('loves_lists', 'neutral', 'overwhelmed_by_lists')),
  "peak_focus" text check ("peak_focus" in ('early_morning', 'morning', 'afternoon', 'evening', 'night')),
  "reminder_style" text check ("reminder_style" in ('gentle', 'firm', 'minimal')),
  "morning_flow_enabled" boolean,
  "evening_reset_enabled" boolean,
  "show_affirmations" boolean,
  "affirmation_categories" jsonb check ("affirmation_categories" is null or jsonb_typeof("affirmation_categories") = 'array'),
  "notifications_in_app" boolean,
  "notifications_email" boolean,
  "reduced_motion" boolean,
  "larger_text" boolean,
  "high_contrast" boolean,
  "hardest_areas" jsonb check ("hardest_areas" is null or jsonb_typeof("hardest_areas") = 'array'),
  "goals_now" text,
  "onboarding_complete" boolean,
  "ai_personalization_paused" boolean,
  "last_weekly_reset" text
);
alter table public."profiles" enable row level security;
revoke all on public."profiles" from public, anon, authenticated;
grant select, delete on public."profiles" to authenticated;
grant insert ("preferred_name", "timezone", "wake_time", "bed_time", "work_start", "work_end", "planning_mode", "guidance_style", "list_tolerance", "peak_focus", "reminder_style", "morning_flow_enabled", "evening_reset_enabled", "show_affirmations", "affirmation_categories", "notifications_in_app", "notifications_email", "reduced_motion", "larger_text", "high_contrast", "hardest_areas", "goals_now", "onboarding_complete", "ai_personalization_paused", "last_weekly_reset") on public."profiles" to authenticated;
grant update ("preferred_name", "timezone", "wake_time", "bed_time", "work_start", "work_end", "planning_mode", "guidance_style", "list_tolerance", "peak_focus", "reminder_style", "morning_flow_enabled", "evening_reset_enabled", "show_affirmations", "affirmation_categories", "notifications_in_app", "notifications_email", "reduced_motion", "larger_text", "high_contrast", "hardest_areas", "goals_now", "onboarding_complete", "ai_personalization_paused", "last_weekly_reset") on public."profiles" to authenticated;
create index "profiles_owner_idx" on public."profiles" (created_by_id);
create policy owner_select on public."profiles" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."profiles" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."profiles" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."profiles" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."profiles" for each row execute function public.haven_touch_updated_date();

-- ProgramDay
create table public."program_days" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "program_id" text default 'starting-from-zero',
  "day_number" numeric not null,
  "status" text default 'not_started' check ("status" in ('not_started', 'in_progress', 'done')),
  "reflection" text,
  "low_energy" boolean,
  "completed_at" text
);
alter table public."program_days" enable row level security;
revoke all on public."program_days" from public, anon, authenticated;
grant select, delete on public."program_days" to authenticated;
grant insert ("program_id", "day_number", "status", "reflection", "low_energy", "completed_at") on public."program_days" to authenticated;
grant update ("program_id", "day_number", "status", "reflection", "low_energy", "completed_at") on public."program_days" to authenticated;
create index "program_days_owner_idx" on public."program_days" (created_by_id);
create policy owner_select on public."program_days" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."program_days" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."program_days" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."program_days" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."program_days" for each row execute function public.haven_touch_updated_date();

-- Proposal
create table public."proposals" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "source" text check ("source" in ('brain_dump', 'assistant')),
  "dump_id" text,
  "conversation_id" text,
  "kind" text check ("kind" in ('task', 'appointment', 'reminder', 'note', 'idea', 'goal', 'shopping', 'deadline', 'question', 'follow_up', 'decision')),
  "title" text not null,
  "detail" text,
  "reason" text,
  "area_id" text,
  "due_date" text,
  "priority" text,
  "energy" text,
  "estimate_min" numeric,
  "status" text check ("status" in ('pending', 'approved', 'ignored')),
  "created_record_type" text,
  "created_record_id" text,
  "order_index" numeric
);
alter table public."proposals" enable row level security;
revoke all on public."proposals" from public, anon, authenticated;
grant select, delete on public."proposals" to authenticated;
grant insert ("source", "dump_id", "conversation_id", "kind", "title", "detail", "reason", "area_id", "due_date", "priority", "energy", "estimate_min", "status", "created_record_type", "created_record_id", "order_index") on public."proposals" to authenticated;
grant update ("source", "dump_id", "conversation_id", "kind", "title", "detail", "reason", "area_id", "due_date", "priority", "energy", "estimate_min", "status", "created_record_type", "created_record_id", "order_index") on public."proposals" to authenticated;
create index "proposals_owner_idx" on public."proposals" (created_by_id);
create policy owner_select on public."proposals" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."proposals" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."proposals" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."proposals" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."proposals" for each row execute function public.haven_touch_updated_date();

-- Reminder
create table public."reminders" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "title" text not null,
  "note" text,
  "remind_at" text,
  "kind" text check ("kind" in ('time', 'appointment', 'deadline', 'preparation', 'follow_up', 'bill', 'birthday', 'routine', 'decision')),
  "recurrence" text check ("recurrence" in ('none', 'daily', 'weekly', 'monthly', 'yearly')),
  "status" text check ("status" in ('pending', 'done', 'snoozed', 'dismissed')),
  "snooze_until" text,
  "related_type" text check ("related_type" in ('task', 'event', 'note', 'goal', 'none')),
  "related_id" text,
  "area_id" text
);
alter table public."reminders" enable row level security;
revoke all on public."reminders" from public, anon, authenticated;
grant select, delete on public."reminders" to authenticated;
grant insert ("title", "note", "remind_at", "kind", "recurrence", "status", "snooze_until", "related_type", "related_id", "area_id") on public."reminders" to authenticated;
grant update ("title", "note", "remind_at", "kind", "recurrence", "status", "snooze_until", "related_type", "related_id", "area_id") on public."reminders" to authenticated;
create index "reminders_owner_idx" on public."reminders" (created_by_id);
create policy owner_select on public."reminders" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."reminders" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."reminders" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."reminders" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."reminders" for each row execute function public.haven_touch_updated_date();

-- Task
create table public."tasks" (
  id text primary key default gen_random_uuid()::text,
  created_by_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_date timestamptz not null default now(),
  updated_date timestamptz not null default now(),
  "title" text not null,
  "description" text,
  "area_id" text,
  "priority" text check ("priority" in ('must', 'should', 'could', 'quick', 'waiting', 'future')),
  "status" text check ("status" in ('open', 'done', 'archived')),
  "due_date" text,
  "start_date" text,
  "estimate_min" numeric,
  "energy" text check ("energy" in ('very_low', 'low', 'moderate', 'high', 'deep')),
  "tags" jsonb check ("tags" is null or jsonb_typeof("tags") = 'array'),
  "subtasks" jsonb check ("subtasks" is null or jsonb_typeof("subtasks") = 'array'),
  "notes" text,
  "reminder_at" text,
  "waiting_on" text,
  "postponed_count" numeric,
  "sort_order" numeric,
  "completed_at" text,
  "source" text check ("source" in ('manual', 'brain_dump', 'assistant'))
);
alter table public."tasks" enable row level security;
revoke all on public."tasks" from public, anon, authenticated;
grant select, delete on public."tasks" to authenticated;
grant insert ("title", "description", "area_id", "priority", "status", "due_date", "start_date", "estimate_min", "energy", "tags", "subtasks", "notes", "reminder_at", "waiting_on", "postponed_count", "sort_order", "completed_at", "source") on public."tasks" to authenticated;
grant update ("title", "description", "area_id", "priority", "status", "due_date", "start_date", "estimate_min", "energy", "tags", "subtasks", "notes", "reminder_at", "waiting_on", "postponed_count", "sort_order", "completed_at", "source") on public."tasks" to authenticated;
create index "tasks_owner_idx" on public."tasks" (created_by_id);
create policy owner_select on public."tasks" for select to authenticated using ((select auth.uid()) = created_by_id);
create policy owner_insert on public."tasks" for insert to authenticated with check ((select auth.uid()) = created_by_id);
create policy owner_update on public."tasks" for update to authenticated using ((select auth.uid()) = created_by_id) with check ((select auth.uid()) = created_by_id);
create policy owner_delete on public."tasks" for delete to authenticated using ((select auth.uid()) = created_by_id);
create trigger touch_updated_date before update on public."tasks" for each row execute function public.haven_touch_updated_date();

commit;
