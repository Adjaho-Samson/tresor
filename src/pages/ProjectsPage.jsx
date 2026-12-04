import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);

  usePageMeta({
    title: 'Réalisations — Samson Adjaho (TchatzDev)',
    description:
      'Découvrez les réalisations web et logicielles de Samson Adjaho (TchatzDev) : TchatzKlassio, Tchatz Music, SpeedType, ClassTrack, TchatzSafe, TrinaHook et Royal Group.',
    path: '/projets',
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-editorial-header">
          <SectionHeading
            eyebrow="Réalisations"
            title="Des projets conçus pour répondre à des besoins réels."
            text="Chaque réalisation présentée ici répond à une problématique concrète : organisation pédagogique, lecture musicale hors ligne, entraînement à la frappe, sécurité ou présence professionnelle."
          />
        </div>

        <div className="projects-immersive-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`project-showcase-card ${project.featured ? 'is-featured' : ''}`}
              style={{
                '--proj-accent': project.accent,
                '--proj-surface': project.surface,
              }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <div className="project-preview-band">
                <div className="project-preview-bar">
                  <span className="preview-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="preview-domain">{project.domain}</span>
                </div>
                <div className="project-preview-body">
                  <span className="project-category-pill">{project.category}</span>
                  <h2 className="project-card-title">{project.title}</h2>
                </div>
              </div>

              <div className="project-card-content">
                <p className="project-card-desc">{project.description}</p>

                <div className="project-tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <span className={`project-status-label status-${project.statusType}`}>
                    {project.status}
                  </span>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn-project-detail"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Layers size={15} aria-hidden="true" />
                      <span>Détails</span>
                    </button>

                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-project-visit"
                      >
                        <span>Visiter</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              className="project-modal-panel"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal-header">
                <div>
                  <span className="project-category-pill">{selectedProject.category}</span>
                  <h2 id="project-modal-title" className="project-modal-title">
                    {selectedProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  className="project-modal-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fermer les détails du projet"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="project-modal-body">
                <div className="modal-info-grid">
                  <div className="modal-info-block">
                    <h3>Contexte &amp; besoin</h3>
                    <p>{selectedProject.problem}</p>
                  </div>
                  <div className="modal-info-block">
                    <h3>Objectif</h3>
                    <p>{selectedProject.objective}</p>
                  </div>
                </div>

                <div className="modal-info-block">
                  <h3>Solution proposée</h3>
                  <p>{selectedProject.solution}</p>
                </div>

                <div className="modal-info-block">
                  <h3>Fonctionnalités développées</h3>
                  <ul className="modal-features-list">
                    {selectedProject.features.map((feat) => (
                      <li key={feat}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-meta-footer">
                  <div>
                    <span className="modal-meta-label">Technologies :</span>
                    <div className="project-tech-list">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="project-tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="modal-cta-wrap">
                    <span className={`project-status-label status-${selectedProject.statusType}`}>
                      État : {selectedProject.status}
                    </span>
                    {selectedProject.url && (
                      <a
                        href={selectedProject.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-project-visit"
                      >
                        <span>Visiter le site officiel</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
