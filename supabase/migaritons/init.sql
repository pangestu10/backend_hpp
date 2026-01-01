-- USERS
create table users (
  id uuid primary key default gen_random_uuid(),
  firebase_uid text unique not null,
  email text,
  created_at timestamp with time zone default now()
);

-- PRODUCTS
create table products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  name text not null,
  created_at timestamp with time zone default now()
);

-- HPP RECORDS
create table hpp_records (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  date date not null,
  qty_produced integer not null,
  qty_sold integer not null,
  total_cost numeric not null,
  hpp_unit numeric not null,
  sell_price numeric not null,
  revenue numeric not null,
  profit numeric not null,
  margin numeric not null,
  created_at timestamp with time zone default now()
);
