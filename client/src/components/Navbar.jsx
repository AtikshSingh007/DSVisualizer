import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar" id="main-navbar">
      <Link to="/" className="navbar-brand">
        <span className="logo-icon">⟐</span>
        DS Visualizer
      </Link>
      <ul className="navbar-links">
        <li>
          <Link to="/" className={isActive('/')}>Home</Link>
        </li>
        <li>
          <Link to="/dp" className={location.pathname.startsWith('/dp') ? 'active' : ''}>
            DP Visualizer
          </Link>
        </li>
      </ul>
    </nav>
  );
}
