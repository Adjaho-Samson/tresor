import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { FacebookIcon } from '../components/TechIcons';
import { contact, contentCreation } from '../data/portfolio';
import { usePageMeta, useStructuredData } from '../hooks/usePageMeta';
import { siteConfig } from '../data/portfolio';

export default function ContentPage() {
  usePageMeta({
    title: 'Création de contenu — Samson Adjaho (TchatzDev)',
    description:
      'L’univers de création de contenu personnel de Samson Adjaho sur Facebook : expériences, réflexions et quotidien numérique partagés avec humour. 5,3K followers.',
    path: '/creation-de-contenu',
  });

  useStructuredData('content-profile', {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: 'Création de contenu — Samson Adjaho',
    url: `${siteConfig.url}/creation-de-contenu`,
    mainEntity: {
      '@type': 'Person',
      name: 'Samson Adjaho',
      alternateName: 'TchatzDev',
      sameAs: [contact.facebook],
    },
  });

  return (
    <section className="page-section content-page">
      <div className="container">
        <div className="page-header center">
          <SectionHeading
            eyebrow="Création de contenu"
            align="center"
            title={
              <>
                Raconter le numérique autrement, avec <em>spontanéité</em>.
              </>
            }
          />
        </div>

        <motion.div
          className="content-stage"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <span className="content-circle" aria-hidden="true" />
          <span className="content-orbit" aria-hidden="true" />

          <figure className="content-portrait">
            <img
              src={contentCreation.photo || '/samson-adjaho.jpeg'}
              alt="Samson Adjaho, créateur de contenu sur Facebook"
              width={280}
              height={330}
            />
          </figure>

          <div className="orbit-item orbit-facebook" aria-hidden="true">
            <FacebookIcon size={22} />
          </div>

          <div className="orbit-item orbit-followers">
            <strong>{contentCreation.followers}</strong>
            <span>followers</span>
          </div>
        </motion.div>

        {!contentCreation.photo && (
          <p className="content-photo-note">
            Photo de profil Facebook : à compléter — portrait officiel affiché en attendant.
          </p>
        )}

        <motion.div
          className="content-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <span className="content-personal-badge">
            <FacebookIcon size={15} />
            Profil personnel · Facebook
          </span>

          <blockquote className="content-quote">« {contentCreation.text} »</blockquote>

          <p className="content-note">
            Il s’agit de mon espace personnel de création de contenu, et non d’une page officielle
            TchatzDev. Un endroit spontané pour partager le quotidien d’un développeur, sans
            formalisme.
          </p>

          <div className="content-actions">
            <a href={contact.facebook} target="_blank" rel="noreferrer" className="btn-facebook-follow">
              <FacebookIcon size={18} />
              <span>Me suivre sur Facebook</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <p className="content-since">
            {contentCreation.since
              ? `Création de contenu depuis ${contentCreation.since}.`
              : 'Création de contenu depuis : date de début à confirmer.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
