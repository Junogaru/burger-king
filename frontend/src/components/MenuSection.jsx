import { useState } from 'react';

// Categorías: "value" es lo que se guarda en la base de datos, "label" lo que ve el usuario
export const CATEGORIES = [
  { value: 'burgers', label: 'Hamburguesas', sideImage: '/img/menu-burger-img.jpg' },
  { value: 'snacks', label: 'Snacks', sideImage: '/img/menu-snack-img.jpg' },
  { value: 'beverages', label: 'Bebidas', sideImage: '/img/menu-beverage-img.jpg' },
];

// Las imágenes guardadas son rutas como "img/menu-burger.jpg"; les agregamos "/" si falta
function resolveImage(url) {
  if (!url) return '/img/menu-burger.jpg';
  if (url.startsWith('http') || url.startsWith('/')) return url;
  return `/${url}`;
}

// Esta sección es la que tiene el CRUD: lista los productos y muestra los botones de crear, editar y eliminar
export default function MenuSection({ products, loading, error, onNew, onEdit, onDelete }) {
  // Categoría seleccionada en las pestañas
  const [active, setActive] = useState('burgers');

  const current = CATEGORIES.find((c) => c.value === active);
  // Mostramos solo los productos de la categoría activa
  const visible = products.filter((p) => p.category === active);

  return (
    <div className="menu" id="menu">
      <div className="container">
        <div className="section-header text-center">
          <p>Nuestro menú</p>
          <h2>Delicioso menú</h2>
        </div>

        <div className="text-center mb-4">
          <button type="button" className="btn custom-btn" onClick={onNew}>
            + Nuevo producto
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="menu-tab">
          {/* Pestañas */}
          <ul className="nav nav-pills justify-content-center mb-4">
            {CATEGORIES.map((c) => (
              <li className="nav-item" key={c.value}>
                <button
                  type="button"
                  className={`nav-link ${active === c.value ? 'active' : ''}`}
                  onClick={() => setActive(c.value)}
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="row">
            <div className="col-lg-7 col-md-12">
              {loading && <p className="text-center">Cargando menú...</p>}

              {!loading && visible.length === 0 && (
                <p className="text-center">No hay productos en esta categoría.</p>
              )}

              {/* Una tarjeta por producto */}
              {visible.map((p) => (
                <div className="menu-item" key={p.id}>
                  <div className="menu-img">
                    <img src={resolveImage(p.image_url)} alt={p.name} />
                  </div>
                  <div className="menu-text">
                    <h3>
                      <span>{p.name}</span> <strong>${Number(p.price).toFixed(2)}</strong>
                    </h3>
                    <p>{p.description}</p>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary mr-2"
                      onClick={() => onEdit(p)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(p)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Imagen decorativa al lado, solo en pantallas grandes */}
            <div className="col-lg-5 d-none d-lg-block">
              <img src={current.sideImage} alt={current.label} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
