// Seis características con ícono (las clases "flaticon-..." vienen de lib/flaticon)
const FEATURES = [
  { icon: 'flaticon-cooking', title: 'Los mejores chefs', text: 'Cocineros con experiencia que cuidan cada detalle de tu orden.' },
  { icon: 'flaticon-vegetable', title: 'Ingredientes naturales', text: 'Productos frescos, seleccionados todos los días.' },
  { icon: 'flaticon-medal', title: 'Productos de calidad', text: 'Recetas probadas que mantienen el mismo sabor en cada visita.' },
  { icon: 'flaticon-meat', title: 'Vegetales y carne frescos', text: 'Carne de res y vegetales frescos en cada hamburguesa.' },
  { icon: 'flaticon-courier', title: 'Entrega a domicilio', text: 'Llevamos tu pedido hasta la puerta de tu casa, rápido y caliente.' },
  { icon: 'flaticon-fruits-and-vegetables', title: 'Carne magra, poca grasa', text: 'Opciones más livianas sin perder el sabor de la parrilla.' },
];

export default function Features() {
  return (
    <div className="feature" id="caracteristicas">
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <div className="section-header">
              <p>Por qué elegirnos</p>
              <h2>Nuestras características</h2>
            </div>
            <div className="feature-text">
              <div className="feature-img">
                <div className="row">
                  <div className="col-6"><img src="/img/feature-1.jpg" alt="Plato 1" /></div>
                  <div className="col-6"><img src="/img/feature-2.jpg" alt="Plato 2" /></div>
                  <div className="col-6"><img src="/img/feature-3.jpg" alt="Plato 3" /></div>
                  <div className="col-6"><img src="/img/feature-4.jpg" alt="Plato 4" /></div>
                </div>
              </div>
              <p>
                Nos importa lo que llega a tu mesa. Por eso cuidamos la calidad de cada ingrediente
                y la atención en cada paso, desde la cocina hasta tu primer bocado.
              </p>
              <a className="btn custom-btn" href="#reservas">Reservar mesa</a>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="row">
              {/* Se genera una tarjeta por cada elemento del arreglo FEATURES */}
              {FEATURES.map((f) => (
                <div className="col-sm-6" key={f.title}>
                  <div className="feature-item">
                    <i className={f.icon}></i>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
