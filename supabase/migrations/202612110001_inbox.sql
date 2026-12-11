begin;

create table public.inbox_staff (
  user_id uuid primary key references auth.users on delete cascade
);
create table public.project_requests (
  id uuid primary key default gen_random_uuid(),
  submission_key uuid not null unique,
  created_at timestamptz not null default now(),
  status text not null default 'New' check (status in ('New','Reviewing','Contacted','Closed')),
  brief jsonb not null
);
create index requests_by_date on public.project_requests (created_at desc, id);
create index requests_by_email on public.project_requests (lower(brief->>'Reply email'), created_at);
create table public.request_notes (
  id uuid primary key,
  request_id uuid not null references public.project_requests on delete cascade,
  author_id uuid default auth.uid() references auth.users on delete set null,
  created_at timestamptz not null default now(),
  body text not null check (length(trim(body)) between 1 and 4000)
);
create index notes_by_request on public.request_notes(request_id, created_at);

alter table public.inbox_staff enable row level security;
alter table public.project_requests enable row level security;
alter table public.request_notes enable row level security;
revoke all on public.inbox_staff, public.project_requests, public.request_notes from public, anon, authenticated;
grant select on public.inbox_staff to authenticated;
create policy own_membership on public.inbox_staff for select to authenticated using (user_id = (select auth.uid()));
grant select (id,created_at,status,brief), update (status) on public.project_requests to authenticated;
create policy staff_read on public.project_requests for select to authenticated using (exists (select from public.inbox_staff));
create policy staff_triage on public.project_requests for update to authenticated
  using (exists (select from public.inbox_staff)) with check (exists (select from public.inbox_staff));
grant select, insert (id,request_id,body) on public.request_notes to authenticated;
create policy staff_notes on public.request_notes for select to authenticated using (exists (select from public.inbox_staff));
create policy staff_append on public.request_notes for insert to authenticated
  with check (author_id = (select auth.uid()) and exists (select from public.inbox_staff));

-- This is the only public write path. It returns a receipt, never a row.
create function public.submit_project(submission uuid, fields jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  receipt uuid;
  email text := lower(fields->>'Reply email');
  label text;
  val jsonb;
  limits constant jsonb := '{"Your name":120,"Reply email":254,"Project type":40,"Idea":4000,"Budget":40,"Timeline":40,"Preferred style":80,"Reference website":2048,"Design notes":2000}';
begin
  if submission is null or fields is null or jsonb_typeof(fields) <> 'object'
    or octet_length(fields::text) > 48000
    or not fields ?& array['Your name','Reply email','Idea','Project type'] then
    raise exception 'Invalid brief';
  end if;
  for label, val in select * from jsonb_each(fields) loop
    if not limits ? label or jsonb_typeof(val) <> 'string'
      or length(fields->>label) > (limits->>label)::int then raise exception 'Invalid field'; end if;
  end loop;
  if fields->>'Your name' !~ '[^[:space:]]' or fields->>'Idea' !~ '[^[:space:]]'
    or email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    or fields->>'Project type' not in ('Website','Web app','Portfolio','Brand identity','UI/UX design','AI / automation','Something else')
    or (coalesce(fields->>'Reference website','') <> '' and fields->>'Reference website' !~* '^https?://[^[:space:]]+$')
    then raise exception 'Invalid brief'; end if;

  perform pg_advisory_xact_lock(hashtextextended(email, 0));
  select id into receipt from public.project_requests where submission_key = submission and brief = fields;
  if found then return receipt; end if;
  if (select count(*) from public.project_requests where lower(brief->>'Reply email') = email
    and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'Too many submissions' using errcode = 'PT429';
  end if;
  insert into public.project_requests(submission_key,brief) values (submission,fields) returning id into receipt;
  return receipt;
end;
$$;
revoke all on function public.submit_project(uuid,jsonb) from public, anon, authenticated;
grant execute on function public.submit_project(uuid,jsonb) to anon, authenticated;
commit;
