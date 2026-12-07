-- Fix: allow signed-in users to read their own admin/employee profile.
-- The live database has RLS enabled but no policies, so every row is hidden.
-- Safe to run more than once.

alter table public.admin enable row level security;
alter table public.employee enable row level security;
alter table public.leave_requests enable row level security;

-- Admin: read own profile
drop policy if exists "Admins can read their own profile" on public.admin;
create policy "Admins can read their own profile"
on public.admin
for select
to authenticated
using (lower(email) = lower((select auth.jwt() ->> 'email')));

-- Employee: read own profile, or any employee if the user is an admin
drop policy if exists "Employees can read their own profile" on public.employee;
create policy "Employees can read their own profile"
on public.employee
for select
to authenticated
using (
  lower(email) = lower((select auth.jwt() ->> 'email'))
  or exists (
    select 1
    from public.admin as a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  )
);

-- Admins can add employees
drop policy if exists "Admins can insert employees" on public.employee;
create policy "Admins can insert employees"
on public.employee
for insert
to authenticated
with check (
  exists (
    select 1 from public.admin as a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  )
);

-- Admins can update employees
drop policy if exists "Admins can update employees" on public.employee;
create policy "Admins can update employees"
on public.employee
for update
to authenticated
using (
  exists (
    select 1 from public.admin as a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  )
)
with check (
  exists (
    select 1 from public.admin as a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  )
);

-- Admins can delete employees
drop policy if exists "Admins can delete employees" on public.employee;
create policy "Admins can delete employees"
on public.employee
for delete
to authenticated
using (
  exists (
    select 1 from public.admin as a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  )
);

-- Leave requests: read own, or all if admin
drop policy if exists "Users can read their own leave requests" on public.leave_requests;
create policy "Users can read their own leave requests"
on public.leave_requests
for select
to authenticated
using (
  user_id = (select auth.uid())
  or exists (
    select 1 from public.admin as a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  )
);

-- Leave requests: submit own
drop policy if exists "Users can submit their own leave requests" on public.leave_requests;
create policy "Users can submit their own leave requests"
on public.leave_requests
for insert
to authenticated
with check (user_id = (select auth.uid()));

-- Leave requests: admins can approve/reject
drop policy if exists "Admins can update leave requests" on public.leave_requests;
create policy "Admins can update leave requests"
on public.leave_requests
for update
to authenticated
using (
  exists (
    select 1 from public.admin as a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  )
)
with check (
  exists (
    select 1 from public.admin as a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  )
);
