import React, { useState, useEffect, useRef } from 'react';
import './Projects.css';
import useInView from '../hooks/useInView';

const projects = [
  {
    id: "shimbaru",
    title: "Shimbaru",
    image: "/Shimbaru.png",
    link: "https://shimbaru-project.vercel.app/",
    description: "Landing page para restaurante de cocina peruana-nikkei, con galería de categorías, menú destacado y reservas vía WhatsApp."
  },
  {
    id: "helptask",
    title: "HelpTask",
    image: "/HelpTask.png",
    link: "https://proyecto-task.vercel.app/",
    description: "Gestor de tareas estilo Kanban con autenticación simulada, tablero interactivo y CRUD local en React."
  },
  {
    id: "filmi",
    title: "Filmi",
    image: "/Filmi.png",
    link: "https://proyecto-filmi.vercel.app/",
    description: "App de música Bollywood en Angular que consume la API de iTunes, con favoritos y cuenta de usuario."
  },
  {
    id: "gamevent",
    title: "Gamevent",
    image: "/gamevent.png",
    link: "https://proyecto-gamevent.vercel.app/",
    description: "Landing page en Astro para empresa de eventos privados, con portafolio de trabajos y contacto por WhatsApp."
  },
  {
    id: "arsenal",
    title: "Landing Page Arsenal",
    image: "/Arsenal.png",
    link: "https://arsenal0311.vercel.app/",
    description: "Proyecto inspirado en un landing page para Arsenal como hincha del club." 
  },
  {
    id: "vcogni",
    title: "V-COGNI",
    image: "/vcogni.png",
    link: "https://vcogni.vercel.app/",
    description: "Sistema que identifica estilos cognitivos (visual/verbal) mediante seguimiento ocular con webcam."
  }
];



const getVisibleCount = () => {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
};

function useVisibleCount() {
  const [count, setCount] = useState(getVisibleCount);
  useEffect(() => {
    const onResize = () => setCount(getVisibleCount());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
}

function ProjectCard({ project, tabIndex }) {
  return (
    <a
      href={project.link}
      className="project-card"
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      draggable={false}
    >
      <div className="project-image-wrapper">
        <img
          src={project.image}
          alt={project.title}
          className="project-image"
          loading="lazy"
          draggable={false}
        />
        <div className="project-overlay">
          <span className="view-project">Ver proyecto →</span>
        </div>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>
    </a>
  );
}

function Projects() {
  const visibleCount = useVisibleCount();
  const maxIndex = projects.length - visibleCount;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView();

  const startX = useRef(null);
  const dragged = useRef(false);

  // Si cambia el tamaño de pantalla, el índice nunca se pasa del límite
  const current = Math.min(index, maxIndex);

  const next = () => setIndex(current >= maxIndex ? 0 : current + 1);
  const prev = () => setIndex(current <= 0 ? maxIndex : current - 1);

  // Avance automático
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return;
    const id = setTimeout(() => {
      setIndex(current >= maxIndex ? 0 : current + 1);
    }, 4000);
    return () => clearTimeout(id);
  }, [current, maxIndex, paused]);

  // Arrastre (touch y mouse)
  const handlePointerDown = (e) => {
    startX.current = e.clientX;
    dragged.current = false;
  };

  const handlePointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 50) {
      dragged.current = true;
      dx < 0 ? next() : prev();
    }
    startX.current = null;
  };

  // Evita abrir el enlace al terminar un arrastre
  const handleClickCapture = (e) => {
    if (dragged.current) {
      e.preventDefault();
      dragged.current = false;
    }
  };

  return (
    <section className="projects-section" id="proyectos">
      <div className="projects-container">
        <h2 className="projects-title">
          Mis <span className="highlight">Proyectos</span>
        </h2>

        <div
          ref={ref}
          className={`carousel-wrapper reveal-on-scroll ${inView ? 'in-view' : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button className="carousel-arrow" onClick={prev} aria-label="Proyecto anterior">
            ‹
          </button>

          <div
            className="carousel-viewport"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => (startX.current = null)}
            onClickCapture={handleClickCapture}
          >
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${current * (100 / visibleCount)}%)` }}
              aria-live="polite"
            >
              {projects.map((project, i) => {
                const visible = i >= current && i < current + visibleCount;
                return (
                  <div
                    key={project.id}
                    className={`carousel-slide ${visible ? 'is-visible' : ''}`}
                    style={{ flex: `0 0 ${100 / visibleCount}%` }}
                    aria-hidden={!visible}
                  >
                    <ProjectCard project={project} tabIndex={visible ? 0 : -1} />
                  </div>
                );
              })}
            </div>
          </div>

          <button className="carousel-arrow" onClick={next} aria-label="Siguiente proyecto">
            ›
          </button>
        </div>

        <div className="carousel-dots">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              key={i}
              className={`carousel-dot ${i === current ? 'active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Ir al grupo ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;