import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ProjectCard = forwardRef(function ProjectCard({ project, index = 0 }, ref) {
  return (
    <motion.article
      ref={ref}
      className="project-card"
      style={{ '--proj-accent': project.accent, '--proj-surface': project.surface }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      layout
    >
      <Link to={`/projets/${project.slug}`} className="project-card-link" aria-label={`Voir la fiche détaillée de ${project.title}`}>
        <div className="project-shot">
          {project.screenshot ? (
            <img
              src={project.screenshot}
              alt={project.screenshotAlt}
              loading="lazy"
              width={1440}
              height={900}
            />
          ) : (
            <div className="project-shot-placeholder" role="img" aria-label={project.screenshotAlt}>
              {project.logo && <img src={project.logo} alt="" aria-hidden="true" className="placeholder-logo" />}
              <span className="placeholder-title">{project.title}</span>
              <span className="placeholder-note">Capture de l’interface Android à venir</span>
            </div>
          )}
          <span className="project-shot-category">{project.category}</span>
        </div>

        <div className="project-card-body">
          <div className="project-card-head">
            <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
            <span className={`project-status status-${project.statusType}`}>{project.status}</span>
          </div>

          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-desc">{project.description}</p>

          <div className="project-tech-row">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-chip">{tech}</span>
            ))}
          </div>

          <div className="project-card-foot">
            <span className="project-highlight">{project.highlight}</span>
            <span className="project-detail-cta">
              Voir la fiche
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
});

export default ProjectCard;
