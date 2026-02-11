import { useState } from "react";

function Experience() {
  const [filter, setFilter] = useState("all");

  const experiences = [

    {
      title: "CV Interactivo Personal (React) — Desarrolladora",
      tags: ["ti"],
      items: [
        "Ver proyectos relevantes",
      ],
    },
    {
      title: "Ciberseguridad.cl — Asesora de ciberseguridad y soporte TI (Proyecto)",
      tags: ["cs","ti"],
      items: [
        "Ver proyectos relevantes",
      ],
    },
    {
      title: "IntegroCorp — Ejecutiva Senior de Cobranza / Coordinación Funcional (Servicios / Cobranza)",
      tags: ["ops"],
      items: [
        "Recupero de montos críticos en cartera de autopistas (1.300.000 - 1.800.000)",
        "Diagnóstico integral de procesos, estandarización y necesidades de capacitación.",
        "Análisis de cartera y negociación",
        "Propuestas de mejora de procesos",
      ],
    },
    {
      title: "Colektia — Supervisora de Operaciones (Fintech / Cobranza)",
      tags: ["ops", "cs"],
      items: [
        "Supervisión de equipos de hasta 32 personas",
        "Reportes con proyecciones de desempeño y de logro de objetivos",
        "Optimización de scripts para Caja Los Andes",
        "Coordinación interáreas",
        "Seguimiento de métricas operativas y cumplimiento de objetivos",
      ],
    },
    {
      title: "ProRecarga — Fundadora | Operaciones & Soporte Funcional TI (B2C / B2B)",
      tags: ["cs", "ops","ti"],
      items: [
        "Dirección operativa y liderazgo de equipo de hasta 3 personas.",
        "Evolución estratégica del negocio desde papelería a servicios especializados de impresión y consumibles.",
        "Asesoría técnica funcional en impresoras, tintas, tóner y sistemas continuos.",
        "Implementación de dinámicas de engagement digital que impulsaron el crecimiento orgánico de 80 a 2.000 seguidores en 1 mes.",
        "Implementación de campañas de fidelización, soporte postventa y gestión de garantías.",
        "Optimización de procesos operativos y atención al cliente, logrando reconocimiento local por calidad de servicio.",
      ],
    },
    {
      title: "Maersk — Coordinadora de Operaciones / Customer Success (Proyecto)",
      tags: ["cs", "ops"],
      items: [
        "Ver proyectos relevantes",
      ],
    },

    {
      title: "Falabella — Atención al Cliente / Soporte Funcional",
      tags: ["cs", "ti"],
      items: [
        "Atención multicanal de alto volumen",
        "Análisis de calidad Club de Novios",
        "Detección de phishing",
        "Reconocimiento interno por comunicación escrita",
      ],
    },

    {
      title: "Amore — Co-fundadora | Customer Experience & Operaciones (E-commerce / Marca DTC)",
      tags: ["cs", "ops"],
      items: [
        "Liderazgo y coordinación de equipo multidisciplinario de hasta 5 personas.",
        "Creación de una propuesta de valor diferenciada, enfocada en experiencia del cliente y educación.",
        "Diseño de productos y combos personalizados, incrementando el ticket promedio y la recurrencia.",
        "Implementación de dinámicas de engagement digital que impulsaron el crecimiento orgánico de 80 a 2.000 seguidores en 1 mes.",
        "Coordinación de colaboraciones estratégicas y campañas en RRSS.",
        "Gestión integral de operaciones, atención al cliente y postventa.",
      ],
    },
  ];

  const filtered =
    filter === "all"
      ? experiences
      : experiences.filter((exp) => exp.tags.includes(filter));

  return (
    <section className="section">
      <h3>Experiencia profesional</h3>

      <div className="filters">
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("cs")}>Customer Success</button>
        <button onClick={() => setFilter("ops")}>Operaciones</button>
        <button onClick={() => setFilter("ti")}>Soporte TI</button>
      </div>

      {filtered.map((exp, index) => (
        <div key={index} className="experience-item">
          <h4>{exp.title}</h4>
          <ul>
            {exp.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default Experience;