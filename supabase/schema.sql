-- Aurelia Luxury Jewellery — Supabase Schema
-- Run in Supabase SQL Editor

-- Extensions
create extension if not exists "uuid-ossp";

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text not null,
  full_name text,
  phone text,
  avatar_url text,
  role text not null default 'customer' check (role in ('customer', 'admin', 'consultant')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Products
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  description text,
  short_description text,
  price numeric(12,2) not null,
  compare_at_price numeric(12,2),
  currency text not null default 'INR',
  images text[] default '{}',
  category text not null,
  collection text not null,
  metal text,
  purity text,
  weight numeric(10,2),
  weight_unit text default 'g',
  stone text,
  stone_carat numeric(8,2),
  certificate text,
  availability text default 'in_stock',
  dimensions text,
  tags text[] default '{}',
  featured boolean default false,
  limited_edition boolean default false,
  engraving_available boolean default false,
  rating numeric(3,2),
  review_count int default 0,
  sku text unique,
  inventory_count int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Collections
create table if not exists public.collections (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  description text,
  image text,
  sort_order int default 0,
  created_at timestamptz not null default now()
);

-- Addresses
create table if not exists public.addresses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text,
  full_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'IN',
  is_default boolean default false,
  created_at timestamptz not null default now()
);

-- Orders
create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  order_number text unique not null,
  customer_id uuid references public.profiles(id),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  items jsonb not null default '[]',
  subtotal numeric(12,2) not null,
  tax numeric(12,2) not null default 0,
  shipping numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  total numeric(12,2) not null,
  currency text not null default 'INR',
  status text not null default 'pending',
  payment_status text not null default 'pending',
  payment_method text,
  payment_intent_id text,
  shipping_address jsonb not null,
  billing_address jsonb not null,
  tracking_number text,
  notes text,
  coupon_code text,
  gift_wrap boolean default false,
  gift_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Order timeline
create table if not exists public.order_events (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status text not null,
  note text,
  created_at timestamptz not null default now()
);

-- Appointments
create table if not exists public.appointments (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references public.profiles(id),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  store_id text not null,
  consultant_id text,
  type text not null check (type in ('store_visit', 'video_consultation')),
  date date not null,
  time text not null,
  status text not null default 'pending',
  notes text,
  created_at timestamptz not null default now()
);

-- Custom jewellery requests
create table if not exists public.custom_requests (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id),
  name text not null,
  phone text not null,
  email text not null,
  budget text,
  metal text,
  stone text,
  occasion text,
  description text not null,
  reference_images text[] default '{}',
  appointment_requested boolean default false,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Wishlist
create table if not exists public.wishlists (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, product_id)
);

-- Reviews
create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid references public.profiles(id),
  customer_name text not null,
  rating int not null check (rating between 1 and 5),
  title text,
  body text,
  created_at timestamptz not null default now()
);

-- Coupons
create table if not exists public.coupons (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  type text not null check (type in ('percentage', 'fixed')),
  value numeric(10,2) not null,
  min_order numeric(12,2),
  expires_at timestamptz,
  active boolean default true,
  created_at timestamptz not null default now()
);

-- Contact messages
create table if not exists public.contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Newsletter
create table if not exists public.newsletter_subscribers (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  created_at timestamptz not null default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.addresses enable row level security;
alter table public.wishlists enable row level security;
alter table public.appointments enable row level security;
alter table public.custom_requests enable row level security;
alter table public.reviews enable row level security;

create policy "Public read products" on public.products for select using (true);
alter table public.products enable row level security;

create policy "Users read own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Users manage own addresses" on public.addresses
  for all using (auth.uid() = user_id);

create policy "Users read own orders" on public.orders
  for select using (auth.uid() = customer_id);

create policy "Users manage own wishlist" on public.wishlists
  for all using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Realtime for order updates
alter publication supabase_realtime add table public.orders;
alter publication supabase_realtime add table public.order_events;

-- Storage buckets (run via dashboard or API)
-- jewellery-images (public)
-- customer-uploads (private)
