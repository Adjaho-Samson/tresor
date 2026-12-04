import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';

function ProjectDialog({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.section
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.3 }}
      >
        <button
          ref={closeRef}
          type="button"
          className="dialog-close-btn"
          onClick={onClose}
          aria-label="Fermer la fiche détaillée du projet"
        >
          <X size={20} />
        </button>

        <div
          className="dialog-hero"
          style={{
            backgroundColor: project.surface,
            borderBottomColor: 'rgba(26, 24, 22, 0.08)',
          }}
        >
          <div className="dialog-hero-meta">
            <span className="project-cat-pill">{project.category}</span>
            <span className={`project-status-pill status-${project.statusType}`}>
              <span className="status-indicator" aria-hidden="true" />
              {project.status}
            </span>
          </div>
          <h3 id="project-dialog-title" className="dialog-title">
            {project.title}
          </h3>
          <p className="dialog-lead">{project.description}</p>
        </div>

        <div className="dialog-body">
          <div className="dialog-sections-grid">
            <div className="dialog-block">
              <span className="dialog-step">01 · Présentation</span>
              <h4>Présentation du projet</h4>
              <p>{project.description}</p>
            </div>

            <div className="dialog-block">
              <span className="dialog-step">02 · Constat</span>
              <h4>Problème ou besoin identifié</h4>
              <p>{project.problem}</p>
            </div>

            <div className="dialog-block">
              <span className="dialog-step">03 · Vision</span>
              <h4>Objectif</h4>
              <p>{project.objective}</p>
            </div>

            <div className="dialog-block">
              <span className="dialog-step">04 · Réalisation</span>
              <h4>Solution développée</h4>
              <p>{project.solution}</p>
            </div>
          </div>

          {project.features?.length > 0 && (
            <div className="dialog-features">
              <h4>Fonctionnalités clés</h4>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="dialog-meta-bar">
            <div>
              <span className="dialog-meta-label">05 · Technologies utilisées</span>
              <div className="dialog-tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="dialog-meta-label">06 · État actuel</span>
              <span className={`project-status-pill status-${project.statusType}`}>
                <span className="status-indicator" aria-hidden="true" />
                {project.status}
              </span>
            </div>
          </div>

          {project.url && (
            <div className="dialog-actions">
              <a
                className="btn btn-primary"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                <Globe size={16} />
                Visiter le site officiel
                <ExternalLink size={15} />
              </a>
            </div>
          )}
        </div>
      </motion.section>
    </div>
  );
}

export default function ProjectGallery({ projects }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tout');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(
    () => ['Tout', ...new Set(projects.map((project) => project.category))],
    [projects]
  );

  const visibleProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === 'Tout' || project.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      const haystack = [
        project.title,
        project.category,
        project.description,
        project.status,
        ...(project.technologies || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [projects, category, query]);

  const hasFilters = query.trim() !== '' || category !== 'Tout';

  return (
    <div className="catalog-shell">
      <div className="catalog-toolbar">
        <div className="catalog-filters" role="group" aria-label="Filtrer les réalisations par catégorie">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-pill ${category === item ? 'is-active' : ''}`}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="catalog-search-group">
          <label className="catalog-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Rechercher un projet</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher un projet ou une techno…"
            />
          </label>
          {hasFilters && (
            <button
              type="button"
              className="reset-filters-btn"
              onClick={() => {
                setQuery('');
                setCategory('Tout');
              }}
            >
              <RotateCcw size={14} />
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      {visibleProjects.length > 0 ? (
        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                className="project-card"
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.38, delay: index * 0.05 }}
              >
                <div
                  className="project-visual-box"
                  style={{ backgroundColor: project.surface }}
                  onClick={() => setActiveProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  aria-label={`Ouvrir la fiche détaillée de ${project.title}`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt || `Aperçu de ${project.title}`}
                      loading="lazy"
                      className="project-real-img"
                    />
                  ) : (
                    <div className="project-preview-frame" style={{ '--proj-accent': project.accent }}>
                      <div className="preview-browser-bar">
                        <span />
                        <span />
                        <span />
                        <small>{project.domain}</small>
                      </div>
                      <div className="preview-canvas">
                        <span className="preview-badge">{project.category}</span>
                        <strong className="preview-title">{project.title}</strong>
                        <div className="preview-chips">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="project-visual-badges">
                    <span className={`project-status-pill status-${project.statusType}`}>
                      <span className="status-indicator" aria-hidden="true" />
                      {project.status}
                    </span>
                    {project.featured && (
                      <span className="featured-pill">
                        <Sparkles size={12} /> Phare
                      </span>
                    )}
                  </div>
                </div>

                <div className="project-card-content">
                  <div className="project-card-header">
                    <span className="project-cat-label">{project.category}</span>
                    <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tech-row">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <button
                      type="button"
                      className="card-detail-btn"
                      onClick={() => setActiveProject(project)}
                    >
                      Voir la fiche détaillée
                      <ArrowUpRight size={16} />
                    </button>

                    {project.url && (
                      <div className="card-quick-links">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visiter le site officiel de ${project.title}`}
                          title="Visiter le site officiel"
                        >
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="catalog-empty">
          <h3>Aucun projet ne correspond à votre recherche.</h3>
          <p>Essayez un autre mot-clé ou affichez toutes les catégories.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setQuery('');
              setCategory('Tout');
            }}
          >
            Afficher tous les projets
          </button>
        </div>
      )}

      <AnimatePresence>
        {activeProject && (
          <ProjectDialog
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
