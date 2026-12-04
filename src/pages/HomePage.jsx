import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero';
import SkillsBand from '../components/SkillsBand';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import InteractiveTerminal from '../components/InteractiveTerminal';
import { projects, contact, contentCreation } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';

const previewIds = ['tchatzklassio', 'tchatzsafe', 'speedtype'];

export default function HomePage() {
  const location = useLocation();

  usePageMeta({
    title: 'Samson Adjaho (TchatzDev) — Développeur Web & Logiciel au Bénin',
    description:
      'Portfolio de Samson Adjaho (TchatzDev), développeur web et logiciel au Bénin : création de sites web, développement d’applications et solutions numériques utiles depuis Porto-Novo.',
    path: '/',
  });

  useEffect(() => {
    if (location.state?.scrollTo) {
      const targetId = location.state.scrollTo;
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [location.state]);

  const preview = previewIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <Hero />
      <SkillsBand />
      <AboutSection />
      <SkillsSection />

      {/* Aperçu des réalisations */}
      <section className="section-block">
        <div className="container">
          <div className="section-head-row">
            <SectionHeading
              eyebrow="Réalisations"
              title={
                <>
                  Des produits concrets, pas des <em>maquettes</em>.
                </>
              }
            />
            <Link to="/projets" className="inline-cta-link head-row-link">
              <span>Voir tous les projets</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="projects-grid">
            {preview.map((project) => (
              <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} />
            ))}
          </div>
        </div>
      </section>

      {/* Terminal interactif */}
      <section id="terminal" className="section-block section-soft">
        <div className="container terminal-grid">
          <div className="terminal-intro">
            <SectionHeading
              eyebrow="TchatzDev CLI"
              title={
                <>
                  Naviguez aussi en <em>ligne de commande</em>.
                </>
              }
              text="Explorez le portfolio autrement : tapez une commande comme whoami, projects, services ou help. Une simulation interactive, sans accès au serveur."
            />
          </div>
          <div className="terminal-widget">
            <InteractiveTerminal />
          </div>
        </div>
      </section>

      {/* Création de contenu — aperçu */}
      <section className="section-block content-teaser-section">
        <div className="container">
          <div className="content-teaser">
            <div className="content-teaser-visual">
              <span className="teaser-circle" aria-hidden="true" />
              <img
                src={contentCreation.photo || '/samson-adjaho.jpeg'}
                alt="Samson Adjaho, créateur de contenu sur Facebook"
                width={190}
                height={230}
                loading="lazy"
              />
              <span className="teaser-followers">{contentCreation.followers} followers</span>
            </div>
            <div className="content-teaser-copy">
              <SectionHeading
                eyebrow="Création de contenu"
                title={
                  <>
                    Le quotidien numérique, raconté avec <em>humour</em>.
                  </>
                }
                text="Au-delà du code, je partage mes expériences et mes réflexions sur mon profil personnel Facebook, avec une touche de spontanéité."
              />
              <div className="content-teaser-actions">
                <Link to="/creation-de-contenu" className="btn btn-primary">
                  Découvrir cet univers
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-cta-link"
                >
                  <span>Me suivre sur Facebook</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="cta-band-section">
        <div className="container">
          <motion.div
            className="cta-band"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div className="cta-band-copy">
              <h2 className="cta-band-title">
                Votre projet pourrait être le prochain. <em>Parlons-en.</em>
              </h2>
              <p className="cta-band-text">
                Site web, application ou solution sur mesure : discutons de votre besoin réel et de
                la meilleure façon de le concrétiser.
              </p>
            </div>
            <Link to="/contact" className="btn btn-light cta-band-btn">
              Démarrer un projet
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
