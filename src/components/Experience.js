// src/components/Experience.js
import React from 'react';
import useInView from '../hooks/useInView';
import './Experience.css';

function ExpCard({ exp, index }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`exp-card reveal-on-scroll ${inView ? 'in-view' : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      {/* Izquierda: texto */}
      <div className="exp-card-left">
        <div>
          <div className="exp-card-header">
            <div className="exp-company-info">
              <div className="exp-logo">{exp.logo}</div>
              <div>
                <div className="exp-company-name">{exp.company}</div>
                <div className="exp-role">{exp.role}</div>
              </div>
            </div>
            <span className="exp-badge">{exp.badge}</span>
          </div>

          <div className="exp-duration">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            {exp.duration}
          </div>

          <p className="exp-description">{exp.description}</p>
        </div>

        <div className="exp-tags">
          {exp.tags.map((tag, i) => (
            <span key={i} className="exp-tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* Derecha: imagen grande */}
      <div className="exp-image-wrapper">
        <img
          src={exp.image}
          alt={`Constancia ${exp.company}`}
          className="exp-image"
        />
        <div className="exp-image-overlay" />
      </div>
    </div>
  );
}

function Experience() {
  const experiences = [
    {
      company: "GM Ingenieros y Consultores S.A.C.",
      role: "Practicante Pre Profesional de Ingeniería de Sistemas",
      logo: <img src="/Logo.png" alt="GM Ingenieros y Consultores" style={{ width: '2rem', height: '2rem', objectFit: 'contain' }} />,
      badge: "Híbrida",
      duration: "3 meses  •  Mar 2025 – Jun 2025",
      image: "/Constancia.png",
    description:
  "Durante mis labores aporté como desarrollador web en estilos, mejoras de usabilidad y funciones de los proyectos Cajabanco y la web principal de la empresa. Utilicé JavaScript para el backend, Angular para el frontend y SQL para la base de datos, con consultas simples para ordenar registros y revisar el historial de ejecuciones.\n" +
  "Asimismo, apoyé en el soporte de instalación y capacitación en el uso de programas mediante AnyDesk en las máquinas de los compañeros del área.\n" +
  "Además, apliqué scripts de Apps Script que ayudaban en la lectura de documentos, registros y pagos de la empresa en hojas de cálculo, como proceso automatizado de revisión de actividades.",
tags: ["Angular", "JavaScript", "SQL", "Apps Script", "Google Sheets", "AnyDesk"],
    },
    {
      company: "Devdatep Consulting E.I.R.L",
      role: "Practicante Pre Profesional Frontend Junior",
      logo: <img src="/Devlogo.png" alt="Devdatep Consulting" style={{ width: '2rem', height: '2rem', objectFit: 'contain' }} />,
      badge: "Virtual",
      duration: "3 meses   •  Mar 2026 – Jun 2026",
      image: "/DevCertificado.jpg",
      description:
  "Desempeñé labores como practicante desarrollador frontend utilizando React para trabajar los estilos, la usabilidad, los dashboards y las secciones de registros, asistencia y perfil de cada practicante en el sistema web de la empresa.\n" +
  "Implementé el consumo de APIs en React usando los hooks useState y useEffect, junto con Zod para validar los datos, en las secciones de filtros, historial de entrevistas, contactos de postulantes y áreas del sistema web.\n" +
  "Asimismo, en funciones de analista QA, verifiqué el correcto funcionamiento de las rutas y secciones creadas para cada área, comprobando que la plataforma fuera fácil de usar para los practicantes. También documenté cada cambio realizado, detallando las mejoras aplicadas.\n" +
  "Además, como co-líder del área de frontend, supervisé semanalmente el historial de despliegues a producción y comuniqué los avances y cambios de los proyectos a otras áreas, priorizando el crecimiento de la empresa.",
     tags: ["React", "Excel", "JavaScript", "QA", "HeidiSQL", "BrunoApi", "Liderazgo"],
    },
  ];

  return (
    <section className="experience-section" id="experiencia">
      <div className="experience-container">

        {/* Encabezado */}
        <div className="experience-header">
          <h2 className="experience-title">
             <span className="highlight">Experiencia</span>
          </h2>
          <p className="experience-subtitle">Prácticas Pre-Profesionales</p>
        </div>

        {/* Tarjetas */}
        {experiences.map((exp, index) => (
          <ExpCard key={index} exp={exp} index={index} />
        ))}
      </div>

      {/* Botón scroll */}
      <button
        className="scroll-button-down"
        onClick={() =>
          document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })
        }
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 5v14M19 12l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </section>
  );
}

export default Experience;