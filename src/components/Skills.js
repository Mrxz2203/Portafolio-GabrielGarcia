// src/components/Skills.js
import React from 'react';
import './Skills.css';
import useInView from '../hooks/useInView';

function SkillCategory({ cat, ci }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`skill-category reveal-on-scroll ${inView ? 'in-view' : ''}`}
      style={{ transitionDelay: `${ci * 0.1}s` }}
    >
      <div className="category-header">
        <div className="category-icon">{cat.icon}</div>
        <span className="category-name">{cat.name}</span>
        <span className="category-count">{cat.skills.length}</span>
      </div>

      <p className="category-description">{cat.description}</p>

      <div className="skill-list">
        {cat.skills.map((sk, si) => (
          <div key={si} className="skill-pill">
            {sk.icon}
            <span className="skill-pill-name">{sk.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  const categories = [
    {
      name: "Frontend",
      icon: <img src="/frontend.png" alt="frontend" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Aspecto visual del programa que interactúa con el usuario.",
      skills: [
        { name: "React", icon: <img src="/react.png" alt="react" className="skill-pill-icon" /> },
        { name: "Angular", icon: <img src="/angular.png" alt="angular" className="skill-pill-icon" /> },
        { name: "HTML/CSS", icon: <img src="/html.png" alt="html" className="skill-pill-icon" /> },
        { name: "Vue", icon: <img src="/vue.png" alt="vue" className="skill-pill-icon" /> },
        { name: "Flutter", icon: <img src="/flutter.png" alt="flutter" className="skill-pill-icon" /> },
        { name: "Astro", icon: <img src="/astro.png" alt="astro" className="skill-pill-icon" /> },
        { name: "Vite", icon: <img src="/vite.png" alt="vite" className="skill-pill-icon" /> },
        { name: "Tailwind CSS", icon: <img src="/tailwind.webp" alt="tailwind" className="skill-pill-icon" /> },
      ],
    },
    {
      name: "Backend",
      icon: <img src="/backend.png" alt="backend" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Lógica de las funcionalidades del sistema.",
      skills: [
        { name: "Java", icon: <img src="/java.png" alt="java" className="skill-pill-icon" /> },
        { name: "Python", icon: <img src="/python.png" alt="python" className="skill-pill-icon" /> },
        { name: "C#", icon: <img src="/c.png" alt="c-sharp" className="skill-pill-icon" /> },
        { name: "FastAPI", icon: <img src="/fastapi.png" alt="fastapi" className="skill-pill-icon" /> },
      { name: "SpringBoot", icon: <img src="/boot.webp" alt="spring-boot" className="skill-pill-icon" /> },
      ],
    },
    {
      name: "Base de Datos",
      icon: <img src="/Datos.png" alt="pgadmin" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Diseño, consultas y administración de datos relacionales.",
      skills: [
        { name: "SQL Server", icon: <img src="/server.png" alt="sql-server" className="skill-pill-icon" /> },
        { name: "MySQL", icon: <img src="/mysql.png" alt="mysql" className="skill-pill-icon" /> },
        { name: "PostgreSQL", icon: <img src="/pgadmin.png" alt="postgresql" className="skill-pill-icon" /> },
      ],
    },
    {
      name: "DevOps y Cloud",
      icon: <img src="/devops.webp" alt="devops" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Contenedores, despliegue continuo y servicios en la nube.",
      skills: [
        { name: "Docker", icon: <img src="/docker.png" alt="docker" className="skill-pill-icon" /> },
        { name: "Firebase", icon: <img src="/firebase.webp" alt="firebase" className="skill-pill-icon" /> },
        { name: "Netlify", icon: <img src="/netlify.png" alt="netlify" className="skill-pill-icon" /> },
        { name: "Vercel", icon: <img src="/vercel.webp" alt="vercel" className="skill-pill-icon" /> },
      ],
    },
    {
  name: "Automatización",
  icon: <img src="/tools.png" alt="automatización" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
  description: "Automatización de procesos.",
  skills: [
    { name: "n8n", icon: <img src="/n8n.webp" alt="n8n" className="skill-pill-icon" /> },
 { name: "Power Automate", icon: <img src="/Power.webp" alt="power-automate" className="skill-pill-icon" /> },
 { name: "App Script", icon: <img src="/script.png" alt="appscript" className="skill-pill-icon" /> },
  ],
},
    {
      name: "Testing y Soporte",
      icon: <img src="/developer.png" alt="testing" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Pruebas automatizadas y asistencia técnica remota.",
      skills: [
        { name: "Selenium", icon: <img src="/selenium.png" alt="selenium" className="skill-pill-icon" /> },
        { name: "AnyDesk", icon: <img src="/anydesk.webp" alt="anydesk" className="skill-pill-icon" /> },
      ],
    },
    {
      name: "Metodologías Ágiles",
      icon: <img src="/developer.png" alt="agile" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Gestión de proyectos y flujos de trabajo eficientes.",
      skills: [
        { name: "Scrum", icon: <img src="/scrum.png" alt="scrum" className="skill-pill-icon" /> },
        { name: "Kanban", icon: <img src="/kanban.png" alt="kanban" className="skill-pill-icon" /> },
          { name: "Jira", icon: <img src="/Jira.webp" alt="Jira" className="skill-pill-icon" /> },
      ],
    },
   {
      name: "Control de versiones",
      icon: <img src="/Control.png" alt="office" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Control de versiones de cambios realizados en proyectos.",
      skills: [
        { name: "GitHub", icon: <img src="/github.png" alt="github" className="skill-pill-icon" /> },
        { name: "Git", icon: <img src="/git.png" alt="git" className="skill-pill-icon" /> },
         { name: "GitLab", icon: <img src="/gitlab.webp" alt="Gitlab" className="skill-pill-icon" /> },
      ],
    },
    {
      name: "Herramientas de Microsoft Office",
      icon: <img src="/office.png" alt="office" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Documentación y reportes.",
      skills: [
        { name: "Excel", icon: <img src="/excel.png" alt="excel" className="skill-pill-icon" /> },
        { name: "Word", icon: <img src="/word.png" alt="word" className="skill-pill-icon" /> },
        { name: "PowerPoint", icon: <img src="/powerpoint.png" alt="powerpoint" className="skill-pill-icon" /> },
      ],
    },
    {
      name: "Habilidades Blandas",
      icon: <img src="/developer.png" alt="developer" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Trabajo colaborativo y gestión de equipos técnicos.",
      skills: [
        { name: "Liderazgo", icon: <img src="/liderazgo.png" alt="liderazgo" className="skill-pill-icon" /> },
        { name: "Trabajo en Equipo", icon: <img src="/equipo.png" alt="trabajo-en-equipo" className="skill-pill-icon" /> },
        { name: "Proactividad", icon: <img src="/proactividad.png" alt="proactividad" className="skill-pill-icon" /> },
      ],
    },
    {
      name: "Plataformas de Diseño y Multimedia",
      icon: <img src="/tools.png" alt="tools" style={{ width: '1.7rem', height: '1.7rem', objectFit: 'contain' }} />,
      description: "Programas de  diseño y edición multimedia.",
      skills: [
        { name: "Figma", icon: <img src="/figma.png" alt="figma" className="skill-pill-icon" /> },
        { name: "Photoshop", icon: <img src="/photoshop.png" alt="photoshop" className="skill-pill-icon" /> },
        { name: "WordPress", icon: <img src="/wordpress.png" alt="wordpress" className="skill-pill-icon" /> },
        { name: "Vegas Pro", icon: <img src="/vegaspro.png" alt="vegas-pro" className="skill-pill-icon" /> },
        { name: "After Effects", icon: <img src="/aftereffects.png" alt="after-effects" className="skill-pill-icon" /> },
      ],
    },
  ];

  return (
    <section className="skills-section" id="habilidades">
      <div className="skills-container">
        <div className="skills-header">
          <h2 className="skills-title">
            Mis <span className="highlight">Habilidades</span>
          </h2>
          <p className="skills-subtitle">Tecnologías y competencias</p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, ci) => (
            <SkillCategory key={ci} cat={cat} ci={ci} />
          ))}
        </div>
      </div>

      <button
        className="scroll-button-down"
        onClick={() => document.getElementById('experiencia')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 5v14M19 12l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </section>
  );
}

export default Skills;