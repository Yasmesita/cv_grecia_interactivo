import "./App.css";
import Experience from "./Experience";

function App() {
  return (
    <>
    <div className="container">
      <header className="header">
        <h1>Grecia Aranguren</h1>
        <h2>
          Customer Success · Operaciones · Soporte TI Funcional
        </h2>
        <p className="subtitle">
          Ordeno el caos operativo, traduzco lo técnico en soluciones accionables y aseguro que los procesos funcionen para el negocio y el cliente.
        </p>
      </header>
      <section className="section">
        <h3>Contacto</h3>
        <p>
          <strong>Email:</strong> arangurengrecia@gmail.com
        </p>
        <p>
          <strong>LinkedIn:</strong> www.linkedin.com/in/grecia-aranguren-44b011264
        </p>
      </section>
    </div>

    <div className="container">
    <section className="section">
        <h3>Perfil Profesional</h3>
        <p>
          Profesional en Customer Success y Operaciones con más de 15 años de experiencia liderando equipos, optimizando procesos y mejorando la experiencia del cliente en entornos B2B y B2C.
Especialista en coordinar personas y tecnología, implementar KPI, estandarizar operaciones y acompañar clientes durante todo su ciclo de vida.
Experiencia en supervisión de equipos, mejora continua, reporting ejecutivo y soporte funcional TI, con enfoque en resultados y orden del caos.
        </p>
      </section>
     </div>

     <div className="container">
          
      <section className="section">
      <h3>Logros destacados</h3>
        <ul>
          <li>Supervisión de equipos de hasta 32 personas en entornos de alta presión</li>
          <li>Recupero de montos superiores a $1.000.000 en cobranza de autopistas</li>
          <li>Creación e implementación de KPI operativos y de calidad</li>
          <li>Diseño de procesos y estandarizaciones en operaciones y atención al cliente</li>
          <li>Crecimiento orgánico de marcas desde cero hasta +2.000 seguidores en 1 mes</li>
          <li>Presentaciones ejecutivas con análisis, proyecciones y resultados</li>
        </ul>
      </section>
     </div>

    <div className="container">

      <section className="section">
        <h3>Áreas de experiencia</h3>
        <ul>
          <li>Customer Success & Retención</li>
          <li>Operaciones & Mejora de procesos</li>
          <li>Soporte TI funcional</li>
          <li>Gestión de equipos y métricas</li>
        </ul>
      </section>
          
      <Experience />

      <section className="section">
        <h3>Herramientas y plataformas</h3>
        <ul>
          <li>
            <strong>Gestión y análisis:</strong> Excel (análisis y seguimiento), KPI, reportes operativos
          </li>
          <li>
            <strong>Colaboración y documentación:</strong> Notion, Miro, Google Workspace
          </li>
          <li>
            <strong>Comunicación y operación diaria:</strong> Slack, plataformas de Contact Center
          </li>
          <li>
            <strong>Presentaciones y material visual:</strong> Canva, presentaciones ejecutivas
          </li>
          <li>
            <strong>CRM y soporte:</strong> Salesforce, Genesys, Siebel, Neotel
          </li>
        </ul>
      </section>

      <section className="section">
        <h3>Competencias técnicas complementarias</h3>
        <ul>
          <li>React (proyectos propios y CV interactivo)</li>
          <li>Estructuración de componentes y lógica de filtrado</li>
          <li>HTML, CSS y JavaScript funcional</li>
          <li>Comprensión técnica para comunicación con equipos de desarrollo</li>
        </ul>
     </section>

      <section className="section">
        <h3>Proyectos relevantes</h3>
        <ul>
          <li>
            <strong>Maersk</strong> — Coordinación Operativa  
            <br />
            Diseño de procesos, creación de KPI, supervisión de 16 personas y elaboración de reportes de resultados para operaciones logísticas.
          </li>
          <li>
            <strong>Ciberseguridad.cl</strong> — Proyecto TI funcional  
            <br />
            Levantamiento de requerimientos, traducción técnica entre cliente y equipo técnico, estructuración de servicios y soporte funcional.Análisis, corrección y creación de documentación de procesos y buenas practicas para la protección de datos
          </li>
          <li>
            <strong>CV Interactivo Personal (React)</strong> - (Desarrolladora)  
            <br />
            Aplicación web desarrollada para personalizar la presentación profesional según perfil del recruiter (CS / Operaciones / TI), aplicando principios de UX, lógica de filtrado y comunicación técnica-funcional.
          </li>
        </ul>
      </section>

      <section className="section">
        <h3>Contacto</h3>
        <p>
          <strong>Email:</strong> arangurengrecia@gmail.com
        </p>
        <p>
          <strong>LinkedIn:</strong> www.linkedin.com/in/grecia-aranguren-44b011264
        </p>
      </section>
    </div>
</>
  );
}


export default App;