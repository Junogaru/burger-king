import { useEffect, useState } from 'react';

// Cada diapositiva: el título se parte en tres para poder resaltar una palabra en naranja
const SLIDES = [
  {
    img: '/img/carousel-1.jpg',
    before: 'Ingredientes de',
    highlight: 'primera',
    after: 'calidad',
    text: 'Seleccionamos cada ingrediente para que cada mordida tenga el mejor sabor, desde la carne a la parrilla hasta el pan recién horneado.',
  },
  {
    img: '/img/carousel-2.jpg',
    before: 'Los',
    highlight: 'mejores',
    after: 'chefs',
    text: 'Nuestro equipo de cocina prepara cada hamburguesa al momento, con recetas que combinan tradición y creatividad.',
  },
  {
    img: '/img/carousel-3.jpg',
    before: 'Entrega',
    highlight: 'rápida',
    after: 'a domicilio',
    text: 'Pide desde tu casa y recibe tu orden caliente y a tiempo, sin esperas largas.',
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0); // diapositiva actual

  // Cambia de diapositiva cada 5 segundos
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[index];

  return (
    <div className="carousel" id="inicio">
      <div className="container-fluid">
        {/* "key" hace que React vuelva a crear el bloque y se repita la animación */}
        <div className="carousel-item active" key={index}>
          <div className="carousel-img">
            <img src={slide.img} alt={slide.highlight} />
          </div>
          <div className="carousel-text animated fadeIn">
            <h1>
              {slide.before} <span>{slide.highlight}</span> {slide.after}
            </h1>
            <p>{slide.text}</p>
            <div className="carousel-btn">
              <a className="btn custom-btn" href="#menu">Ver menú</a>
              <a className="btn custom-btn" href="#reservas">Reservar mesa</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
