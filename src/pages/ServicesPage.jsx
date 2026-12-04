import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Compass,
  Globe,
  Laptop,
  PanelsTopLeft,
  Smartphone,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { services } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';

const serviceIcons = [Globe, PanelsTopLeft, Laptop, Code2, Smartphone, Compass];

export default function ServicesPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'Services — Samson Adjaho (TchatzDev)',
    description:
      'Création de sites web, sites vitrines, portfolios professionnels, solutions web sur mesure, applications Android et accompagnement numérique au Bénin.',
    path: '/services',
  });

  const handleContactService = (serviceTitle) => {
    navigate('/contact', {
      state: { subject: `Demande d'information : ${serviceTitle}` },
    });
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-editorial-header">
          <SectionHeading
            eyebrow="Services"
            title="Des solutions numériques pensées pour votre besoin réel."
            text="Chaque projet est abordé avec méthode : comprendre votre objectif, concevoir une solution adaptée et vous livrer un outil fiable et durable."
          />
        </div>

        <div className="services-structured-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] || Code2;
            return (
              <motion.article
                key={service.id}
                className="service-detail-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <div className="service-card-head">
                  <span className="service-icon-badge" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h2 className="service-card-title">{service.title}</h2>
                </div>

                <div className="service-card-blocks">
                  <div className="service-info-row">
                    <span className="service-row-label">Votre besoin</span>
                    <p>{service.need}</p>
                  </div>
                  <div className="service-info-row">
                    <span className="service-row-label">Ce que je réalise</span>
                    <p>{service.solution}</p>
                  </div>
                  <div className="service-info-row is-value">
                    <span className="service-row-label">Valeur apportée</span>
                    <p>{service.value}</p>
                  </div>
                </div>

                <div className="service-card-action">
                  <button
                    type="button"
                    className="btn-service-cta"
                    onClick={() => handleContactService(service.title)}
                  >
                    <span>{service.cta}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
