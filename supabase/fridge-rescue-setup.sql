-- Review and apply before enabling Fridge Rescue. No image or ingredient data.
begin;
create schema if not exists farefully_internal;
create table if not exists farefully_internal.fridge_scan_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  attempted_at timestamptz not null default now()
);
alter table farefully_internal.fridge_scan_attempts enable row level security;
revoke all on schema farefully_internal from public, anon, authenticated;
revoke all on farefully_internal.fridge_scan_attempts from public, anon, authenticated;
create index if not exists fridge_scan_user_time_idx on farefully_internal.fridge_scan_attempts(user_id,attempted_at);
create index if not exists fridge_scan_time_idx on farefully_internal.fridge_scan_attempts(attempted_at);
create or replace function public.farefully_reserve_fridge_scan(p_user uuid,p_plus boolean)
returns boolean language plpgsql security definer set search_path='' as $$
declare
  now_at timestamptz := now();
  week_start timestamptz := date_trunc('week',now_at at time zone 'Europe/London') at time zone 'Europe/London';
  day_start timestamptz := date_trunc('day',now_at at time zone 'Europe/London') at time zone 'Europe/London';
begin
  if (auth.jwt()->>'role') is distinct from 'service_role' or p_user is null then return false; end if;
  perform pg_advisory_xact_lock(742621039);
  delete from farefully_internal.fridge_scan_attempts where attempted_at < now_at-interval '15 days';
  if (select count(*) from farefully_internal.fridge_scan_attempts where attempted_at>=day_start)>=100 then return false; end if;
  if (select count(*) from farefully_internal.fridge_scan_attempts where user_id=p_user and attempted_at>=week_start)>=case when p_plus is true then 20 else 3 end then return false; end if;
  insert into farefully_internal.fridge_scan_attempts(user_id,attempted_at) values(p_user,now_at);
  return true;
end $$;
revoke all on function public.farefully_reserve_fridge_scan(uuid,boolean) from public,anon,authenticated;
grant execute on function public.farefully_reserve_fridge_scan(uuid,boolean) to service_role;
commit;