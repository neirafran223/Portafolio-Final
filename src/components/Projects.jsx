import "./Projects.css";

const projects = [
  {
    num: "01",
    title: "Portafolio Personal",
    desc: "Este mismo sitio. Construido con React + Vite, diseño oscuro con animaciones CSS y despliegue en Vercel.",
    tags: ["React", "Vite", "CSS", "Vercel"],
    status: "En vivo",
    link: "#",
  },
  {
    num: "02",
    title: "Próximamente",
    desc: "Estoy construyendo nuevos proyectos para mostrar mis habilidades en backend, APIs REST y bases de datos.",
    tags: ["Node.js", "Express", "SQL"],
    status: "En desarrollo",
    link: null,
  },
  {
    num: "03",
    title: "Próximamente",
    desc: "Un proyecto Full Stack con autenticación JWT, frontend en React y base de datos PostgreSQL.",
    tags: ["React", "JWT", "PostgreSQL"],
    status: "Planeado",
    link: null,
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <p className="section-label">Proyectos</p>
      <h2 className="section-title">Lo que estoy construyendo</h2>
      <p className="section-subtitle">
        Comenzando mi portafolio con proyectos reales. Cada uno es una oportunidad para aprender y demostrar mis habilidades.
      </p>
      <div className="projects-list">
        {projects.map((p) => (
          <div className="project-card" key={p.num}>
            <div className="project-num">{p.num}</div>
            <div className="project-body">
              <div className="project-header">
                <h3 className="project-title">{p.title}</h3>
                <span className={`project-status status-${p.status === "En vivo" ? "live" : p.status === "En desarrollo" ? "dev" : "plan"}`}>
                  {p.status}
                </span>
              </div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map((t) => <span key={t} className="p-tag">{t}</span>)}
              </div>
            </div>
            {p.link && (
              <a href={p.link} className="project-arrow" aria-label="Ver proyecto">→</a>
            )}
          </div>
        ))}
      </div>
      <div className="projects-cta">
        <p>Sigue mis avances en GitHub</p>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-ghost">
          Ver GitHub →
        </a>
      </div>
    </section>
  );
}