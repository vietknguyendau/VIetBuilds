-- Consultation requests (kept in sync with src/app/actions/contact.ts, which creates it automatically).
create table if not exists consultation_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  business text not null,
  industry text not null,
  email text not null,
  phone text,
  website text,
  challenges text[] not null,
  challenge_details text,
  outcomes text not null,
  contact_method text not null,
  source text,
  user_agent text,
  status text not null default 'new'   -- new → contacted → consultation → client / not a fit
);
