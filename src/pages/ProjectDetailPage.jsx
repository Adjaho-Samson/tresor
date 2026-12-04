import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { projects, siteConfig } from '../data/portfolio';
import { usePageMeta, useStructuredData } from '../hooks/usePageMeta';
import ProjectCard from '../components/ProjectCard';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/projets" replace />;
  }

  const similar = projects.filter((p) => p.id !== project.id && p.group === project.group).slice(0, 3);

  return <ProjectDetail project={project} similar={similar} />;
}

function ProjectDetail({ project, similar }) {
  usePageMeta({
    title: `${project.title} — Réalisations de Samson Adjaho (TchatzDev)`,
    description: project.description,
    path: `/projets/${project.slug}`,
    image: project.screenshot || '/samson-adjaho.jpeg',
    type: 'article',
  });

  useStructuredData(`project-${project.slug}`, {
    '@context': 'https://schema.org',
    '@type': project.group === 'app' ? 'SoftwareApplication' : 'CreativeWork',
    name: project.title,
    description: project.description,
    url: project.url || `${siteConfig.url}/projets/${project.slug}`,
    image: project.screenshot ? `${siteConfig.url}${project.screenshot}` : undefined,
    applicationCategory: project.group === 'app' ? 'Application' : undefined,
    author: { '@type': 'Person', name: 'Samson Adjaho', alternateName: 'TchatzDev' },
  });

  return (
    <section className="page-section project-detail">
      <div className="container">
        <Link to="/projets" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          Toutes les réalisations
        </Link>

        <motion.div
          className="project-detail-head"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="project-detail-meta-top">
            <span className="project-shot-category inline">{project.category}</span>
            <span className={`project-status status-${project.statusType}`}>{project.status}</span>
          </div>
          <h1 className="project-detail-title">{project.title}</h1>
          <p className="project-detail-lead">{project.description}</p>

          <div className="project-detail-facts">
            <div className="fact">
              <span className="fact-label">Domaine</span>
              <span className="fact-value">{project.domain}</span>
            </div>
            <div className="fact">
              <span className="fact-label">Point fort</span>
              <span className="fact-value">{project.highlight}</span>
            </div>
            <div className="fact">
              <span className="fact-label">Technologies</span>
              <span className="fact-value">{project.technologies.join(' · ')}</span>
            </div>
          </div>

          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-primary project-visit-btn">
              Visiter le site officiel
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </motion.div>

        <motion.div
          className="project-detail-shot"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          {project.screenshot ? (
            <img src={project.screenshot} alt={project.screenshotAlt} width={1440} height={900} />
          ) : (
            <div className="project-shot-placeholder large" role="img" aria-label={project.screenshotAlt}>
              {project.logo && <img src={project.logo} alt="" aria-hidden="true" className="placeholder-logo" />}
              <span className="placeholder-title">{project.title}</span>
              <span className="placeholder-note">
                Capture réelle de l’interface Android en attente — aucune image fictive n’est utilisée.
              </span>
            </div>
          )}
        </motion.div>

        <div className="project-detail-body">
          <div className="detail-block">
            <h2>Contexte &amp; besoin</h2>
            <p>{project.problem}</p>
          </div>
          <div className="detail-block">
            <h2>Objectif</h2>
            <p>{project.objective}</p>
          </div>
          <div className="detail-block">
            <h2>Solution réalisée</h2>
            <p>{project.solution}</p>
          </div>

          <div className="detail-block">
            <h2>Fonctionnalités développées</h2>
            <ul className="detail-features">
              {project.features.map((feat) => (
                <li key={feat}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.note && (
            <div className="detail-note" role="note">
              <strong>État du projet :</strong> {project.note}
            </div>
          )}

          <div className="detail-tech">
            <span className="fact-label">Technologies utilisées</span>
            <div className="project-tech-row">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-chip">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        {similar.length > 0 && (
          <div className="similar-projects">
            <h2 className="similar-title">Projets similaires</h2>
            <div className="projects-grid">
              {similar.map((p) => (
                <ProjectCard key={p.id} project={p} index={projects.indexOf(p)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
