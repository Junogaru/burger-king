import { useState } from 'react';

// Categorías: "value" es lo que se guarda en la base de datos, "label" lo que ve el usuario
const CATEGORIES = [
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

// El menú es SOLO LECTURA: el cliente ve los productos y los agrega a su pedido.
// Los productos se administran directamente en la base de datos (Supabase).
export default function MenuSection({ products, loading, error, onAdd }) {
  const [active, setActive] = useState('burgers');

  const current = CATEGORIES.find((c) => c.value === active);
  const visible = products.filter((p) => p.category === active);

  return (
    <div className="menu" id="menu">
      <div className="container">
        <div className="section-header text-center">
          <p>Nuestro menú</p>
          <h2>Delicioso menú</h2>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="menu-tab">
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
              {!loading && !error && visible.length === 0 && (
                <p className="text-center">No hay productos en esta categoría.</p>
              )}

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
                    <button type="button" className="btn btn-sm custom-btn" onClick={() => onAdd(p)}>
                      <i className="fa fa-plus mr-1"></i> Agregar al pedido
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="col-lg-5 d-none d-lg-block">
              <img src={current.sideImage} alt={current.label} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
