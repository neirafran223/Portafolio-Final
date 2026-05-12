import "./Skills.css";

const skills = [
  { name: "JavaScript", level: 70, icon: "JS" },
  { name: "TypeScript", level: 60, icon: "TS" },
  { name: "Python", level: 65, icon: "PY" },
  { name: "Java", level: 60, icon: "JV" },
  { name: "SQL", level: 65, icon: "SQL" },
  { name: "React", level: 55, icon: "⚛" },
  { name: "Node.js", level: 55, icon: "ND" },
  { name: "Git", level: 65, icon: "GIT" },
];

const tools = [
  "VS Code", "GitHub", "PostgreSQL", "MySQL", "REST APIs",
  "HTML / CSS", "Linux", "Agile / Scrum",
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <p className="section-label">Tecnologías</p>
      <h2 className="section-title">Mi stack técnico</h2>
      <p className="section-subtitle">
        Conocimiento base-avanzado en múltiples lenguajes y herramientas, con enfoque en desarrollo web Full Stack.
      </p>
      <div className="skills-grid">
        {skills.map((s) => (
          <div className="skill-card" key={s.name}>
            <div className="skill-top">
              <span className="skill-icon">{s.icon}</span>
              <span className="skill-name">{s.name}</span>
              <span className="skill-pct">{s.level}%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ width: `${s.level}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="tools-section">
        <p className="tools-label">También trabajo con</p>
        <div className="tools-list">
          {tools.map((t) => (
            <span key={t} className="tool-chip">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}