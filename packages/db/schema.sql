-- EKANA — Database Schema v1.0
-- Supabase (PostgreSQL) — ap-south-1 (Mumbai)
-- Enable RLS on all tables

-- Waitlist signups (landing page forms — devotees + temple admins)
create table if not exists waitlist (
  id          uuid        default gen_random_uuid() primary key,
  name        text        not null,
  phone       text        not null,
  email       text,
  role        text        not null check (role in ('devotee', 'temple_admin')),
  temple_name text,
  city        text,
  created_at  timestamptz default now() not null
);

alter table waitlist enable row level security;

-- Allow anonymous inserts (public waitlist form)
create policy "allow_public_insert" on waitlist
  for insert to anon
  with check (true);

-- Only service role can read
create policy "allow_service_read" on waitlist
  for select to service_role
  using (true);

-- Pilot report email signups (L04 follow the pilot form)
create table if not exists pilot_subscribers (
  id         uuid        default gen_random_uuid() primary key,
  email      text        not null unique,
  created_at timestamptz default now() not null
);

alter table pilot_subscribers enable row level security;

create policy "allow_public_insert" on pilot_subscribers
  for insert to anon
  with check (true);

create policy "allow_service_read" on pilot_subscribers
  for select to service_role
  using (true);

-- Indexes for common queries
create index if not exists waitlist_role_idx on waitlist (role);
create index if not exists waitlist_created_at_idx on waitlist (created_at desc);
create index if not exists pilot_subscribers_created_at_idx on pilot_subscribers (created_at desc);
