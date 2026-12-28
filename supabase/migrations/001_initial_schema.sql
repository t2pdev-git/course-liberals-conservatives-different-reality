-- Initial schema for "Why Liberals and Conservatives See a Different Reality"
-- Stores per-user course progress with strict RLS and exposes aggregate-only community stats.

create table if not exists public.course_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_checkpoints text[] not null default '{}',
  sal_vote text check (sal_vote is null or sal_vote in ('wrong', 'gross', 'fine')),
  taste_profile jsonb not null default '{"care":60,"fairness":60,"loyalty":55,"authority":55,"sanctity":50,"liberty":60}'::jsonb,
  taste_customized boolean not null default false,
  quiz_answers jsonb not null default '{"quiz-1":{},"quiz-2":{},"quiz-3":{}}'::jsonb,
  quiz_step jsonb not null default '{"quiz-1":0,"quiz-2":0,"quiz-3":0}'::jsonb,
  quiz_completed jsonb not null default '{"quiz-1":false,"quiz-2":false,"quiz-3":false}'::jsonb,
  quiz_scores jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create or replace function public.set_course_progress_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_course_progress_updated_at on public.course_progress;
create trigger trg_course_progress_updated_at
  before update on public.course_progress
  for each row
  execute function public.set_course_progress_updated_at();

-- Explicit least-privilege table grants
revoke all on public.course_progress from public, anon, authenticated;
grant select, insert, update, delete on public.course_progress to authenticated;

-- Row Level Security: authenticated users can only access their own row
alter table public.course_progress enable row level security;

drop policy if exists "Users can read own course progress" on public.course_progress;
create policy "Users can read own course progress"
  on public.course_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert own course progress" on public.course_progress;
create policy "Users can insert own course progress"
  on public.course_progress
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own course progress" on public.course_progress;
create policy "Users can update own course progress"
  on public.course_progress
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own course progress" on public.course_progress;
create policy "Users can delete own course progress"
  on public.course_progress
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Aggregate-only community stats RPC (returns no PII or user identifiers).
-- Uses SECURITY DEFINER strictly to aggregate across rows without exposing individual rows.
create or replace function public.get_community_stats()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'totalLearners', (select count(*)::int from public.course_progress),
    'salPoll', jsonb_build_object(
      'total', (select count(*)::int from public.course_progress where sal_vote is not null),
      'wrong', (select count(*)::int from public.course_progress where sal_vote = 'wrong'),
      'gross', (select count(*)::int from public.course_progress where sal_vote = 'gross'),
      'fine', (select count(*)::int from public.course_progress where sal_vote = 'fine')
    ),
    'tasteProfile', jsonb_build_object(
      'respondents', (select count(*)::int from public.course_progress where taste_customized = true),
      'averages', jsonb_build_object(
        'care', coalesce((select round(avg((taste_profile->>'care')::numeric))::int from public.course_progress where taste_customized = true), 0),
        'fairness', coalesce((select round(avg((taste_profile->>'fairness')::numeric))::int from public.course_progress where taste_customized = true), 0),
        'loyalty', coalesce((select round(avg((taste_profile->>'loyalty')::numeric))::int from public.course_progress where taste_customized = true), 0),
        'authority', coalesce((select round(avg((taste_profile->>'authority')::numeric))::int from public.course_progress where taste_customized = true), 0),
        'sanctity', coalesce((select round(avg((taste_profile->>'sanctity')::numeric))::int from public.course_progress where taste_customized = true), 0),
        'liberty', coalesce((select round(avg((taste_profile->>'liberty')::numeric))::int from public.course_progress where taste_customized = true), 0)
      )
    ),
    'quizzes', jsonb_build_object(
      'quiz-1', jsonb_build_object(
        'completions', (
          select count(*)::int from public.course_progress
          where coalesce((quiz_completed->>'quiz-1')::boolean, false) = true
            and (quiz_scores->'quiz-1'->>'pct') is not null
        ),
        'averagePct', coalesce((
          select round(avg((quiz_scores->'quiz-1'->>'pct')::numeric))::int from public.course_progress
          where coalesce((quiz_completed->>'quiz-1')::boolean, false) = true
            and (quiz_scores->'quiz-1'->>'pct') is not null
        ), 0)
      ),
      'quiz-2', jsonb_build_object(
        'completions', (
          select count(*)::int from public.course_progress
          where coalesce((quiz_completed->>'quiz-2')::boolean, false) = true
            and (quiz_scores->'quiz-2'->>'pct') is not null
        ),
        'averagePct', coalesce((
          select round(avg((quiz_scores->'quiz-2'->>'pct')::numeric))::int from public.course_progress
          where coalesce((quiz_completed->>'quiz-2')::boolean, false) = true
            and (quiz_scores->'quiz-2'->>'pct') is not null
        ), 0)
      ),
      'quiz-3', jsonb_build_object(
        'completions', (
          select count(*)::int from public.course_progress
          where coalesce((quiz_completed->>'quiz-3')::boolean, false) = true
            and (quiz_scores->'quiz-3'->>'pct') is not null
        ),
        'averagePct', coalesce((
          select round(avg((quiz_scores->'quiz-3'->>'pct')::numeric))::int from public.course_progress
          where coalesce((quiz_completed->>'quiz-3')::boolean, false) = true
            and (quiz_scores->'quiz-3'->>'pct') is not null
        ), 0)
      )
    )
  );
$$;

revoke all on function public.get_community_stats() from public;
grant execute on function public.get_community_stats() to anon, authenticated;
