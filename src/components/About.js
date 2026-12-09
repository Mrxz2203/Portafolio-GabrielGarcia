// src/components/About.js
import React from 'react';
import { Laptop, Palette, Coffee, Smartphone, Rocket } from 'lucide-react';
import useInView from '../hooks/useInView';
import './About.css';

function About() {
  const [ref, inView] = useInView();

  const goToSkills = () =>
    document.getElementById('habilidades')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="about-section" id="acerca">
      <div
        ref={ref}
        className={`about-container reveal-on-scroll ${inView ? 'in-view' : ''}`}
      >
        <div className="about-content">
          <h2 className="about-title">
            Acerca de <span className="highlight">mí</span>
          </h2>

          <div className="about-text">
            <p>
              Bachiller en Ingeniería de Sistemas e Información por la Universidad
              Peruana de Ciencias Aplicadas, con un perfil que combina desarrollo
              fullstack, calidad de software y análisis de datos.
            </p>
            <p>
              Desarrollo aplicaciones web y móviles, y automatizo procesos y flujos
              de datos (ETL) con n8n, Python y SQL. Me interesa que lo que construyo
              funcione bien y sea fácil de mantener.
            </p>
            <p>
              Asimismo, cuento como experiencia de liderar proyectos de sistemas webs y 
              o de gestion de proyectos en equipos. Busco un entorno dinámico donde seguir
              creciendo profesionalmente.
            </p>
          </div>
        </div>

        <div className="about-illustration">
          <div className="illustration-wrapper">
            <img
              src="/Desarrollador.png"
              alt="Ilustración de un desarrollador trabajando frente a su computadora"
              className="developer-img"
              width="450"
              height="450"
              loading="lazy"
            />
          </div>

          <div className="floating-icons" aria-hidden="true">
            <Laptop className="icon icon-1" />
            <Palette className="icon icon-2" />
            <Coffee className="icon icon-3" />
            <Smartphone className="icon icon-4" />
            <Rocket className="icon icon-5" />
          </div>
        </div>
      </div>

      <button
        className="scroll-button-down"
        onClick={goToSkills}
        aria-label="Ir a la sección de habilidades"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M12 5v14M19 12l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </section>
  );
}

export default About;