create extension if not exists "pgcrypto";

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create table if not exists restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  whatsapp_phone text not null,
  primary_color text not null default '#1f2937',
  menu_date_label text not null default 'Cardapio de hoje',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists menu_categories (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  name text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists menu_items (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  category_id uuid not null references menu_categories(id) on delete cascade,
  name text not null,
  description text,
  base_price numeric(10,2),
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists order_sizes (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  name text not null,
  label text,
  price_modifier numeric(10,2) not null default 0,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists payment_methods (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  name text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists restaurant_users (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner',
  created_at timestamptz not null default now(),
  unique (restaurant_id, user_id)
);

create index if not exists idx_menu_categories_restaurant_id on menu_categories(restaurant_id);
create index if not exists idx_menu_items_restaurant_id on menu_items(restaurant_id);
create index if not exists idx_menu_items_category_id on menu_items(category_id);
create index if not exists idx_order_sizes_restaurant_id on order_sizes(restaurant_id);
create index if not exists idx_payment_methods_restaurant_id on payment_methods(restaurant_id);
create index if not exists idx_restaurant_users_user_id on restaurant_users(user_id);
create index if not exists idx_restaurant_users_restaurant_id on restaurant_users(restaurant_id);

drop trigger if exists trg_restaurants_updated_at on restaurants;
create trigger trg_restaurants_updated_at
before update on restaurants
for each row execute function set_updated_at();

drop trigger if exists trg_menu_categories_updated_at on menu_categories;
create trigger trg_menu_categories_updated_at
before update on menu_categories
for each row execute function set_updated_at();

drop trigger if exists trg_menu_items_updated_at on menu_items;
create trigger trg_menu_items_updated_at
before update on menu_items
for each row execute function set_updated_at();

drop trigger if exists trg_order_sizes_updated_at on order_sizes;
create trigger trg_order_sizes_updated_at
before update on order_sizes
for each row execute function set_updated_at();

drop trigger if exists trg_payment_methods_updated_at on payment_methods;
create trigger trg_payment_methods_updated_at
before update on payment_methods
for each row execute function set_updated_at();

alter table restaurants enable row level security;
alter table menu_categories enable row level security;
alter table menu_items enable row level security;
alter table order_sizes enable row level security;
alter table payment_methods enable row level security;
alter table restaurant_users enable row level security;

-- Drop old MVP policies safely.
drop policy if exists "Public read restaurants" on restaurants;
drop policy if exists "Public read categories" on menu_categories;
drop policy if exists "Public read items" on menu_items;
drop policy if exists "Public read sizes" on order_sizes;
drop policy if exists "Public read payments" on payment_methods;
drop policy if exists "MVP write categories" on menu_categories;
drop policy if exists "MVP write items" on menu_items;
drop policy if exists "Users can view own links" on restaurant_users;
drop policy if exists "Users can manage linked categories" on menu_categories;
drop policy if exists "Users can manage linked items" on menu_items;
drop policy if exists "Users can manage linked sizes" on order_sizes;
drop policy if exists "Users can manage linked payments" on payment_methods;

-- Public read remains open for catalog pages.
create policy "Public read restaurants" on restaurants
for select using (true);

create policy "Public read categories" on menu_categories
for select using (true);

create policy "Public read items" on menu_items
for select using (true);

create policy "Public read sizes" on order_sizes
for select using (true);

create policy "Public read payments" on payment_methods
for select using (true);

-- Authenticated user can only view own restaurant links.
create policy "Users can view own links" on restaurant_users
for select using (auth.uid() = user_id);

-- Admin writes only for linked restaurants.
create policy "Users can manage linked categories" on menu_categories
for all
using (
  exists (
    select 1
    from restaurant_users ru
    where ru.restaurant_id = menu_categories.restaurant_id
      and ru.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from restaurant_users ru
    where ru.restaurant_id = menu_categories.restaurant_id
      and ru.user_id = auth.uid()
  )
);

create policy "Users can manage linked items" on menu_items
for all
using (
  exists (
    select 1
    from restaurant_users ru
    where ru.restaurant_id = menu_items.restaurant_id
      and ru.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from restaurant_users ru
    where ru.restaurant_id = menu_items.restaurant_id
      and ru.user_id = auth.uid()
  )
);

create policy "Users can manage linked sizes" on order_sizes
for all
using (
  exists (
    select 1
    from restaurant_users ru
    where ru.restaurant_id = order_sizes.restaurant_id
      and ru.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from restaurant_users ru
    where ru.restaurant_id = order_sizes.restaurant_id
      and ru.user_id = auth.uid()
  )
);

create policy "Users can manage linked payments" on payment_methods
for all
using (
  exists (
    select 1
    from restaurant_users ru
    where ru.restaurant_id = payment_methods.restaurant_id
      and ru.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from restaurant_users ru
    where ru.restaurant_id = payment_methods.restaurant_id
      and ru.user_id = auth.uid()
  )
);
