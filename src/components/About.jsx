import "./About.css";

const stats = [
  { num: "5+", label: "Años estudiando" },
  { num: "10+", label: "Tecnologías" },
  { num: "2025", label: "Titulación" },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="about-grid">
        <div className="about-left">
          <p className="section-label">Sobre mí</p>
          <h2 className="section-title">Código, café<br />y curiosidad.</h2>
          <p className="about-text">
            Soy Francisco Nicolás Neira Tapia, estudiante de último año de Ingeniería
            Informática. Me apasiona construir productos digitales que sean tanto funcionales
            como visualmente atractivos.
          </p>
          <p className="about-text">
            Mi enfoque está en el desarrollo web Full Stack — desde crear APIs robustas
            en el backend hasta interfaces modernas en el frontend. Aprendo rápido,
            trabajo en equipo y disfruto resolver problemas complejos con código limpio.
          </p>
          <a href="#contact" className="btn-primary" style={{ display: "inline-block", marginTop: "1.5rem" }}>
            Descargar CV
          </a>
        </div>
        <div className="about-right">
          <div className="about-card">
            <div className="about-avatar">FN</div>
            <div className="about-stats">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <span className="stat-num">{s.num}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
            <div className="about-tags">
              <span className="tag">Ingeniería Informática</span>
              <span className="tag">Full Stack</span>
              <span className="tag">La Calera, CL</span>
              <span className="tag">Disponible</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}