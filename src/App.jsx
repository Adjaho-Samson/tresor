import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Facebook,
  Github,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PanelsTopLeft,
  Send,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import SectionHeading from './components/SectionHeading';
import SkillBar from './components/SkillBar';
import ProjectGallery from './components/ProjectGallery';
import { contact, projects, services, skills } from './data/portfolio';

const navLinks = [
  { id: 'accueil', label: 'Accueil', href: '#accueil' },
  { id: 'apropos', label: 'À propos', href: '#apropos' },
  { id: 'competences', label: 'Compétences', href: '#competences' },
  { id: 'realisations', label: 'Réalisations', href: '#realisations' },
  { id: 'contenu', label: 'Création de contenu', href: '#contenu' },
  { id: 'services', label: 'Services', href: '#services' },
];

const serviceIcons = [PanelsTopLeft, Laptop, Code2, Smartphone, Compass];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [formState, setFormState] = useState({ status: 'idle', message: '' });

  useEffect(() => {
    const sectionIds = ['accueil', 'apropos', 'competences', 'realisations', 'contenu', 'services', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleServiceSelect = (serviceTitle) => {
    setFormValues((prev) => ({
      ...prev,
      subject: `Demande d'information : ${serviceTitle}`,
    }));
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formValues.name.trim() || formValues.name.trim().length < 2) {
      errors.name = 'Veuillez indiquer votre nom (au moins 2 caractères).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())) {
      errors.email = 'Veuillez saisir une adresse e-mail valide.';
    }
    if (!formValues.subject.trim()) {
      errors.subject = 'Veuillez préciser l’objet de votre message.';
    }
    if (!formValues.message.trim() || formValues.message.trim().length < 10) {
      errors.message = 'Veuillez rédiger un message d’au moins 10 caractères.';
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setFormState({
        status: 'error',
        message: 'Certains champs nécessitent votre attention avant l’envoi.',
      });
      return;
    }

    if (!contact.formEndpoint) {
      setFormState({
        status: 'not-configured',
        message:
          'Aucun serveur d’envoi automatique n’est encore configuré sur ce formulaire. Aucune donnée n’a été transmise. Utilisez le bouton ci-dessous pour m’envoyer directement votre message par e-mail ou sur WhatsApp.',
      });
      return;
    }

    setFormState({ status: 'sending', message: 'Envoi en cours…' });
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formValues),
      });
      if (!response.ok) throw new Error('Erreur serveur');
      setFormState({
        status: 'success',
        message: 'Votre message a bien été envoyé. Merci pour votre prise de contact !',
      });
      setFormValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setFormState({
        status: 'error',
        message: 'Impossible d’envoyer le message pour le moment. Vous pouvez me contacter directement par e-mail ou WhatsApp.',
      });
    }
  };

  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    formValues.subject || 'Prise de contact depuis le portfolio TchatzDev'
  )}&body=${encodeURIComponent(
    `Bonjour Samson,\n\nNom : ${formValues.name || '-'}\nE-mail : ${formValues.email || '-'}\n\n${formValues.message || ''}`
  )}`;

  const socialItems = [
    { label: 'GitHub', href: contact.github, icon: Github, external: true },
    { label: 'WhatsApp', href: contact.whatsappUrl, icon: MessageCircle, external: true },
    { label: 'Facebook', href: contact.facebook, icon: Facebook, external: true },
    { label: 'E-mail', href: `mailto:${contact.email}`, icon: Mail, external: false },
  ];

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      <div className="app-shell">
        <a className="skip-link" href="#main-content">
          Aller au contenu principal
        </a>

        {/* FLOATING PILL NAVIGATION */}
        <header className="nav-wrapper">
          <div className="floating-nav">
            <a href="#accueil" className="brand-logo" aria-label="TchatzDev — Accueil">
              <span className="brand-badge" aria-hidden="true">T.</span>
              <span className="brand-text">
                Tchatz<strong>Dev</strong>
              </span>
            </a>

            <nav className="desktop-nav" aria-label="Navigation principale">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              <a
                href="#contact"
                className={`nav-cta ${activeSection === 'contact' ? 'is-active' : ''}`}
              >
                Contact
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="mobile-menu-btn"
                aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                className="mobile-drawer"
                aria-label="Navigation mobile"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mobile-drawer-links">
                  {navLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      className={activeSection === item.id ? 'is-active' : ''}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                      <ArrowRight size={15} />
                    </a>
                  ))}
                  <a
                    href="#contact"
                    className="mobile-drawer-cta"
                    onClick={() => setMenuOpen(false)}
                  >
                    Me contacter
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="main-content">
          {/* HERO SECTION */}
          <section className="hero-section" id="accueil">
            <div className="container hero-container">
              <motion.div
                className="hero-intro-badge"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
              >
                <span className="pulse-dot" aria-hidden="true" />
                <span>
                  Bonjour, je suis <strong>SAMSON ADJAHO</strong> · <em>TchatzDev</em>
                </span>
              </motion.div>

              <motion.h1
                className="hero-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
              >
                Je conçois des solutions numériques{' '}
                <em>utiles</em> et pensées pour durer.
              </motion.h1>

              <motion.p
                className="hero-description"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24 }}
              >
                Étudiant en Systèmes Informatiques et Logiciels, développeur et créateur de contenu
                numérique. Je conçois des solutions numériques utiles, pensées pour répondre à des
                besoins réels.
              </motion.p>

              <motion.div
                className="hero-cta-row"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32 }}
              >
                <a href="#realisations" className="btn btn-primary">
                  Découvrir mes réalisations
                  <ArrowRight size={17} />
                </a>
                <a href="#contact" className="btn btn-secondary">
                  Parlons de votre projet
                  <ArrowUpRight size={17} />
                </a>
              </motion.div>

              {/* CENTRAL PORTRAIT STAGE */}
              <motion.div
                className="hero-stage"
                initial={{ opacity: 0, scale: 0.95, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.7 }}
              >
                <div className="hero-circle-bg" aria-hidden="true" />
                <div className="hero-ring-accent" aria-hidden="true" />

                <div className="hero-portrait-card">
                  <img
                    src="/samson-adjaho.jpeg"
                    alt="Portrait de Samson Adjaho, développeur web et logiciel connu sous le nom TchatzDev"
                    fetchPriority="high"
                  />
                </div>

                <span className="hero-float-pill pill-top-left">
                  <Code2 size={15} /> Développement Web
                </span>
                <span className="hero-float-pill pill-top-right">
                  <Smartphone size={15} /> Applications &amp; Logiciels
                </span>
                <span className="hero-float-pill pill-bottom-left">
                  <Sparkles size={15} /> Création de Contenu
                </span>
                <span className="hero-float-pill pill-bottom-right">
                  <MapPin size={15} /> Basé au Bénin
                </span>
              </motion.div>

              {/* SOCIAL BAR */}
              <motion.div
                className="hero-socials"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.52 }}
              >
                <span className="hero-socials-label">Retrouvez-moi sur</span>
                <div className="hero-social-pills">
                  {socialItems.map(({ label, href, icon: Icon, external }) => (
                    <a
                      key={label}
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                      className="social-pill"
                      aria-label={label}
                    >
                      <Icon size={16} />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* ABOUT SECTION (DARK EDITORIAL BLOCK + 2-COL PHOTO COMPOSITION) */}
          <section className="section about-section" id="apropos">
            <div className="container">
              <div className="about-panel">
                <div className="about-panel-copy">
                  <SectionHeading
                    eyebrow="À propos"
                    title={
                      <>
                        Construire des outils <em>utiles</em>, rendre la tech accessible.
                      </>
                    }
                    light
                  />

                  <div className="about-text-stack">
                    <p className="about-lead">
                      Je suis <strong>Samson Adjaho</strong>, étudiant en Licence 2 de Systèmes
                      Informatiques et Logiciels au Bénin, également connu sous le nom{' '}
                      <strong>TchatzDev</strong>.
                    </p>
                    <p>
                      Je m’intéresse au développement web, aux applications, aux logiciels, à
                      l’innovation et à la création de solutions numériques concrètes. Chaque projet
                      est pour moi une manière de résoudre un problème réel avec simplicité et
                      rigueur.
                    </p>
                    <p>
                      En parallèle, je développe du contenu éducatif autour de la programmation, de
                      l’intelligence artificielle, de la cybersécurité et des nouvelles technologies.
                      Mon objectif : concevoir des outils utiles et rendre la technologie plus
                      accessible.
                    </p>
                  </div>

                  <div className="about-actions">
                    <a href="#realisations" className="btn btn-light">
                      Explorer mon travail
                      <ArrowRight size={16} />
                    </a>
                    <a href="#services" className="btn btn-ghost-light">
                      Voir mes services
                    </a>
                  </div>
                </div>

                <div className="about-panel-visual">
                  <div className="about-photo-frame">
                    <img
                      src="/samson-adjaho.jpeg"
                      alt="Samson Adjaho — Étudiant en Systèmes Informatiques et Logiciels"
                      loading="lazy"
                    />
                  </div>

                  <motion.div
                    className="about-floating-card card-edu"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 }}
                  >
                    <span className="floating-card-icon">
                      <GraduationCap size={18} />
                    </span>
                    <div>
                      <strong>Licence 2 · SIL</strong>
                      <span>Systèmes Informatiques &amp; Logiciels</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="about-floating-card card-focus"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 }}
                  >
                    <span className="floating-card-icon">
                      <Sparkles size={18} />
                    </span>
                    <div>
                      <strong>Web · Mobile · Pédagogie</strong>
                      <span>Solutions utiles &amp; vulgarisation tech</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* SKILLS SECTION */}
          <section className="section skills-section" id="competences">
            <div className="container">
              <div className="skills-header-grid">
                <SectionHeading
                  eyebrow="Compétences"
                  title={
                    <>
                      Des bases solides pour <em>donner vie</em> aux idées.
                    </>
                  }
                  text="Les langages et technologies que j’utilise au quotidien pour concevoir des interfaces web, des applications mobiles et des outils logiciels."
                />
                <div className="skills-summary-card">
                  <span className="summary-kicker">APPROCHE TECHNIQUE</span>
                  <p>
                    Du front-end moderne aux applications Android natives, je privilégie un code
                    lisible, responsive et centré sur l’usage réel.
                  </p>
                </div>
              </div>

              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <SkillBar key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
          </section>

          {/* PROJECTS CATALOG SECTION */}
          <section className="section projects-section" id="realisations">
            <div className="container">
              <SectionHeading
                eyebrow="Réalisations"
                title={
                  <>
                    Des projets concrets, <em>pensés pour l’usage.</em>
                  </>
                }
                text="Filtrez par catégorie, recherchez par technologie et ouvrez la fiche détaillée de chaque projet pour découvrir le besoin, la solution et l’état actuel."
              />

              <ProjectGallery projects={projects} />
            </div>
          </section>

          {/* CONTENT CREATION SECTION */}
          <section className="section content-section" id="contenu">
            <div className="container">
              <motion.div
                className="content-simple-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
              >
                <SectionHeading
                  eyebrow="Création de contenu"
                  title={
                    <>
                      Au-delà du code, <em>une touche d’humour.</em>
                    </>
                  }
                />

                <p className="content-simple-lead">
                  Au-delà du code, je partage aussi mes expériences, mes réflexions et quelques
                  situations du quotidien numérique. J&apos;aime raconter ce que je vis et ce que je
                  découvre avec une touche d&apos;humour, parce que la technologie n&apos;a pas
                  toujours besoin d&apos;être racontée sérieusement.
                </p>

                <p className="content-simple-invite">
                  Envie de découvrir cet autre côté de mon univers ? Retrouve-moi sur Facebook.
                </p>

                <div className="content-simple-footer">
                  <a
                    href={contact.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <Facebook size={17} />
                    Me suivre sur Facebook
                    <ArrowUpRight size={16} />
                  </a>
                  <span className="content-fb-note">
                    Profil Facebook personnel de {contact.facebookName}
                  </span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* SERVICES SECTION */}
          <section className="section services-section" id="services">
            <div className="container">
              <SectionHeading
                eyebrow="Services"
                title={
                  <>
                    Comment je peux vous <em>accompagner.</em>
                  </>
                }
                text="Des prestations claires et adaptées pour concrétiser votre présence en ligne, votre portfolio ou votre outil numérique."
              />

              <div className="services-grid">
                {services.map((service, index) => {
                  const Icon = serviceIcons[index % serviceIcons.length];
                  return (
                    <motion.article
                      key={service.number}
                      className="service-card"
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <div className="service-card-head">
                        <span className="service-icon-box">
                          <Icon size={21} />
                        </span>
                        <span className="service-num">{service.number}</span>
                      </div>

                      <h3>{service.title}</h3>
                      <p>{service.description}</p>

                      <div className="service-tags">
                        {service.deliverables.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>

                      <button
                        type="button"
                        className="service-cta-btn"
                        onClick={() => handleServiceSelect(service.title)}
                      >
                        Discuter de ce service
                        <ArrowUpRight size={16} />
                      </button>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* BORDEAUX CTA BANNER (INSPIRED BY ROGER NEALIX) */}
          <section className="section cta-banner-section" aria-label="Appel à l'action">
            <div className="container">
              <motion.div
                className="cta-banner"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
              >
                <div className="cta-banner-copy">
                  <span className="cta-banner-eyebrow">PRÊT À DÉMARRER ?</span>
                  <h2>
                    Votre projet pourrait être le prochain. <em>Parlons-en.</em>
                  </h2>
                  <p>
                    Site vitrine, portfolio professionnel, outil web ou application : échangeons sur
                    votre besoin et construisons une solution claire et utile.
                  </p>
                  <div className="cta-banner-actions">
                    <a href="#contact" className="btn btn-light">
                      Me contacter
                      <ArrowRight size={16} />
                    </a>
                    <a href="#services" className="btn btn-ghost-light">
                      Découvrir mes services
                    </a>
                  </div>
                </div>

                <div className="cta-banner-visual">
                  <div className="cta-portrait-wrap">
                    <img
                      src="/samson-adjaho.jpeg"
                      alt="Samson Adjaho — TchatzDev"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* CONTACT SECTION */}
          <section className="section contact-section" id="contact">
            <div className="container">
              <div className="contact-grid">
                <div className="contact-info">
                  <SectionHeading
                    eyebrow="Contact"
                    title={
                      <>
                        Échangeons autour de <em>votre idée.</em>
                      </>
                    }
                    text="Vous avez un projet, une question ou une opportunité ? Contactez-moi directement via le canal qui vous convient le mieux."
                  />

                  <div className="contact-cards-list">
                    <a href={`mailto:${contact.email}`} className="contact-channel-card">
                      <span className="channel-icon">
                        <Mail size={20} />
                      </span>
                      <div>
                        <small>E-mail</small>
                        <strong>{contact.email}</strong>
                      </div>
                      <ArrowUpRight size={17} className="channel-arrow" />
                    </a>

                    <a
                      href={contact.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-channel-card is-whatsapp"
                    >
                      <span className="channel-icon">
                        <MessageCircle size={20} />
                      </span>
                      <div>
                        <small>WhatsApp (conversation directe)</small>
                        <strong>{contact.whatsappDisplay}</strong>
                      </div>
                      <ArrowUpRight size={17} className="channel-arrow" />
                    </a>

                    <a
                      href={contact.github}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-channel-card"
                    >
                      <span className="channel-icon">
                        <Github size={20} />
                      </span>
                      <div>
                        <small>GitHub</small>
                        <strong>github.com/Adjaho-Samson</strong>
                      </div>
                      <ArrowUpRight size={17} className="channel-arrow" />
                    </a>

                    <a
                      href={contact.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-channel-card"
                    >
                      <span className="channel-icon">
                        <Facebook size={20} />
                      </span>
                      <div>
                        <small>Facebook (création de contenu)</small>
                        <strong>{contact.facebookName}</strong>
                      </div>
                      <ArrowUpRight size={17} className="channel-arrow" />
                    </a>
                  </div>
                </div>

                <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
                  <div className="form-card-header">
                    <h3>Envoyer un message</h3>
                    <span>* Champs obligatoires</span>
                  </div>

                  <div className="form-row-2">
                    <div className="form-field">
                      <label htmlFor="contact-name">Nom complet *</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formValues.name}
                        onChange={updateField}
                        placeholder="Votre nom"
                        autoComplete="name"
                        aria-invalid={Boolean(formErrors.name)}
                      />
                      {formErrors.name && <span className="field-error">{formErrors.name}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email">Adresse e-mail *</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formValues.email}
                        onChange={updateField}
                        placeholder="nom@exemple.com"
                        autoComplete="email"
                        aria-invalid={Boolean(formErrors.email)}
                      />
                      {formErrors.email && <span className="field-error">{formErrors.email}</span>}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-subject">Objet *</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formValues.subject}
                      onChange={updateField}
                      placeholder="Ex. Création de site vitrine, projet web…"
                      aria-invalid={Boolean(formErrors.subject)}
                    />
                    {formErrors.subject && <span className="field-error">{formErrors.subject}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message">Message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formValues.message}
                      onChange={updateField}
                      placeholder="Décrivez brièvement votre besoin, votre projet ou votre question…"
                      aria-invalid={Boolean(formErrors.message)}
                    />
                    {formErrors.message && <span className="field-error">{formErrors.message}</span>}
                  </div>

                  {formState.message && (
                    <div className={`form-alert alert-${formState.status}`} role="status">
                      {formState.status === 'success' ? (
                        <CheckCircle2 size={18} />
                      ) : (
                        <AlertCircle size={18} />
                      )}
                      <div>
                        <p>{formState.message}</p>
                        {formState.status === 'not-configured' && (
                          <div className="alert-quick-actions">
                            <a href={mailtoHref} className="btn btn-primary btn-sm">
                              <Mail size={14} /> Envoyer par e-mail
                            </a>
                            <a
                              href={`${contact.whatsappUrl}?text=${encodeURIComponent(
                                `Bonjour Samson, je vous contacte au sujet de : ${formValues.subject || 'un projet'}. ${formValues.message}`
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-outline btn-sm"
                            >
                              <MessageCircle size={14} /> Ouvrir WhatsApp
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="form-submit-row">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={formState.status === 'sending'}
                    >
                      {formState.status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
                      <Send size={16} />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="site-footer">
          <div className="container footer-inner">
            <a href="#accueil" className="brand-logo">
              <span className="brand-badge" aria-hidden="true">T.</span>
              <span className="brand-text">
                Tchatz<strong>Dev</strong>
              </span>
            </a>

            <p className="footer-copy">
              © {new Date().getFullYear()} Samson Adjaho — TchatzDev · Développeur Web &amp; Logiciel au Bénin.
            </p>

            <a href="#accueil" className="footer-top-link">
              Retour en haut
              <ArrowUpRight size={15} />
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
