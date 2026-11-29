// Sin login, ¿cómo sabe la página cuáles pedidos son de cada visitante?
// Al crear un pedido, guardamos su id (un UUID imposible de adivinar) en este navegador.
// Luego le pedimos al backend solo esos pedidos.

const KEY = 'burger-king:mis-pedidos';

export function getOrderIds() {
  try {
    const ids = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

export function saveOrderIds(ids) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* si el navegador no deja guardar, la página igual funciona */
  }
}

export function addOrderId(id) {
  const ids = getOrderIds();
  if (!ids.includes(id)) saveOrderIds([id, ...ids]);
}

export function removeOrderId(id) {
  saveOrderIds(getOrderIds().filter((x) => x !== id));
}
