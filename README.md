# Burger King: pedidos en línea

Aplicación web de pedidos para una hamburguesería, hecha como proyecto de **Desarrollo Web**.
El cliente explora el menú, arma su pedido y luego puede consultarlo, editarlo o cancelarlo.
El **CRUD** del proyecto es el de **pedidos**.

- **Demo (frontend):** _pendiente: pegar aquí el link de Vercel_
- **API (backend):** _pendiente: pegar aquí el link de Render_

## Integrantes

| Nombre |
| --- | --- |
| Juan Rojas |
| Jesus Orta |
| Lucas Ruda |

## Tecnologías

| Capa | Tecnología |
| --- | --- |
| Frontend | React + Vite, Bootstrap 4 (plantilla HTML Codex adaptada a componentes) |
| Backend | Node.js + Express (API REST) |
| Base de datos | PostgreSQL en Supabase |
| Deploy | Vercel (frontend) y Render (backend) |

## Arquitectura

```mermaid
flowchart LR
    A["Navegador<br/>React + Bootstrap"] -- "fetch (JSON)" --> B["API REST<br/>Node.js + Express"]
    B -- "supabase-js" --> C[("PostgreSQL<br/>Supabase")]
```

1. El usuario interactúa con la página (React). Cuando necesita datos, `src/api.js` llama a la API.
2. La API (Express) valida lo que llega, aplica las reglas de negocio y consulta la base de datos.
3. La base de datos (Supabase) guarda los productos y los pedidos.

React **nunca** habla directo con la base de datos: la llave de acceso vive solo en el backend.

## El CRUD de pedidos

| Operación | Qué hace el usuario | Ruta de la API |
| --- | --- | --- |
| **Create** | Agrega productos al carrito y confirma el pedido | `POST /api/orders` |
| **Read** | Ve sus pedidos en la sección "Mis pedidos" | `GET /api/orders?ids=...` |
| **Update** | Cambia cantidades, productos, dirección o notas | `PUT /api/orders/:id` |
| **Delete** | Cancela su pedido | `DELETE /api/orders/:id` |

Además, `GET /api/products` entrega el menú (**solo lectura**: los productos se administran directamente en Supabase).

### Reglas de negocio y seguridad

- **El precio no lo manda el navegador.** El frontend envía solo `product_id` y `quantity`; el backend busca los precios en la base de datos y calcula el total.
- **Solo se puede editar o cancelar un pedido `pendiente`.** Si está `en_preparacion` o `entregado`, la API responde `409`.
- **Validación en el backend:** nombre, celular y dirección obligatorios; cantidades de 1 a 20; los productos deben existir.
- **Sin login, pero con pedidos privados:** cada pedido tiene un UUID imposible de adivinar. El navegador guarda los ids de sus pedidos y solo pide esos. La API no tiene ninguna ruta que liste todos los pedidos.
- **RLS activado** en las tablas: la llave pública no puede leer ni escribir. Solo el backend (llave `service_role`) accede.
- **CORS** restringido al dominio del frontend.
- Las llaves van en variables de entorno (`.env`), que **no se suben** al repositorio.

## Base de datos

Dos tablas (el script completo está en [`backend/schema.sql`](backend/schema.sql)):

- `products`: `id`, `name`, `description`, `price`, `category` (`burgers`, `snacks`, `beverages`), `image_url`
- `orders`: `id` (UUID), `customer_name`, `phone`, `address`, `notes`, `items` (JSON con producto, precio y cantidad), `total`, `status` (`pendiente`, `en_preparacion`, `entregado`), `created_at`

## Estructura del repositorio

```
.
├── backend/
│   ├── server.js          # API Express: rutas, validación y reglas de negocio
│   ├── schema.sql         # Tablas, permisos y datos de ejemplo
│   └── .env.example       # Variables de entorno necesarias
├── frontend/
│   ├── public/            # CSS, imágenes e íconos de la plantilla
│   ├── src/
│   │   ├── api.js         # Única capa que se comunica con el backend
│   │   ├── myOrders.js    # Guarda en el navegador los ids de los pedidos propios
│   │   ├── App.jsx        # Estado general y lógica del CRUD
│   │   ├── components/    # Una sección de la página por componente
│   │   └── hooks/         # Hooks reutilizables (useScrollY)
│   └── .env.example
└── docs/
    └── GUIA-EXPOSICION.md # Preguntas probables y guion de la demo
```

## Cómo correrlo en local

**Requisitos:** Node.js (LTS), Git y una cuenta en Supabase.

### 1. Base de datos

1. Crea un proyecto en [Supabase](https://supabase.com).
2. En **SQL Editor** ejecuta el contenido de `backend/schema.sql`.
3. En **Project Settings → API** copia la *Project URL* y la llave secreta (`service_role` o `sb_secret_...`).

### 2. Backend

```bash
cd backend
npm install
```

Crea un archivo `backend/.env` a partir de `.env.example`:

```
PORT=3001
SUPABASE_URL=https://TU-PROYECTO.supabase.co
SUPABASE_SERVICE_ROLE_KEY=tu-llave-secreta
FRONTEND_URL=http://localhost:5173
```

```bash
npm run dev
```

Comprueba que responda en <http://localhost:3001/api/products>.

### 3. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre <http://localhost:5173>. Si el backend no está en `localhost:3001`, crea `frontend/.env` con `VITE_API_URL=<url del backend>`.

## Deploy

### Backend en Render

1. **New → Web Service** y conecta este repositorio.
2. **Root Directory:** `backend` · **Build Command:** `npm install` · **Start Command:** `npm start`
3. Variables de entorno: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` y `FRONTEND_URL` (la URL de Vercel, sin `/` al final). Render define `PORT` por su cuenta.

### Frontend en Vercel

1. **Add New → Project** e importa este repositorio.
2. **Root Directory:** `frontend` · Framework: Vite
3. Variable de entorno: `VITE_API_URL` con la URL del backend en Render.

Después de desplegar el frontend, actualiza `FRONTEND_URL` en Render con la URL final de Vercel.

## Limitaciones conocidas

- No hay inicio de sesión: los pedidos quedan asociados al navegador donde se hicieron. En otro navegador no se ven.
- Los estados de un pedido (`en_preparacion`, `entregado`) se cambian a mano en Supabase; no hay panel de administración.
- Los formularios de **Reservas**, **Contacto** y el **boletín** son demostrativos: confirman en pantalla pero no guardan datos.
- En el plan gratuito de Render el backend se "duerme" si no recibe visitas, así que la primera petición puede tardar unos segundos.

## Posibles mejoras

Login de clientes, panel de administración para gestionar menú y estados, pagos en línea, y guardar reservas y mensajes de contacto en la base de datos.

## Créditos

Plantilla visual de [HTML Codex](https://htmlcodex.com), adaptada a componentes de React.