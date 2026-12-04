import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Layers, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import InteractiveTerminal from '../components/InteractiveTerminal';
import { FacebookIcon, GitHubIcon, TechLogo, WhatsAppIcon } from '../components/TechIcons';
import { contact, skills } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  const location = useLocation();

  usePageMeta({
    title: 'Samson Adjaho (TchatzDev) — Développeur Web, Logiciel & Créateur de Contenu au Bénin',
    description:
      'Portfolio de Samson Adjaho (TchatzDev), étudiant en Systèmes Informatiques et Logiciels, développeur web et logiciel au Bénin.',
    path: '/',
  });

  useEffect(() => {
    if (location.state?.scrollTo) {
      const targetId = location.state.scrollTo;
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [location.state]);

  return (
    <>
      {/* HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="hero-greeting">Bonjour, je suis SAMSON ADJAHO</p>
            <h1 className="hero-title">
              Développeur web &amp; logiciel, orienté <em>solutions utiles</em>.
            </h1>
            <p className="hero-lead">
              Connu sous le nom <strong>TchatzDev</strong>, je conçois des sites web, des
              applications et des outils numériques clairs, fiables et pensés pour des usages
              concrets, depuis Porto-Novo au Bénin.
            </p>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="hero-arc-stage">
              <div className="hero-social-arc" aria-label="Réseaux sociaux">
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="arc-social-btn arc-left"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <WhatsAppIcon size={20} />
                </a>
                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="arc-social-btn arc-center"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <FacebookIcon size={20} />
                </a>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="arc-social-btn arc-right"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GitHubIcon size={20} />
                </a>
              </div>

              <div className="hero-photo-frame">
                <img
                  src="/samson-adjaho.jpeg"
                  alt="Portrait de Samson Adjaho, développeur web et logiciel (TchatzDev)"
                  className="hero-photo"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BANDE DE PRÉSENTATION */}
      <section className="intro-strip" aria-label="Présentation rapide">
        <div className="container intro-strip-grid">
          <div className="intro-strip-item">
            <span className="intro-strip-icon" aria-hidden="true">
              <Code2 size={20} />
            </span>
            <div>
              <h2 className="intro-strip-title">Domaines de compétence</h2>
              <p className="intro-strip-text">
                Développement web frontend &amp; backend, applications Android natives et outils
                logiciels.
              </p>
            </div>
          </div>

          <div className="intro-strip-item">
            <span className="intro-strip-icon" aria-hidden="true">
              <Layers size={20} />
            </span>
            <div>
              <h2 className="intro-strip-title">Solutions réalisables</h2>
              <p className="intro-strip-text">
                Sites vitrines, portfolios professionnels, applications web sur mesure et
                applications mobiles.
              </p>
            </div>
          </div>

          <div className="intro-strip-item">
            <span className="intro-strip-icon" aria-hidden="true">
              <Sparkles size={20} />
            </span>
            <div>
              <h2 className="intro-strip-title">Ce que vous obtenez</h2>
              <p className="intro-strip-text">
                Un interlocuteur unique, une architecture propre et une solution adaptée à votre
                besoin réel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section id="apropos" className="section-block">
        <div className="container about-grid">
          <div className="about-heading-col">
            <SectionHeading
              eyebrow="À propos"
              title="Allier rigueur technique et utilité concrète."
            />
          </div>
          <div className="about-body-col">
            <p className="about-paragraph">
              Étudiant en Systèmes Informatiques et Logiciels au Bénin, je développe des projets
              web et logiciels avec une attention particulière portée à la simplicité d’usage, à
              la fiabilité et à la clarté des interfaces.
            </p>
            <p className="about-paragraph">
              Chaque réalisation part d’un problème concret : centraliser des ressources
              pédagogiques sans friction, écouter sa musique hors ligne sans publicité, ou offrir
              à une activité une vitrine crédible et rapide.
            </p>
            <div className="about-links-row">
              <Link to="/projets" className="inline-cta-link">
                <span>Explorer mes réalisations</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/services" className="inline-cta-link">
                <span>Découvrir mes services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* COMPÉTENCES */}
      <section id="competences" className="section-block section-soft">
        <div className="container">
          <SectionHeading
            eyebrow="Compétences"
            title="Des outils éprouvés, maîtrisés en profondeur."
            text="Un socle technique polyvalent couvrant le développement web, les bases de données, le mobile Android et l’environnement système."
          />

          <div className="skills-showcase-grid">
            {skills.map((skill, index) => (
              <motion.article
                key={skill.name}
                className="skill-card"
                style={{ '--skill-accent': skill.color }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <div className="skill-card-top">
                  <div className="skill-logo-box">
                    <TechLogo name={skill.name} size={28} />
                  </div>
                  <span className="skill-category-tag">{skill.category}</span>
                </div>
                <h3 className="skill-card-name">{skill.name}</h3>
                <p className="skill-card-desc">{skill.label}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* TERMINAL INTERACTIF */}
      <section id="terminal" className="section-block">
        <div className="container terminal-section-grid">
          <div className="terminal-intro-col">
            <SectionHeading
              eyebrow="TchatzDev CLI"
              title="Naviguez aussi en ligne de commande."
              text="Testez le terminal interactif intégré : tapez une commande comme whoami, projects, services ou help pour explorer le portfolio autrement."
            />
          </div>
          <div className="terminal-widget-col">
            <InteractiveTerminal />
          </div>
        </div>
      </section>
    </>
  );
}
