import { useEffect, useState } from 'react';

// Devuelve cuántos píxeles ha bajado el usuario en la página.
// Lo usan la barra superior (se pega al bajar) y el botón de volver arriba.
export default function useScrollY() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll); // limpieza al desmontar
  }, []);

  return scrollY;
}
