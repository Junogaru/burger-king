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

const CATEGORIES = ['burgers', 'snacks', 'beverages'];

// Valida y limpia los datos que llegan del formulario antes de tocar la BD
function validateProduct(body) {
  const name = String(body.name ?? '').trim();
  const price = Number(body.price);
  const category = body.category;

  if (!name) return { error: 'El nombre es obligatorio' };
  if (!Number.isFinite(price) || price < 0) return { error: 'El precio debe ser un número mayor o igual a 0' };
  if (!CATEGORIES.includes(category)) return { error: 'Categoría inválida' };

  return {
    data: {
      name,
      description: String(body.description ?? '').trim(),
      price,
      category,
      image_url: String(body.image_url ?? '').trim() || null,
    },
  };
}

// Para comprobar rápido que el servidor está vivo (útil en Render)
app.get('/', (_req, res) => res.json({ ok: true, message: 'API Burger King funcionando' }));

// READ (todos)
app.get('/api/products', async (_req, res) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id', { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// READ (uno)
app.get('/api/products/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', req.params.id)
    .maybeSingle();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(data);
});

// CREATE
app.post('/api/products', async (req, res) => {
  const { data: product, error: validationError } = validateProduct(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  const { data, error } = await supabase.from('products').insert(product).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// UPDATE
app.put('/api/products/:id', async (req, res) => {
  const { data: product, error: validationError } = validateProduct(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  const { data, error } = await supabase
    .from('products')
    .update(product)
    .eq('id', req.params.id)
    .select()
    .maybeSingle();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(data);
});

// DELETE
app.delete('/api/products/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('products')
    .delete()
    .eq('id', req.params.id)
    .select()
    .maybeSingle();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json({ message: 'Producto eliminado' });
});

app.listen(PORT, () => console.log(`API escuchando en el puerto ${PORT}`));
