import { useEffect, useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const blobRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (!blobRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      blobRef.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-blob" ref={blobRef} />
      <div className="hero-content">
        <div className="hero-badge">Disponible para trabajar · La Calera, Chile</div>
        <h1 className="hero-name">
          Francisco<br />
          <span className="hero-name-accent">Nicolás</span> Neira
        </h1>
        <p className="hero-role">Desarrollador Full Stack</p>
        <p className="hero-desc">
          Estudiante de último año de Ingeniería Informática, apasionado por construir
          soluciones web modernas desde el frontend hasta el backend.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">Ver proyectos</a>
          <a href="#contact" className="btn-ghost">Contáctame</a>
        </div>
        <div className="hero-scroll">
          <span>scroll</span>
          <div className="scroll-line" />
        </div>
      </div>
      <div className="hero-grid" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="grid-cell" />
        ))}
      </div>
    </section>
  );
}