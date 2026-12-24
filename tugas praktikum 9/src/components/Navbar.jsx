import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Navigasi utama">
        <NavLink className="brand" to="/" end>
          <span className="brand-mark">L</span>
          <span>LAYAR<span className="brand-dot">.</span></span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/movies" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Koleksi Film
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            About
          </NavLink>
        </div>
        <NavLink className="nav-cta" to="/movies">Jelajahi film <span aria-hidden="true">↗</span></NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
