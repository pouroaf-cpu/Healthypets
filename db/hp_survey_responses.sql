-- NZ pet owner flea and worm habits survey (healthypets.co.nz/research/nz-pet-owner-flea-worm-survey-2027).
-- Lives in the shared injectbuddy Supabase project, so it follows the hp_ rules:
--   * anon can INSERT only (RLS), and only the fixed answer codes below;
--   * nobody reads rows through the API. The site reads answer totals and the
--     anonymised answers (no id, no time of day) through two SECURITY DEFINER functions.
-- No personal data is collected: no name, email, IP or free text.
-- Answer codes must match lib/survey.ts.
-- Applied 2026-11-28 with: supabase db query --linked -f db/hp_survey_responses.sql

create table if not exists public.hp_survey_responses (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  survey text not null default 'flea-worm-2027' check (survey = 'flea-worm-2027'),
  source text not null check (source in ('popup', 'page')),
  pets text not null check (pets in ('dog', 'cat', 'both')),
  flea_freq text not null check (flea_freq in ('monthly', 'every-3-months', 'few-times-year', 'when-see-fleas', 'never', 'not-sure')),
  worm_freq text not null check (worm_freq in ('monthly', 'every-3-months', 'every-6-months', 'yearly', 'rarely-never', 'not-sure')),
  combined text not null check (combined in ('yes', 'no', 'not-sure')),
  buy_where text not null check (buy_where in ('vet', 'pet-shop', 'online', 'supermarket', 'farm-store', 'other')),
  spend_year text not null check (spend_year in ('under-100', '100-199', '200-299', '300-plus', 'not-sure')),
  region text not null check (region in (
    'northland', 'auckland', 'waikato', 'bay-of-plenty', 'gisborne', 'hawkes-bay', 'taranaki',
    'manawatu-whanganui', 'wellington', 'tasman', 'nelson', 'marlborough', 'west-coast',
    'canterbury', 'otago', 'southland', 'outside-nz', 'prefer-not'))
);

alter table public.hp_survey_responses enable row level security;

revoke all on public.hp_survey_responses from anon, authenticated;
grant insert (source, pets, flea_freq, worm_freq, combined, buy_where, spend_year, region)
  on public.hp_survey_responses to anon, authenticated;

drop policy if exists hp_survey_responses_insert on public.hp_survey_responses;
create policy hp_survey_responses_insert on public.hp_survey_responses
  for insert to anon, authenticated with check (survey = 'flea-worm-2027');

-- Answer totals per question. Returns counts only.
create or replace function public.hp_survey_tally()
returns table (question text, answer text, n bigint)
language sql stable security definer set search_path = ''
as $$
  select 'pets', pets, count(*) from public.hp_survey_responses group by pets
  union all select 'flea_freq', flea_freq, count(*) from public.hp_survey_responses group by flea_freq
  union all select 'worm_freq', worm_freq, count(*) from public.hp_survey_responses group by worm_freq
  union all select 'combined', combined, count(*) from public.hp_survey_responses group by combined
  union all select 'buy_where', buy_where, count(*) from public.hp_survey_responses group by buy_where
  union all select 'spend_year', spend_year, count(*) from public.hp_survey_responses group by spend_year
  union all select 'region', region, count(*) from public.hp_survey_responses group by region
$$;

-- Anonymised answers for the public CSV: answer codes plus the date only, oldest first.
create or replace function public.hp_survey_rows()
returns table (answered_on date, source text, pets text, flea_freq text, worm_freq text, combined text, buy_where text, spend_year text, region text)
language sql stable security definer set search_path = ''
as $$
  select (created_at at time zone 'Pacific/Auckland')::date, source, pets, flea_freq, worm_freq, combined, buy_where, spend_year, region
  from public.hp_survey_responses order by created_at
$$;

revoke all on function public.hp_survey_tally() from public;
revoke all on function public.hp_survey_rows() from public;
grant execute on function public.hp_survey_tally() to anon, authenticated;
grant execute on function public.hp_survey_rows() to anon, authenticated;
