import useScrollY from '../hooks/useScrollY';

// Botón flotante para volver arriba: solo aparece después de bajar un poco
export default function BackToTop() {
  const scrollY = useScrollY();
  return (
    <a href="#inicio" className="back-to-top" style={{ display: scrollY > 200 ? 'block' : 'none' }}>
      <i className="fa fa-chevron-up"></i>
    </a>
  );
}
