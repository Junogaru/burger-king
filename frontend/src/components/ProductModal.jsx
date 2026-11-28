import { useState } from 'react';
import { CATEGORIES } from './MenuSection';

// Formulario en modal. Sirve para CREAR (product = null) y para EDITAR (product = el producto).
export default function ProductModal({ product, onSave, onClose }) {
  const isEditing = Boolean(product);

  // Estado del formulario: si editamos, arranca con los datos del producto
  const [form, setForm] = useState({
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product?.price ?? '',
    category: product?.category ?? 'burgers',
    image_url: product?.image_url ?? '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Un solo manejador para todos los campos: usa el atributo "name" del input
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSave(form); // App.jsx decide si es crear o editar
    } catch (err) {
      setError(err.message); // por ejemplo: el error de validación del backend
      setSaving(false);
    }
  }

  return (
    <>
      <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <form className="modal-content" onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title">{isEditing ? 'Editar producto' : 'Nuevo producto'}</h5>
              <button type="button" className="close" onClick={onClose} aria-label="Cerrar">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>

            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="form-group">
                <label htmlFor="name">Nombre</label>
                <input id="name" name="name" className="form-control" value={form.name}
                  onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="description">Descripción</label>
                <textarea id="description" name="description" className="form-control" rows="2"
                  value={form.description} onChange={handleChange} />
              </div>

              <div className="form-row">
                <div className="form-group col-6">
                  <label htmlFor="price">Precio</label>
                  <input id="price" name="price" type="number" step="0.01" min="0"
                    className="form-control" value={form.price} onChange={handleChange} required />
                </div>
                <div className="form-group col-6">
                  <label htmlFor="category">Categoría</label>
                  <select id="category" name="category" className="form-control"
                    value={form.category} onChange={handleChange}>
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="image_url">Imagen (ruta o URL)</label>
                <input id="image_url" name="image_url" className="form-control"
                  placeholder="img/menu-burger.jpg" value={form.image_url} onChange={handleChange} />
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
              <button type="submit" className="btn custom-btn" disabled={saving}>
                {saving ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Fondo oscuro detrás del modal */}
      <div className="modal-backdrop fade show" />
    </>
  );
}
