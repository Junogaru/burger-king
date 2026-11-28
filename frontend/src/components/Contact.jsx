import { useState } from 'react';

// Contacto: datos, mapa y formulario. El formulario confirma en pantalla pero no envía el mensaje a ningún lado.
export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  }

  return (
    <div className="contact" id="contacto">
      <div className="container">
        <div className="section-header text-center">
          <p>Contáctanos</p>
          <h2>Escríbenos para cualquier consulta</h2>
        </div>

        <div className="row align-items-center contact-information">
          <div className="col-md-6 col-lg-3">
            <div className="contact-info">
              <div className="contact-icon"><i className="fa fa-map-marker-alt"></i></div>
              <div className="contact-text">
                <h3>Dirección</h3>
                <p>Calle 123, Nueva York, EE. UU.</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="contact-info">
              <div className="contact-icon"><i className="fa fa-phone-alt"></i></div>
              <div className="contact-text">
                <h3>Llámanos</h3>
                <p>+012 345 6789</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="contact-info">
              <div className="contact-icon"><i className="fa fa-envelope"></i></div>
              <div className="contact-text">
                <h3>Escríbenos</h3>
                <p>info@example.com</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="contact-info">
              <div className="contact-icon"><i className="fa fa-share"></i></div>
              <div className="contact-text">
                <h3>Síguenos</h3>
                <div className="contact-social">
                  <a href="#contacto"><i className="fab fa-twitter"></i></a>
                  <a href="#contacto"><i className="fab fa-facebook-f"></i></a>
                  <a href="#contacto"><i className="fab fa-youtube"></i></a>
                  <a href="#contacto"><i className="fab fa-instagram"></i></a>
                  <a href="#contacto"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row contact-form">
          <div className="col-md-6">
            <iframe
              title="Mapa"
              src="https://www.google.com/maps?q=New+York&output=embed"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
          <div className="col-md-6">
            {sent && <div className="alert alert-success">¡Mensaje enviado! Te responderemos pronto.</div>}
            <form onSubmit={handleSubmit}>
              <div className="control-group">
                <input type="text" className="form-control" placeholder="Tu nombre" required />
              </div>
              <div className="control-group">
                <input type="email" className="form-control" placeholder="Tu correo" required />
              </div>
              <div className="control-group">
                <input type="text" className="form-control" placeholder="Asunto" required />
              </div>
              <div className="control-group">
                <textarea className="form-control" placeholder="Mensaje" required />
              </div>
              <div>
                <button className="btn custom-btn" type="submit">Enviar mensaje</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
