import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import FloatingWhatsApp from './FloatingWhatsApp';
import { FacebookIcon, GitHubIcon, WhatsAppIcon } from './TechIcons';
import { contact } from '../data/portfolio';

const navLinks = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/projets', label: 'Réalisations' },
  { to: '/creation-de-contenu', label: 'Création de contenu' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    if (!location.state?.scrollTo) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.state]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-mark" aria-label="TchatzDev — Retour à l’accueil">
            <span className="brand-monogram" aria-hidden="true">
              TD
            </span>
            <span className="brand-text">
              <strong>TchatzDev</strong>
              <small>Samson Adjaho</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Navigation principale">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Navigation mobile">
            <div className="container mobile-nav-inner">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer-dark">
        <div className="container footer-dark-inner">
          <div className="footer-top-row">
            <div className="footer-col">
              <span className="footer-col-label">Navigation</span>
              <ul className="footer-links-list">
                {navLinks.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="footer-link-item">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-label">Contact</span>
              <ul className="footer-links-list">
                <li>
                  <a href={`mailto:${contact.email}`} className="footer-link-item">
                    {contact.email}
                  </a>
                </li>
                <li>
                  <span className="footer-location">{contact.location}</span>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-label">Réseaux</span>
              <div className="footer-social-row">
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-pill"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon size={18} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-pill"
                  aria-label="Facebook"
                >
                  <FacebookIcon size={18} />
                  <span>Facebook</span>
                </a>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-pill"
                  aria-label="GitHub"
                >
                  <GitHubIcon size={18} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div className="footer-signature-wrap" aria-hidden="true">
            <p className="footer-signature-name">SAMSON ADJAHO</p>
          </div>

          <div className="footer-bottom-row">
            <p>© {new Date().getFullYear()} TchatzDev — Samson Adjaho. Tous droits réservés.</p>
            <p>Développeur web et logiciel · Bénin</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
