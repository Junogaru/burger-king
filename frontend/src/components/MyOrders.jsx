// Estados posibles de un pedido y cómo se muestran
const STATUS = {
  pendiente: { label: 'Pendiente', badge: 'badge-warning' },
  en_preparacion: { label: 'En preparación', badge: 'badge-info' },
  entregado: { label: 'Entregado', badge: 'badge-success' },
};

// Lista los pedidos que hizo este visitante. Solo los "pendientes" se pueden editar o cancelar.
export default function MyOrders({ orders, loading, error, onEdit, onDelete }) {
  return (
    <div className="blog" id="pedidos">
      <div className="container">
        <div className="section-header text-center">
          <p>Seguimiento</p>
          <h2>Mis pedidos</h2>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <p className="text-center">Cargando tus pedidos...</p>}
        {!loading && !error && orders.length === 0 && (
          <p className="text-center">
            Aún no has hecho pedidos. Agrega productos desde el <a href="#menu">menú</a>.
          </p>
        )}

        <div className="row">
          {orders.map((o) => {
            const status = STATUS[o.status] ?? { label: o.status, badge: 'badge-secondary' };
            const editable = o.status === 'pendiente';

            return (
              <div className="col-md-6 mb-4" key={o.id}>
                <div className="card h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="mb-0">Pedido #{o.id.slice(0, 6).toUpperCase()}</h5>
                      <span className={`badge ${status.badge}`}>{status.label}</span>
                    </div>
                    <p className="text-muted small mb-2">
                      {new Date(o.created_at).toLocaleString('es-CO')}
                    </p>

                    <ul className="list-unstyled mb-2">
                      {o.items.map((i) => (
                        <li key={i.product_id}>
                          {i.quantity} × {i.name} <span className="text-muted">(${(i.price * i.quantity).toFixed(2)})</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mb-1"><strong>Total: ${Number(o.total).toFixed(2)}</strong></p>
                    <p className="mb-1 small"><i className="fa fa-map-marker-alt mr-1"></i>{o.address}</p>
                    <p className="mb-1 small"><i className="fa fa-user mr-1"></i>{o.customer_name} · {o.phone}</p>
                    {o.notes && <p className="mb-1 small"><i className="far fa-sticky-note mr-1"></i>{o.notes}</p>}
                  </div>

                  <div className="card-footer">
                    {editable ? (
                      <>
                        <button type="button" className="btn btn-sm btn-outline-secondary mr-2" onClick={() => onEdit(o)}>
                          Editar
                        </button>
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onDelete(o)}>
                          Cancelar pedido
                        </button>
                      </>
                    ) : (
                      <span className="text-muted small">Este pedido ya no se puede modificar.</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
