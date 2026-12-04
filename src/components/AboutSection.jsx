import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function AboutSection() {
  return (
    <section id="apropos" className="section-block">
      <div className="container about-grid">
        <div className="about-heading-col">
          <SectionHeading
            eyebrow="À propos"
            title={
              <>
                Allier rigueur technique et <em>utilité concrète</em>.
              </>
            }
          />
          <p className="about-meta">Développeur web &amp; logiciel · Porto-Novo, Bénin</p>
        </div>

        <div className="about-body-col">
          <p className="about-paragraph">
            Étudiant en Systèmes Informatiques et Logiciels au Bénin, je développe des projets web
            et logiciels avec une attention particulière portée à la simplicité d’usage, à la
            fiabilité et à la clarté des interfaces.
          </p>
          <p className="about-paragraph">
            Chaque réalisation part d’un problème concret : centraliser des ressources pédagogiques
            sans friction, écouter sa musique hors ligne sans publicité, ou offrir à une activité
            une vitrine crédible et rapide.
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
  );
}
