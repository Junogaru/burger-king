// Aquí vive TODA la comunicación con el backend.
// Los componentes no usan fetch directamente: llaman a estas funciones.

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

// Función base: hace la petición, lee la respuesta y lanza un error si algo falla
async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${API_URL}/api/products${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Error en el servidor');
  return data;
}

// Las 4 operaciones del CRUD
export const getProducts = () => request('');                                   // READ
export const createProduct = (product) => request('', { method: 'POST', body: product });           // CREATE
export const updateProduct = (id, product) => request(`/${id}`, { method: 'PUT', body: product });  // UPDATE
export const deleteProduct = (id) => request(`/${id}`, { method: 'DELETE' });                       // DELETE
