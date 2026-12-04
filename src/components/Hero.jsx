import { motion } from 'framer-motion';
import { FacebookIcon, GitHubIcon, WhatsAppIcon } from './TechIcons';
import { contact } from '../data/portfolio';

const socials = [
  { href: contact.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon, pos: 'arc-pos-1' },
  { href: contact.facebook, label: 'Facebook', Icon: FacebookIcon, pos: 'arc-pos-2' },
  { href: contact.github, label: 'GitHub', Icon: GitHubIcon, pos: 'arc-pos-3' },
];

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="container hero-inner">
        <motion.p
          className="hero-greeting"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Bonjour, je suis SAMSON ADJAHO
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
        >
          Développeur web &amp; logiciel, orienté <em>solutions utiles</em>.
        </motion.h1>

        <motion.p
          className="hero-lead"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
        >
          Connu sous le nom <strong>TchatzDev</strong>, je conçois des sites web, des applications
          et des outils numériques clairs, fiables et pensés pour des usages concrets, depuis
          Porto-Novo au Bénin.
        </motion.p>

        <motion.div
          className="hero-stage"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero-circle" aria-hidden="true" />
          <span className="hero-ring" aria-hidden="true" />

          <div className="hero-social-arc" aria-label="Réseaux sociaux">
            {socials.map(({ href, label, Icon, pos }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`hero-social ${pos}`}
                aria-label={label}
                title={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          <figure className="hero-portrait">
            <img
              src="/samson-adjaho.jpeg"
              alt="Portrait de Samson Adjaho, développeur web et logiciel connu sous le nom TchatzDev"
              width={300}
              height={360}
              fetchpriority="high"
            />
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
