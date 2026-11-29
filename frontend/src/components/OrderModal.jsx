import { useState } from 'react';

const MAX_QTY = 20;

// Ventana para CREAR un pedido (viene del carrito) o EDITAR uno existente.
// Tiene su propio borrador: si el usuario cancela, no se pierde nada de lo ya guardado.
export default function OrderModal({ title, submitLabel, initialItems, initialForm, onSave, onClose }) {
  const [items, setItems] = useState(initialItems);
  const [form, setForm] = useState({
    customer_name: initialForm?.customer_name ?? '',
    phone: initialForm?.phone ?? '',
    address: initialForm?.address ?? '',
    notes: initialForm?.notes ?? '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Suma o resta 1 a la cantidad de un producto (entre 1 y MAX_QTY)
  function changeQuantity(productId, delta) {
    setItems(items.map((i) =>
      i.product_id === productId
        ? { ...i, quantity: Math.min(MAX_QTY, Math.max(1, i.quantity + delta)) }
        : i
    ));
  }

  function removeItem(productId) {
    setItems(items.filter((i) => i.product_id !== productId));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      // Mandamos solo el id y la cantidad: el precio lo calcula el backend
      await onSave({
        ...form,
        items: items.map((i) => ({ product_id: i.product_id, quantity: i.quantity })),
      });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <>
      <div className="modal fade show" style={{ display: 'block', overflowY: 'auto' }} tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <form className="modal-content" onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title">{title}</h5>
              <button type="button" className="close" onClick={onClose} aria-label="Cerrar">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>

            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}

              {/* Productos del pedido */}
              {items.length === 0 ? (
                <p className="text-center text-muted">Tu pedido está vacío.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-sm align-middle">
                    <tbody>
                      {items.map((i) => (
                        <tr key={i.product_id}>
                          <td>{i.name}</td>
                          <td className="text-nowrap">
                            <button type="button" className="btn btn-sm btn-outline-secondary"
                              onClick={() => changeQuantity(i.product_id, -1)}>−</button>
                            <span className="mx-2">{i.quantity}</span>
                            <button type="button" className="btn btn-sm btn-outline-secondary"
                              onClick={() => changeQuantity(i.product_id, 1)}>+</button>
                          </td>
                          <td className="text-right">${(i.price * i.quantity).toFixed(2)}</td>
                          <td className="text-right">
                            <button type="button" className="btn btn-sm btn-outline-danger"
                              onClick={() => removeItem(i.product_id)} aria-label="Quitar">
                              <i className="fa fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-right mb-3">
                    <strong>Total estimado: ${total.toFixed(2)}</strong>
                  </p>
                </div>
              )}

              {/* Datos de entrega */}
              <div className="form-row">
                <div className="form-group col-md-6">
                  <label htmlFor="customer_name">Nombre</label>
                  <input id="customer_name" name="customer_name" className="form-control"
                    value={form.customer_name} onChange={handleChange} required />
                </div>
                <div className="form-group col-md-6">
                  <label htmlFor="phone">Celular</label>
                  <input id="phone" name="phone" type="tel" className="form-control"
                    value={form.phone} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="address">Dirección de entrega</label>
                <input id="address" name="address" className="form-control"
                  value={form.address} onChange={handleChange} required />
              </div>
              <div className="form-group mb-0">
                <label htmlFor="notes">Notas (opcional)</label>
                <textarea id="notes" name="notes" className="form-control" rows="2"
                  placeholder="Sin cebolla, timbre dañado..." value={form.notes} onChange={handleChange} />
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
              <button type="submit" className="btn custom-btn" disabled={saving || items.length === 0}>
                {saving ? 'Guardando...' : submitLabel}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}
