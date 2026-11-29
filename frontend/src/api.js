// Aquí vive TODA la comunicación con el backend.
// Los componentes no usan fetch directamente: llaman a estas funciones.

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

// Función base: hace la petición, lee la respuesta y lanza un error si algo falla
async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Error en el servidor');
  return data;
}

// Menú: solo lectura
export const getProducts = () => request('/products');

// CRUD de pedidos
export const createOrder = (order) => request('/orders', { method: 'POST', body: order });          // CREATE
export const getOrders = (ids) => request(`/orders?ids=${ids.join(',')}`);                          // READ
export const updateOrder = (id, order) => request(`/orders/${id}`, { method: 'PUT', body: order }); // UPDATE
export const deleteOrder = (id) => request(`/orders/${id}`, { method: 'DELETE' });                  // DELETE
