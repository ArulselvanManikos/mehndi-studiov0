-- Enable pgcrypto for gen_random_uuid()
create extension if not exists pgcrypto;

-- Booking status enum
create type booking_status as enum ('pending','approved','rejected','completed');

-- Users table (admins and customers)
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text,
  phone text,
  role text default 'customer',
  metadata jsonb,
  created_at timestamptz default now()
);

-- Bookings
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  status booking_status default 'pending',
  scheduled_for date not null,
  slot text not null,
  slot_start timestamptz,
  slot_end timestamptz,
  distance_km numeric,
  travel_time_seconds integer,
  price numeric,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_bookings_user_id on bookings(user_id);
create index if not exists idx_bookings_status on bookings(status);
create index if not exists idx_bookings_scheduled_for on bookings(scheduled_for);

-- Gallery images
create table if not exists gallery_images (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  url text not null,
  alt_text text,
  category text,
  featured boolean default false,
  uploaded_by uuid references users(id) on delete set null,
  metadata jsonb,
  uploaded_at timestamptz default now()
);

create index if not exists idx_gallery_category on gallery_images(category);

-- Blog posts
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  content text,
  excerpt text,
  meta_title text,
  meta_description text,
  og_image text,
  published boolean default false,
  published_at timestamptz,
  author_id uuid references users(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Testimonials
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  content text not null,
  rating smallint,
  published boolean default false,
  created_at timestamptz default now()
);

-- Settings (keyed JSON store)
create table if not exists settings (
  key text primary key,
  value jsonb,
  updated_at timestamptz default now()
);
