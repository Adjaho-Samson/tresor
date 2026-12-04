import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks } from '../data/portfolio';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const centerLinks = navLinks.filter((l) => l.to !== '/contact');

  return (
    <header className={`navbar-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-capsule">
        <Link to="/" className="navbar-brand" aria-label="TchatzDev — Retour à l’accueil">
          <img src="/favicon.svg" alt="" aria-hidden="true" className="navbar-logo" width={34} height={34} />
          <span className="navbar-brand-text">
            TchatzDev
            <small>Samson Adjaho</small>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Navigation principale">
          {centerLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `navbar-link ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <NavLink to="/contact" className={({ isActive }) => `navbar-cta ${isActive ? 'is-active' : ''}`}>
            <span>Contact</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </NavLink>

          <button
            type="button"
            className="navbar-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-panel" aria-label="Navigation mobile">
          <div className="mobile-panel-inner">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `mobile-panel-link ${isActive ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
