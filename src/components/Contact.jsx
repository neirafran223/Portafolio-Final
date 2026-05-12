import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "neirafran23@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section contact" id="contact">
      <div className="contact-inner">
        <p className="section-label">Contacto</p>
        <h2 className="contact-title">¿Tienes un proyecto<br />en mente?</h2>
        <p className="contact-text">
          Estoy buscando mi primera experiencia profesional. Si buscas un desarrollador
          comprometido y con ganas de aprender, conversemos.
        </p>
        <button className="email-btn" onClick={copyEmail}>
          <span>{email}</span>
          <span className="copy-badge">{copied ? "¡Copiado!" : "Copiar"}</span>
        </button>
        <div className="social-links">
          <a href="https://github.com/neirafran223" target="_blank" rel="noreferrer" className="social-link">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}