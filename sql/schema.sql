-- Supabase schema for CreditMoreGH (simplified)

create table if not exists users (
  id uuid primary key,
  display_name text,
  email text,
  photo_url text,
  role text,
  created_at timestamptz default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  price_ghs numeric not null,
  images text[] default '{}',
  category text,
  stock int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists credit_offers (
  id uuid primary key default gen_random_uuid(),
  months int not null,
  interest_percent numeric default 0,
  min_downpayment_ghs numeric,
  created_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  product_id uuid references products(id),
  quantity int default 1,
  price_total_ghs numeric not null,
  credit_offer_id uuid references credit_offers(id),
  months int,
  monthly_amount_ghs numeric,
  downpayment_ghs numeric,
  status text default 'pending',
  collect_phone text,
  collect_whatsapp text,
  created_at timestamptz default now()
);

create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id),
  user_id uuid references users(id),
  amount_ghs numeric not null,
  method text,
  received_at timestamptz default now(),
  recorded_by uuid,
  note text
);

create table if not exists inventory_events (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id),
  change int,
  reason text,
  admin_id uuid,
  "timestamp" timestamptz default now()
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid,
  action_type text,
  details jsonb,
  timestamp timestamptz default now()
);
