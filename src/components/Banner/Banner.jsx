import './Banner.css';
import MILI from '../../assets/MILI.jpeg';

const Banner = () => {
  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="status-badge">
            <span className="status-dot"></span>
            Disponible para nuevos proyectos
          </div>

          <p className="hero-greeting">👋 Hola, mi nombre es</p>

          <h1 className="hero-title">
            Mileydi <span className="text-cyan">Haro</span>
          </h1>

          <h2 className="hero-subtitle">
            ESTUDIANTE DE INGENIERÍA DE SOFTWARE CON IA | SENATI
          </h2>

          <p className="hero-description">
            Estudiante de último ciclo con tres años de formación en desarrollo de software.
            Construyo aplicaciones web y móviles y me interesa aplicar la inteligencia artificial
            para resolver problemas reales.
          </p>

          <div className="hero-buttons">
            <a href="#proyectos" className="btn btn-primary">Ver Proyectos</a>
            <a href="#contacto" className="btn btn-secondary">Contáctame</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="accent-ring"></div>
          <div className="profile-photo-container">
            <img src={MILI} alt="Foto de Perfil de Mileydi Haro" className="profile-photo" />
          </div>
        </div>
      </div>

      <a href="#sobre-mi" className="scroll-indicator" aria-label="Bajar a perfil">↓</a>
    </section>
  );
};

export default Banner;