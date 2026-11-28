import { useState } from 'react';

// Formulario de reservas. Es visual: confirma en pantalla pero no guarda nada en la base de datos.
export default function Booking() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset(); // limpia el formulario
  }

  return (
    <div className="booking" id="reservas">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="booking-content">
              <div className="section-header">
                <p>Reserva tu mesa</p>
                <h2>Reserva para cenas privadas y celebraciones</h2>
              </div>
              <div className="about-text">
                <p>
                  Celebra cumpleaños, reuniones de amigos o encuentros de trabajo en un ambiente
                  cómodo, con atención personalizada y todo el sabor de nuestra parrilla.
                </p>
                <p>
                  Llena el formulario con la fecha, la hora y el número de invitados, y nuestro
                  equipo te confirmará la reserva lo más pronto posible.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="booking-form">
              {sent && (
                <div className="alert alert-success">¡Reserva recibida! Te contactaremos pronto.</div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="control-group">
                  <div className="input-group">
                    <input type="text" className="form-control" placeholder="Nombre" required />
                    <div className="input-group-append">
                      <div className="input-group-text"><i className="far fa-user"></i></div>
                    </div>
                  </div>
                </div>
                <div className="control-group">
                  <div className="input-group">
                    <input type="email" className="form-control" placeholder="Correo" required />
                    <div className="input-group-append">
                      <div className="input-group-text"><i className="far fa-envelope"></i></div>
                    </div>
                  </div>
                </div>
                <div className="control-group">
                  <div className="input-group">
                    <input type="tel" className="form-control" placeholder="Celular" required />
                    <div className="input-group-append">
                      <div className="input-group-text"><i className="fa fa-mobile-alt"></i></div>
                    </div>
                  </div>
                </div>
                <div className="control-group">
                  <div className="input-group">
                    <input type="date" className="form-control" required />
                    <div className="input-group-append">
                      <div className="input-group-text"><i className="far fa-calendar-alt"></i></div>
                    </div>
                  </div>
                </div>
                <div className="control-group">
                  <div className="input-group">
                    <input type="time" className="form-control" required />
                    <div className="input-group-append">
                      <div className="input-group-text"><i className="far fa-clock"></i></div>
                    </div>
                  </div>
                </div>
                <div className="control-group">
                  <div className="input-group">
                    <select className="custom-select form-control" defaultValue="" required>
                      <option value="" disabled>Invitados</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'invitado' : 'invitados'}</option>
                      ))}
                    </select>
                    <div className="input-group-append">
                      <div className="input-group-text"><i className="fa fa-chevron-down"></i></div>
                    </div>
                  </div>
                </div>
                <div>
                  <button className="btn custom-btn" type="submit">Reservar ahora</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
