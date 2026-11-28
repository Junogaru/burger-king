// Dos entradas de blog de ejemplo (contenido fijo)
const POSTS = [
  {
    img: '/img/blog-1.jpg',
    title: 'Cómo preparamos nuestra hamburguesa clásica',
    date: '01-Dic-2026',
    comments: 10,
    text: 'Desde la selección de la carne hasta el punto exacto de la parrilla, te contamos el paso a paso detrás de nuestra receta más pedida.',
  },
  {
    img: '/img/blog-2.jpg',
    title: 'Tres combinaciones de snacks que debes probar',
    date: '05-Dic-2026',
    comments: 6,
    text: 'Papas, aros de cebolla y salsas caseras: estas combinaciones van perfecto con tu hamburguesa favorita.',
  },
];

export default function Blog() {
  return (
    <div className="blog" id="blog">
      <div className="container">
        <div className="section-header text-center">
          <p>Blog de comida</p>
          <h2>Lo último de nuestro blog</h2>
        </div>
        <div className="row">
          {POSTS.map((post) => (
            <div className="col-md-6" key={post.title}>
              <div className="blog-item">
                <div className="blog-img">
                  <img src={post.img} alt={post.title} />
                </div>
                <div className="blog-content">
                  <h2 className="blog-title">{post.title}</h2>
                  <div className="blog-meta">
                    <p><i className="far fa-user"></i>Admin</p>
                    <p><i className="far fa-list-alt"></i>Comida</p>
                    <p><i className="far fa-calendar-alt"></i>{post.date}</p>
                    <p><i className="far fa-comments"></i>{post.comments}</p>
                  </div>
                  <div className="blog-text">
                    <p>{post.text}</p>
                    <a className="btn custom-btn" href="#blog">Leer más</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
