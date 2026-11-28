import { useEffect, useState } from 'react';

const TESTIMONIALS = [
  { img: '/img/testimonial-1.jpg', name: 'María Gómez', job: 'Diseñadora', text: 'La mejor hamburguesa que he probado. La carne llega jugosa y el pan siempre fresco.' },
  { img: '/img/testimonial-2.jpg', name: 'Carlos Pérez', job: 'Ingeniero', text: 'Pedí a domicilio y llegó caliente y rápido. Ya es mi lugar favorito para los viernes.' },
  { img: '/img/testimonial-3.jpg', name: 'Laura Ríos', job: 'Estudiante', text: 'Las papas y la limonada son increíbles. Muy buena atención y buen ambiente.' },
  { img: '/img/testimonial-4.jpg', name: 'Andrés Mora', job: 'Contador', text: 'Celebramos un cumpleaños aquí y todo salió perfecto. Totalmente recomendado.' },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Pasa al siguiente comentario cada 5 segundos
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <div className="testimonial">
      <div className="container">
        <div className="testimonials-carousel mx-auto" style={{ maxWidth: 600 }}>
          <div className="testimonial-item">
            <div className="testimonial-img">
              <img src={t.img} alt={t.name} />
            </div>
            <p>{t.text}</p>
            <h2>{t.name}</h2>
            <h3>{t.job}</h3>
          </div>

          {/* Puntos para cambiar de comentario a mano */}
          <div className="owl-dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Comentario ${i + 1}`}
                className={`owl-dot ${i === index ? 'active' : ''}`}
                style={{ border: 0, padding: 0 }}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
