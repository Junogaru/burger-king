-- Ejecuta esto en Supabase -> SQL Editor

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
-- leer ni escribir. Solo nuestro backend (service_role) accede a la tabla.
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
