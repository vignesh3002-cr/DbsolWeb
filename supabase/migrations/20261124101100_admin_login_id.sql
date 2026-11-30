create sequence if not exists public.admin_id_seq;

alter table public.admin
  add column if not exists admin_id text;

with numbered_admins as (
  select ctid, row_number() over (order by lower(email), email) as row_num
  from public.admin
  where admin_id is null
)
update public.admin as admins
set admin_id = 'ADM' || lpad(numbered_admins.row_num::text, 4, '0')
from numbered_admins
where admins.ctid = numbered_admins.ctid;

do $$
declare
  highest_admin_id bigint;
begin
  select coalesce(max(substring(admin_id from 4)::bigint), 0)
  into highest_admin_id
  from public.admin
  where admin_id ~ '^ADM[0-9]+$';

  if highest_admin_id = 0 then
    perform setval('public.admin_id_seq', 1, false);
  else
    perform setval('public.admin_id_seq', highest_admin_id, true);
  end if;
end;
$$;

alter table public.admin
  alter column admin_id set default ('ADM' || lpad(nextval('public.admin_id_seq')::text, 4, '0')),
  alter column admin_id set not null;

create unique index if not exists admin_admin_id_unique
  on public.admin (admin_id);
