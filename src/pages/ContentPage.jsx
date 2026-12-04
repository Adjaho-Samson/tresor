import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { FacebookIcon } from '../components/TechIcons';
import { contact } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContentPage() {
  usePageMeta({
    title: 'Création de contenu — Samson Adjaho (TchatzDev)',
    description:
      'Découvrez l’univers de création de contenu personnel de Samson Adjaho sur Facebook : expériences, réflexions et quotidien numérique avec humour.',
    path: '/creation-de-contenu',
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-editorial-header">
          <SectionHeading
            eyebrow="Création de contenu"
            title="Raconter le numérique autrement, avec spontanéité."
          />
        </div>

        <motion.div
          className="content-facebook-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="content-photo-col">
            <div className="content-photo-frame">
              <img
                src="/samson-adjaho.jpeg"
                alt="Photo de profil de Samson Adjaho pour sa création de contenu sur Facebook"
                className="content-photo"
              />
            </div>
          </div>

          <div className="content-copy-col">
            <div className="content-platform-badge">
              <FacebookIcon size={18} />
              <span>Compte personnel · Facebook</span>
            </div>

            <blockquote className="content-quote">
              « Au-delà du code, je partage aussi mes expériences, mes réflexions et quelques
              situations du quotidien numérique. J&apos;aime raconter ce que je vis et ce que je
              découvre avec une touche d&apos;humour, parce que la technologie n&apos;a pas
              toujours besoin d&apos;être racontée sérieusement. »
            </blockquote>

            <p className="content-note">
              Un espace personnel, spontané et accessible pour partager la réalité du quotidien
              d’un développeur et étudiant en informatique, sans formalisme excessif.
            </p>

            <div className="content-cta-row">
              <a
                href={contact.facebook}
                target="_blank"
                rel="noreferrer"
                className="btn-facebook-follow"
              >
                <FacebookIcon size={18} />
                <span>Me suivre sur Facebook</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
