import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
const PORT = process.env.PORT || 3001;

// Cliente de Supabase: así le hablamos a la base de datos desde el backend
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// CORS: solo dejamos que NUESTRO frontend llame a esta API
app.use(cors({ origin: process.env.FRONTEND_URL }));
// Permite leer el body de las peticiones en formato JSON
app.use(express.json());

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_QTY = 20;

// Envuelve cada ruta para que cualquier error devuelva un JSON en vez de tumbar el servidor
const handle = (fn) => (req, res) =>
  fn(req, res).catch((err) => res.status(500).json({ error: err.message }));

// ---------- Validación y cálculo ----------

// Revisa los datos del cliente y la lista de productos que llegan del formulario
function validateOrder(body) {
  const customer_name = String(body.customer_name ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const address = String(body.address ?? '').trim();
  const notes = String(body.notes ?? '').trim();

  if (!customer_name) return { error: 'El nombre es obligatorio' };
  if (!phone) return { error: 'El celular es obligatorio' };
  if (!address) return { error: 'La dirección es obligatoria' };
  if (customer_name.length > 100 || phone.length > 30 || address.length > 200 || notes.length > 300) {
    return { error: 'Alguno de los campos es demasiado largo' };
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    return { error: 'El pedido debe tener al menos un producto' };
  }
  if (body.items.length > 30) return { error: 'Demasiados productos en un pedido' };

  const requested = [];
  const seen = new Set();
  for (const it of body.items) {
    const product_id = Number(it.product_id);
    const quantity = Number(it.quantity);
    if (!Number.isInteger(product_id) || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QTY) {
      return { error: `Producto o cantidad inválidos (la cantidad va de 1 a ${MAX_QTY})` };
    }
    if (seen.has(product_id)) return { error: 'Hay productos repetidos en el pedido' };
    seen.add(product_id);
    requested.push({ product_id, quantity });
  }

  return { data: { customer_name, phone, address, notes: notes || null }, requested };
}

// IMPORTANTE: el precio NO lo manda el navegador. Lo buscamos en la base de datos
// y calculamos el total aquí, para que nadie pueda pedir una hamburguesa a $0.
async function buildItems(requested) {
  const { data: products, error } = await supabase
    .from('products')
    .select('id, name, price')
    .in('id', requested.map((r) => r.product_id));
  if (error) throw new Error(error.message);

  const byId = new Map(products.map((p) => [p.id, p]));
  const items = [];
  for (const r of requested) {
    const p = byId.get(r.product_id);
    if (!p) return { error: `El producto ${r.product_id} no existe` };
    items.push({ product_id: p.id, name: p.name, price: Number(p.price), quantity: r.quantity });
  }
  const total = Math.round(items.reduce((sum, i) => sum + i.price * i.quantity, 0) * 100) / 100;
  return { items, total };
}

// ---------- Rutas ----------

// Para comprobar rápido que el servidor está vivo (útil en Render)
app.get('/', (_req, res) => res.json({ ok: true, message: 'API Burger King funcionando' }));

// MENÚ (solo lectura): el cliente ve los productos, pero no puede modificarlos.
// El menú se administra directamente en Supabase.
app.get('/api/products', handle(async (_req, res) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id', { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}));

// CREATE: crear un pedido
app.post('/api/orders', handle(async (req, res) => {
  const { data: customer, requested, error: validationError } = validateOrder(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  const built = await buildItems(requested);
  if (built.error) return res.status(400).json({ error: built.error });

  const { data, error } = await supabase
    .from('orders')
    .insert({ ...customer, items: built.items, total: built.total })
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
}));

// READ: devuelve SOLO los pedidos cuyos ids llegan en ?ids=a,b,c
// No existe una ruta que liste todos los pedidos: cada visitante solo ve los suyos.
app.get('/api/orders', handle(async (req, res) => {
  const ids = String(req.query.ids ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  if (ids.length === 0) return res.json([]);
  if (ids.length > 50 || !ids.every((id) => UUID_RE.test(id))) {
    return res.status(400).json({ error: 'Ids de pedido inválidos' });
  }

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .in('id', ids)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
}));

// Busca un pedido y comprueba que todavía se pueda modificar (solo si está "pendiente")
async function findEditableOrder(id, res) {
  if (!UUID_RE.test(id)) {
    res.status(400).json({ error: 'Id de pedido inválido' });
    return null;
  }
  const { data: order, error } = await supabase.from('orders').select('id, status').eq('id', id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!order) {
    res.status(404).json({ error: 'Pedido no encontrado' });
    return null;
  }
  if (order.status !== 'pendiente') {
    res.status(409).json({ error: 'El pedido ya está en preparación y no se puede modificar' });
    return null;
  }
  return order;
}

// UPDATE: editar un pedido pendiente (productos, cantidades, dirección, notas...)
app.put('/api/orders/:id', handle(async (req, res) => {
  const order = await findEditableOrder(req.params.id, res);
  if (!order) return;

  const { data: customer, requested, error: validationError } = validateOrder(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  const built = await buildItems(requested);
  if (built.error) return res.status(400).json({ error: built.error });

  // .eq('status', 'pendiente') asegura que no se edite si cambió de estado justo ahora
  const { data, error } = await supabase
    .from('orders')
    .update({ ...customer, items: built.items, total: built.total })
    .eq('id', order.id)
    .eq('status', 'pendiente')
    .select()
    .maybeSingle();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(409).json({ error: 'El pedido ya no se puede modificar' });
  res.json(data);
}));

// DELETE: cancelar (borrar) un pedido pendiente
app.delete('/api/orders/:id', handle(async (req, res) => {
  const order = await findEditableOrder(req.params.id, res);
  if (!order) return;

  const { data, error } = await supabase
    .from('orders')
    .delete()
    .eq('id', order.id)
    .eq('status', 'pendiente')
    .select()
    .maybeSingle();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(409).json({ error: 'El pedido ya no se puede cancelar' });
  res.json({ message: 'Pedido cancelado' });
}));

// Si llega un JSON mal formado u otro error, respondemos en JSON
app.use((err, _req, res, _next) => {
  res.status(err.status || 500).json({ error: err.status === 400 ? 'JSON inválido' : err.message });
});

app.listen(PORT, () => console.log(`API escuchando en el puerto ${PORT}`));