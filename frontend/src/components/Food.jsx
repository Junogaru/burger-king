// Tres tarjetas con las categorías principales del menú
const ITEMS = [
  { icon: 'flaticon-burger', title: 'Hamburguesas', text: 'Carne jugosa, pan suave y los toppings que más te gustan, desde las clásicas hasta las dobles.' },
  { icon: 'flaticon-snack', title: 'Snacks', text: 'Papas, aros de cebolla y acompañamientos crocantes para compartir o disfrutar solo.' },
  { icon: 'flaticon-cocktail', title: 'Bebidas', text: 'Limonadas, gaseosas y bebidas frías para acompañar tu comida.' },
];

export default function Food() {
  return (
    <div className="food">
      <div className="container">
        <div className="row align-items-center">
          {ITEMS.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div className="food-item">
                <i className={item.icon}></i>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <a href="#menu">Ver menú</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
