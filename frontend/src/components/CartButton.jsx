// Botón flotante con el resumen del carrito. Solo aparece si hay productos agregados.
export default function CartButton({ items, onOpen }) {
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  if (count === 0) return null;

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <button
      type="button"
      className="btn custom-btn"
      style={{ position: 'fixed', left: 15, bottom: 15, zIndex: 10 }}
      onClick={onOpen}
    >
      <i className="fa fa-shopping-cart mr-2"></i>
      Mi pedido ({count}) · ${total.toFixed(2)}
    </button>
  );
}
