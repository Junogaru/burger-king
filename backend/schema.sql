-- Ejecuta esto en Supabase -> SQL Editor
-- (Si ya creaste la tabla products, ejecuta solo la sección "PEDIDOS" de más abajo.)

-- ============ PRODUCTOS (el menú) ============
create table if not exists products (
  id          bigint generated always as identity primary key,
  name        text           not null,
  description text,
  price       numeric(10,2)  not null check (price >= 0),
  category    text           not null check (category in ('burgers', 'snacks', 'beverages')),
  image_url   text,
  created_at  timestamptz    not null default now()
);

-- Seguridad: con RLS activo y sin políticas, la llave pública (anon) no puede
-- leer ni escribir. Solo nuestro backend (service_role) accede a las tablas.
alter table products enable row level security;

-- Datos de ejemplo
insert into products (name, description, price, category, image_url) values
  ('Mini Cheese Burger',   'Carne, queso cheddar y pan brioche',        9.00,  'burgers',   'img/menu-burger.jpg'),
  ('Double Size Burger',   'Doble carne con salsa especial',            11.00, 'burgers',   'img/menu-burger.jpg'),
  ('Bacon, Egg and Cheese','Tocineta crocante, huevo y queso',          13.00, 'burgers',   'img/menu-burger.jpg'),
  ('Papas Fritas',         'Porción grande con sal marina',             4.00,  'snacks',    'img/menu-snack.jpg'),
  ('Aros de Cebolla',      'Empanizados y dorados',                     5.00,  'snacks',    'img/menu-snack.jpg'),
  ('Limonada Natural',     'Limón fresco y hielo',                      3.50,  'beverages', 'img/menu-beverage.jpg'),
  ('Gaseosa',              'Vaso de 16 oz',                             2.50,  'beverages', 'img/menu-beverage.jpg');

-- ============ PEDIDOS ============
-- El id es un UUID: no se puede adivinar, así que funciona como "llave" del pedido
-- y no necesitamos login para que cada visitante vea solo los suyos.
create table if not exists orders (
  id            uuid           primary key default gen_random_uuid(),
  customer_name text           not null,
  phone         text           not null,
  address       text           not null,
  notes         text,
  items         jsonb          not null,   -- [{product_id, name, price, quantity}]
  total         numeric(10,2)  not null check (total >= 0),
  status        text           not null default 'pendiente'
                check (status in ('pendiente', 'en_preparacion', 'entregado')),
  created_at    timestamptz    not null default now()
);

alter table orders enable row level security;

-- Permisos para el rol que usa el backend (service_role)
grant usage on schema public to service_role;
grant all on table public.products to service_role;
grant all on table public.orders to service_role;
grant all on all sequences in schema public to service_role;