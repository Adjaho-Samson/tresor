import { Link } from 'react-router-dom';
import { FacebookIcon, GitHubIcon, WhatsAppIcon, MailIcon } from './TechIcons';
import { navLinks, contact } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-col footer-col-brand">
            <Link to="/" className="footer-brand" aria-label="TchatzDev — Accueil">
              <img src="/favicon.svg" alt="" aria-hidden="true" width={36} height={36} />
              <span>TchatzDev</span>
            </Link>
            <p className="footer-tagline">
              Développeur web et logiciel au Bénin. Des solutions numériques utiles, pensées pour
              des besoins réels.
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-col-label">Navigation</span>
            <ul className="footer-list">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <span className="footer-col-label">Contact</span>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${contact.email}`} className="footer-link">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="footer-link">
                  {contact.whatsappNumber}
                </a>
              </li>
              <li>
                <span className="footer-muted">{contact.location}</span>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <span className="footer-col-label">Réseaux</span>
            <div className="footer-socials">
              <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="footer-social" aria-label="WhatsApp">
                <WhatsAppIcon size={18} />
                <span>WhatsApp</span>
              </a>
              <a href={contact.facebook} target="_blank" rel="noreferrer" className="footer-social" aria-label="Facebook">
                <FacebookIcon size={18} />
                <span>Facebook</span>
              </a>
              <a href={contact.github} target="_blank" rel="noreferrer" className="footer-social" aria-label="GitHub">
                <GitHubIcon size={18} />
                <span>GitHub</span>
              </a>
              <a href={`mailto:${contact.email}`} className="footer-social" aria-label="Email">
                <MailIcon size={18} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-signature" aria-hidden="true">
          <span className="footer-signature-name">SAMSON ADJAHO</span>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TchatzDev — Samson Adjaho. Tous droits réservés.</p>
          <p>Développeur web &amp; logiciel · Porto-Novo, Bénin</p>
        </div>
      </div>
    </footer>
  );
}
