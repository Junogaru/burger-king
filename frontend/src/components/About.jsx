// Sección "Nosotros": imagen a la izquierda y texto a la derecha
export default function About() {
  return (
    <div className="about" id="nosotros">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about-img">
              <img src="/img/about.jpg" alt="Nuestro restaurante" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-content">
              <div className="section-header">
                <p>Nosotros</p>
                <h2>Cocinando desde 1990</h2>
              </div>
              <div className="about-text">
                <p>
                  Empezamos como un pequeño local con una idea sencilla: preparar hamburguesas
                  jugosas, con ingredientes frescos y mucho sabor. Hoy seguimos cocinando con la
                  misma pasión de siempre.
                </p>
                <p>
                  Cada receta se prepara al momento, con carne seleccionada, vegetales frescos y
                  salsas hechas en casa. Queremos que cada visita se sienta como una pequeña
                  celebración, ya sea que comas con nosotros o pidas a domicilio.
                </p>
                <a className="btn custom-btn" href="#reservas">Reservar mesa</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
