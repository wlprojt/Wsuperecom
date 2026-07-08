// -- ==========================================================
// -- DROP OLD POLICIES
// -- ==========================================================

// drop policy if exists "Public can view products" on products;
// drop policy if exists "Admin can insert products" on products;
// drop policy if exists "Admin can update products" on products;
// drop policy if exists "Admin can delete products" on products;

// drop policy if exists "Public can view product images" on product_images;
// drop policy if exists "Admin can insert product images" on product_images;
// drop policy if exists "Admin can update product images" on product_images;
// drop policy if exists "Admin can delete product images" on product_images;

// -- ==========================================================
// -- CREATE TABLES
// -- ==========================================================

// create table if not exists products (
//     id uuid primary key default gen_random_uuid(),

//     title text not null,
//     description text,

//     price numeric(10,2) not null,
//     sale_price numeric(10,2),

//     category text,

//     stock integer default 0,

//     created_at timestamptz default now(),
//     updated_at timestamptz default now()
// );

// create table if not exists product_images (
//     id uuid primary key default gen_random_uuid(),

//     product_id uuid not null
//         references products(id)
//         on delete cascade,

//     image_url text not null,

//     alt_text text,

//     display_order integer default 1,

//     is_primary boolean default false,

//     created_at timestamptz default now()
// );

// create table if not exists admins (
//     user_id uuid primary key
//         references auth.users(id)
//         on delete cascade
// );

// -- ==========================================================
// -- ENABLE RLS
// -- ==========================================================

// alter table products enable row level security;
// alter table product_images enable row level security;
// alter table admins enable row level security;

// -- ==========================================================
// -- INSERT YOUR ADMIN USER
// -- ==========================================================

// insert into admins(user_id)
// values ('249cc6a8-4b88-47f6-ae80-221084061feb')
// on conflict (user_id) do nothing;

// -- ==========================================================
// -- PRODUCTS POLICIES
// -- ==========================================================

// create policy "Public can view products"
// on products
// for select
// using (true);

// create policy "Admin can insert products"
// on products
// for insert
// to authenticated
// with check (
//     exists (
//         select 1
//         from admins
//         where admins.user_id = auth.uid()
//     )
// );

// create policy "Admin can update products"
// on products
// for update
// to authenticated
// using (
//     exists (
//         select 1
//         from admins
//         where admins.user_id = auth.uid()
//     )
// )
// with check (
//     exists (
//         select 1
//         from admins
//         where admins.user_id = auth.uid()
//     )
// );

// create policy "Admin can delete products"
// on products
// for delete
// to authenticated
// using (
//     exists (
//         select 1
//         from admins
//         where admins.user_id = auth.uid()
//     )
// );

// -- ==========================================================
// -- PRODUCT IMAGES POLICIES
// -- ==========================================================

// create policy "Public can view product images"
// on product_images
// for select
// using (true);

// create policy "Admin can insert product images"
// on product_images
// for insert
// to authenticated
// with check (
//     exists (
//         select 1
//         from admins
//         where admins.user_id = auth.uid()
//     )
// );

// create policy "Admin can update product images"
// on product_images
// for update
// to authenticated
// using (
//     exists (
//         select 1
//         from admins
//         where admins.user_id = auth.uid()
//     )
// )
// with check (
//     exists (
//         select 1
//         from admins
//         where admins.user_id = auth.uid()
//     )
// );

// create policy "Admin can delete product images"
// on product_images
// for delete
// to authenticated
// using (
//     exists (
//         select 1
//         from admins
//         where admins.user_id = auth.uid()
//     )
// );

// -- ==========================================================
// -- ADMINS POLICIES
// -- ==========================================================

// create policy "Admins can view admins table"
// on admins
// for select
// to authenticated
// using (
//     auth.uid() = user_id
// );