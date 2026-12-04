import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects, projectFilters } from '../data/portfolio';
import { usePageMeta, useStructuredData } from '../hooks/usePageMeta';
import { siteConfig } from '../data/portfolio';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all');

  usePageMeta({
    title: 'Réalisations — Samson Adjaho (TchatzDev)',
    description:
      'Découvrez les réalisations web et logicielles de Samson Adjaho (TchatzDev) : TchatzKlassio, TchatzSafe, TrinaHook, Royal Group, Tchatz Music, SpeedType et ClassTrack.',
    path: '/projets',
  });

  useStructuredData('projects-list', {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Réalisations de Samson Adjaho (TchatzDev)',
    url: `${siteConfig.url}/projets`,
    author: { '@type': 'Person', name: 'Samson Adjaho', alternateName: 'TchatzDev' },
  });

  const counts = useMemo(
    () => ({
      all: projects.length,
      web: projects.filter((p) => p.group === 'web').length,
      app: projects.filter((p) => p.group === 'app').length,
    }),
    []
  );

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.group === filter)),
    [filter]
  );

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <SectionHeading
            eyebrow="Réalisations"
            title={
              <>
                Des projets conçus pour répondre à des <em>besoins réels</em>.
              </>
            }
            text="Chaque réalisation répond à une problématique concrète : organisation pédagogique, lecture musicale hors ligne, entraînement à la frappe, sensibilisation à la sécurité ou présence professionnelle."
          />
        </div>

        <div className="project-filters" role="group" aria-label="Filtrer les projets par catégorie">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-btn ${filter === f.id ? 'is-active' : ''}`}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
            >
              {f.label}
              <span className="filter-count">{counts[f.id]}</span>
            </button>
          ))}
        </div>

        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={projects.indexOf(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
