import { useState } from 'react';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <div className="row">
              <div className="col-md-6">
                <div className="footer-contact">
                  <h2>Nuestra dirección</h2>
                  <p><i className="fa fa-map-marker-alt"></i>Calle 123, Nueva York, EE. UU.</p>
                  <p><i className="fa fa-phone-alt"></i>+012 345 67890</p>
                  <p><i className="fa fa-envelope"></i>info@example.com</p>
                  <div className="footer-social">
                    <a href="#inicio"><i className="fab fa-twitter"></i></a>
                    <a href="#inicio"><i className="fab fa-facebook-f"></i></a>
                    <a href="#inicio"><i className="fab fa-youtube"></i></a>
                    <a href="#inicio"><i className="fab fa-instagram"></i></a>
                    <a href="#inicio"><i className="fab fa-linkedin-in"></i></a>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="footer-link">
                  <h2>Enlaces rápidos</h2>
                  <a href="#inicio">Términos de uso</a>
                  <a href="#inicio">Política de privacidad</a>
                  <a href="#inicio">Cookies</a>
                  <a href="#contacto">Ayuda</a>
                  <a href="#contacto">Preguntas frecuentes</a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="footer-newsletter">
              <h2>Boletín</h2>
              <p>Suscríbete para recibir promociones y novedades del menú directamente en tu correo.</p>
              <div className="form">
                <input className="form-control" placeholder="Escribe tu correo" />
                <button className="btn custom-btn" onClick={() => setSubscribed(true)}>Suscribirme</button>
              </div>
              {subscribed && <p className="mt-2">¡Gracias por suscribirte!</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="copyright">
        <div className="container">
          <p>Proyecto académico de desarrollo web, todos los derechos reservados.</p>
          <p>Plantilla de <a href="https://htmlcodex.com">HTML Codex</a></p>
        </div>
      </div>
    </div>
  );
}
