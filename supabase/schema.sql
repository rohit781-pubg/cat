create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid unique not null,
  name text not null check (name in ('Rohit', 'Dishita')),
  target_percentile numeric not null default 99,
  created_at timestamp with time zone default now()
);

create table if not exists mock_attempts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null,
  mock_title text not null,
  score int not null,
  percentile numeric not null,
  accuracy numeric not null,
  submitted_at timestamp with time zone default now()
);

alter table profiles enable row level security;
alter table mock_attempts enable row level security;

create policy "view own profile" on profiles
for select using (auth.uid() = user_id);

create policy "insert own profile" on profiles
for insert with check (auth.uid() = user_id);

create policy "update own profile" on profiles
for update using (auth.uid() = user_id);

create policy "view own attempts" on mock_attempts
for select using (auth.uid() = user_id);

create policy "insert own attempts" on mock_attempts
for insert with check (auth.uid() = user_id);
