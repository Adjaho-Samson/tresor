import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { services } from '../data/portfolio';
import { usePageMeta, useStructuredData } from '../hooks/usePageMeta';
import { siteConfig } from '../data/portfolio';

export default function ServicesPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'Services — Samson Adjaho (TchatzDev)',
    description:
      'Création de sites web, sites vitrines, portfolios professionnels, solutions web sur mesure, développement d’applications et accompagnement numérique au Bénin.',
    path: '/services',
  });

  useStructuredData('services', {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'TchatzDev — Samson Adjaho',
    areaServed: 'BJ',
    address: { '@type': 'PostalAddress', addressLocality: 'Porto-Novo', addressCountry: 'BJ' },
    url: `${siteConfig.url}/services`,
    makesOffer: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.solution },
    })),
  });

  const handleContact = (title) => {
    navigate('/contact', { state: { subject: `Demande d’information : ${title}` } });
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                Des solutions numériques pensées pour votre <em>besoin réel</em>.
              </>
            }
            text="Chaque projet est abordé avec méthode : comprendre votre objectif, concevoir une solution adaptée et vous livrer un outil fiable et durable."
          />
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.06 }}
            >
              <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="service-title">{service.title}</h2>

              <div className="service-blocks">
                <div className="service-block">
                  <span className="service-block-label">Votre besoin</span>
                  <p>{service.need}</p>
                </div>
                <div className="service-block">
                  <span className="service-block-label">Ce que je réalise</span>
                  <p>{service.solution}</p>
                </div>
                <div className="service-block is-value">
                  <span className="service-block-label">Valeur apportée</span>
                  <p>{service.value}</p>
                </div>
              </div>

              <button type="button" className="service-cta" onClick={() => handleContact(service.title)}>
                <span>{service.cta}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
