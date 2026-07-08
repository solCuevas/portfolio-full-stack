import "./App.css";

import fotoPerfil from "./assets/IMG_1607 copia.JPG";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiMongodb, SiExpress, SiSass, SiBootstrap } from "react-icons/si";
import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>Sol Maria Cuevas</h2>
        <div>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>
      <section className="hero">
        <div className="hero-text">
          <span className="tag">✨ Desarrolladora Full Stack</span>
          <h1>Hola, soy Sol Cuevas</h1>
          <h3>Full Stack Jr</h3>
          <p>
            Desarrolladora Full Stack apasionada por crear aplicaciones web modernas, responsivas y funcionales, desarrollando soluciones completas desde el Front-End hasta el Back-End.
          </p>

          <div className="buttons">
            <a href="#proyectos" className="btn primary">Ver proyectos</a>
            <a href="#contacto" className="btn secondary">Contactarme</a>
          </div>
        </div>

        <div className="hero-card">
          <img src={fotoPerfil} alt="Sol Cuevas" className="profile-image" />
          <p>Código con diseño, detalle y creatividad.</p>
        </div>
      </section>

      <section id="sobre-mi" className="section">
        <h2>Sobre mí</h2>
        <p>
          Soy desarrolladora Full Stack. Tengo conocimientos
          en HTML, CSS, JavaScript, React, Node.js y MongoDB. Busco mi primera
          oportunidad profesional para seguir creciendo y aportar valor en proyectos reales.
        </p>
      </section>

      <section className="section">
        <h2>Tecnologías</h2>
        <div className="skills">
  <span><FaHtml5 /> HTML</span>
  <span><FaCss3Alt /> CSS</span>
  <span><FaJs /> JavaScript</span>
  <span><FaReact /> React</span>
  <span><FaNodeJs /> Node.js</span>
  <span><SiExpress /> Express</span>
  <span><SiMongodb /> MongoDB</span>
  <span><FaGitAlt /> Git</span>
  <span><FaGithub /> GitHub</span>
  <span><SiSass /> Sass</span>
  <span><SiBootstrap /> Bootstrap</span>
</div>
      </section>

      <section id="proyectos" className="section">
        <h2>Proyectos</h2>

        <div className="projects">
          <div className="project-card">
            <h3>Bella Piel</h3>
            <p>Sitio web responsive para estética, desarrollado con HTML, Sass y JavaScript.</p>
            <div className="project-buttons">
              <a href="https://paginaweb-estetica.vercel.app/index.html">Ver sitio</a>
              <a href="https://github.com/solCuevas/paginaweb-estetica">GitHub</a>
            </div>
          </div>

          <div className="project-card">
            <h3>E-commerce</h3>
            <p>Tienda online con catálogo, filtros, carrito de compras y diseño responsive.</p>
            <div className="project-buttons">
              <a href="https://my-ecommerce-23.vercel.app/">Ver sitio</a>
              <a href="https://github.com/solCuevas/my-ecommerce">GitHub</a>
            </div>
          </div>

          <div className="project-card">
            <h3>Gestor de tareas</h3>
            <p>Aplicación web para administrar tareas, creada con Node.js, Express y MongoDB.</p>
            <div className="project-buttons">
              <a href="https://gestor-de-tareas-flax.vercel.app/">Ver sitio</a>
              <a href="https://github.com/solCuevas/gestor-de-tareas">GitHub</a>
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="section contact">
        <h2>Contacto</h2>
        <p>Estoy en búsqueda de mi primera oportunidad como Desarrolladora Full Stack. Me entusiasma seguir aprendiendo, enfrentar nuevos desafíos y aportar soluciones mediante el desarrollo de aplicaciones web modernas y funcionales.</p>
        <a className="btn primary" href="mailto:solc7487@gmail.com">Enviar email</a>
      </section>
<footer className="footer">
  <p>© 2026 Sol Cuevas | Desarrolladora Full Stack</p>
</footer>

    </div>
  );
}

export default App;