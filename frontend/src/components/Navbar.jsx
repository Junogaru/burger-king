import { useState } from 'react';
import useScrollY from '../hooks/useScrollY';

// Cada enlace apunta al "id" de una sección de la página
const LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#caracteristicas', label: 'Características' },
  { href: '#menu', label: 'Menú' },
  { href: '#equipo', label: 'Equipo' },
  { href: '#reservas', label: 'Reservas' },
  { href: '#blog', label: 'Blog' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // menú desplegado en celular
  const scrollY = useScrollY();

  return (
    // La clase "nav-sticky" (del CSS de la plantilla) se activa al bajar un poco
    <div className={`navbar navbar-expand-lg bg-light navbar-light ${scrollY > 0 ? 'nav-sticky' : ''}`}>
      <div className="container-fluid">
        <a href="#inicio" className="navbar-brand">
          Burger <span>King</span>
        </a>

        <button type="button" className="navbar-toggler" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse justify-content-between ${open ? 'show' : ''}`}>
          <div className="navbar-nav ml-auto">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-item nav-link" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
