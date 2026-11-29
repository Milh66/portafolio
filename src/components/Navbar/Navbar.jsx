import './Navbar.css';

const Navbar = () => {
  return (
    <>
      {/* Barra Lateral Izquierda (Escritorio) */}
      <aside className="sidebar-nav" aria-label="Navegación lateral">
        <a href="#" className="sidebar-brand" title="Inicio">
          MH
        </a>

        <nav className="sidebar-menu">
          <a href="#" className="sidebar-item active" title="Inicio">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
            </svg>
          </a>
          <a href="#sobre-mi" className="sidebar-item" title="Perfil">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </a>
          <a href="#proyectos" className="sidebar-item" title="Proyectos">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
          </a>
          <a href="#contacto" className="sidebar-item" title="Contacto">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16v16H4z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
        </nav>
      </aside>

      {/* Barra Superior (solo datos de contacto) */}
      <nav className="navbar">
        <div className="navbar-contact">
          <span>+51 900 000 000</span>
          <span>mileydi.haro@email.com</span>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
