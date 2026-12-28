-- Phase 1: shared admin authorization helper for the later RLS policies.
-- This does not create content tables; those arrive in the Products and
-- content phases. Keep the admin email check in one database-side function.

create or replace function public.is_greentech_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((auth.jwt() ->> 'email') = 'asgreen013@gmail.com', false);
$$;

revoke all on function public.is_greentech_admin() from public;
grant execute on function public.is_greentech_admin() to authenticated;

