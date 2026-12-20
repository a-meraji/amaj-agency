create schema if not exists amaj_growth;
revoke all on schema amaj_growth from public, anon, authenticated;

create table if not exists amaj_growth.inquiries (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null check (length(name) between 2 and 100),
  email text not null check (length(email) between 3 and 254),
  organization text not null default '' check (length(organization) <= 120),
  brief text not null check (length(brief) between 20 and 2000),
  source text not null default '' check (length(source) <= 48),
  campaign text not null default '' check (length(campaign) <= 72),
  entry text not null default '' check (entry in ('','hero','nav','mimmo','contact')),
  status text not null default 'new' check (status in ('new','qualified','call','proposal','won','closed'))
);
create index if not exists amaj_inquiries_created on amaj_growth.inquiries (created_at desc);
create index if not exists amaj_inquiries_email_created on amaj_growth.inquiries (email, created_at desc);

create table if not exists amaj_growth.rate_limits (
  key text not null,
  bucket timestamptz not null,
  hits integer not null default 1,
  primary key (key, bucket)
);

create table if not exists amaj_growth.daily_events (
  day date not null,
  event text not null check (event in ('page_view','project_cta_click','project_form_start')),
  page text not null check (page in ('home','mimmo','project','blog')),
  hits integer not null default 1,
  primary key (day, event, page)
);

alter table amaj_growth.inquiries enable row level security;
alter table amaj_growth.rate_limits enable row level security;
alter table amaj_growth.daily_events enable row level security;
revoke all on all tables in schema amaj_growth from public, anon, authenticated;
