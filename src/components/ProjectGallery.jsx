import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X, ExternalLink, CheckCircle2 } from 'lucide-react';

const filters = ['Tout', 'Application web', 'Site vitrine', 'Application', 'Expérimentation'];

function ProjectDialog({ project, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);
  if (!project) return null;
  return <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <motion.section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }}>
      <button className="icon-button dialog-close" onClick={onClose} aria-label="Fermer la fiche projet"><X size={18}/></button>
      {project.image && <img className="dialog-image" src={project.image} alt={project.imageAlt || `Aperçu du projet ${project.title}`} />}
      <div className="dialog-content"><span className="eyebrow">{project.category}</span><h2 id="dialog-title">{project.title}</h2><p className="dialog-description">{project.description}</p>
        {project.problem && <div className="dialog-block"><h3>Le besoin</h3><p>{project.problem}</p></div>}
        {project.objective && <div className="dialog-block"><h3>Objectif</h3><p>{project.objective}</p></div>}
        {project.features?.length > 0 && <div className="dialog-block"><h3>Fonctionnalités</h3><ul>{project.features.map((feature) => <li key={feature}><CheckCircle2 size={15}/>{feature}</li>)}</ul></div>}
        <div className="project-meta"><span className="status-dot"/>{project.status || 'Statut à préciser'}{project.technologies?.length > 0 && <span className="tech-list">{project.technologies.join(' · ')}</span>}</div>
        {project.url && <a className="button button-dark" href={project.url} target="_blank" rel="noreferrer">Visiter le projet <ExternalLink size={15}/></a>}
      </div>
      </motion.section>
    </div>;
}

export default function ProjectGallery({ projects }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tout');
  const [activeProject, setActiveProject] = useState(null);
  const categories = useMemo(() => ['Tout', ...new Set(projects.map((project) => project.category).filter(Boolean))], [projects]);
  const visible = useMemo(() => projects.filter((project) => {
    const matchesCategory = category === 'Tout' || project.category === category;
    const searchable = [project.title, project.description, project.category, ...(project.technologies || [])].join(' ').toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  }), [projects, category, query]);
  const options = categories.length > 1 ? categories : filters;
  return <>
    <div className="gallery-tools">
      <div className="filter-list" role="group" aria-label="Filtrer par catégorie">{options.map((item) => <button key={item} className={`filter-chip ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div>
      <label className="search-box"><Search size={17}/><span className="sr-only">Rechercher une réalisation</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un projet…" /></label>
    </div>
    {visible.length ? <motion.div className="project-grid" layout>
      <AnimatePresence mode="popLayout">{visible.map((project, i) => <motion.article className="project-card" key={project.id || project.title} layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .35, delay: i * .04 }}>
        <button className="project-open" onClick={() => setActiveProject(project)} aria-label={`Découvrir ${project.title}`}>
          <div className="project-visual">{project.image ? <img src={project.image} alt={project.imageAlt || `Aperçu de ${project.title}`} loading="lazy"/> : <div className="visual-placeholder"><span className="placeholder-monogram">{project.title.slice(0, 2).toUpperCase()}</span><span>APERÇU DU PROJET</span></div>}<span className="visual-arrow"><ArrowUpRight size={19}/></span></div>
          <div className="project-card-body"><div className="project-card-top"><span>{project.category || 'Projet'}</span><span className="project-status">{project.status || 'En cours'}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-card-bottom"><div className="tech-tags">{(project.technologies || []).slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div><span className="read-more">Étude de cas <ArrowUpRight size={14}/></span></div></div>
        </button>
      </motion.article>)}</AnimatePresence>
    </motion.div> : <div className="empty-projects"><div className="empty-orbit"><span/></div><span className="eyebrow">Le carnet est ouvert</span><h3>{projects.length ? 'Aucun résultat pour cette recherche.' : 'Les prochaines idées prennent forme.'}</h3><p>{projects.length ? 'Essayez un autre mot-clé ou réinitialisez les filtres.' : 'Les projets seront ajoutés ici au fur et à mesure, avec leur contexte, leurs choix techniques et leur état réel.'}</p>{(query || category !== 'Tout') && <button className="text-link" onClick={() => { setQuery(''); setCategory('Tout'); }}>Effacer les filtres <X size={14}/></button>}</div>}
    <AnimatePresence><ProjectDialog project={activeProject} onClose={() => setActiveProject(null)}/></AnimatePresence>
  </>;
}
