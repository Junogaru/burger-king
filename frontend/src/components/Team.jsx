// Equipo de chefs. Para poner a tu grupo, cambia los nombres y los cargos aquí.
const TEAM = [
  { img: '/img/team-1.jpg', name: 'Adam Phillips', role: 'CEO y cofundador' },
  { img: '/img/team-2.jpg', name: 'Dylan Adams', role: 'Chef principal' },
  { img: '/img/team-3.jpg', name: 'Jhon Doe', role: 'Chef principal' },
  { img: '/img/team-4.jpg', name: 'Josh Dunn', role: 'Chef principal' },
];

export default function Team() {
  return (
    <div className="team" id="equipo">
      <div className="container">
        <div className="section-header text-center">
          <p>Nuestro equipo</p>
          <h2>Nuestros chefs</h2>
        </div>
        <div className="row">
          {TEAM.map((member) => (
            <div className="col-lg-3 col-md-6" key={member.name}>
              <div className="team-item">
                <div className="team-img">
                  <img src={member.img} alt={member.name} />
                  <div className="team-social">
                    <a href="#equipo"><i className="fab fa-twitter"></i></a>
                    <a href="#equipo"><i className="fab fa-facebook-f"></i></a>
                    <a href="#equipo"><i className="fab fa-linkedin-in"></i></a>
                    <a href="#equipo"><i className="fab fa-instagram"></i></a>
                  </div>
                </div>
                <div className="team-text">
                  <h2>{member.name}</h2>
                  <p>{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
