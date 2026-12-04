import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Code2, Smartphone, PanelsTopLeft, Laptop, Compass, Sparkles, Linkedin, Github, Facebook, Mail, Send, CheckCircle2, AlertCircle, ExternalLink, MessageCircle, MoveUpRight } from 'lucide-react';
import SectionHeading from './components/SectionHeading';
import ProjectGallery from './components/ProjectGallery';
import { contact, posts, projects, skills } from './data/portfolio';

const navItems = [['À propos', '#apropos'], ['Compétences', '#competences'], ['Réalisations', '#realisations'], ['Contenu', '#contenu'], ['Services', '#services']];
const services = [
  { icon: PanelsTopLeft, number: '01', title: 'Sites web & vitrines', text: 'Des présences en ligne soignées, pensées pour présenter une activité et rendre l’information claire.' },
  { icon: Laptop, number: '02', title: 'Portfolios professionnels', text: 'Une identité numérique sur mesure pour raconter un parcours, mettre en valeur un travail et faciliter les prises de contact.' },
  { icon: Code2, number: '03', title: 'Solutions web personnalisées', text: 'Des interfaces et fonctionnalités conçues autour d’un besoin concret, avec une attention portée à l’usage.' },
  { icon: Smartphone, number: '04', title: 'Applications & logiciels', text: 'Exploration et développement d’outils numériques adaptés au contexte et aux objectifs du projet.' },
  { icon: Compass, number: '05', title: 'Accompagnement numérique', text: 'Un échange pour clarifier une idée, structurer les étapes et avancer vers une solution réalisable.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ status: 'idle', message: '' });
  const [formValues, setFormValues] = useState({ name: '', email: '', subject: '', message: '' });
  const handleForm = async (event) => {
    event.preventDefault();
    if (!contact.formEndpoint) {
      setFormState({ status: 'not-configured', message: 'Le formulaire n’est pas encore relié à un service de traitement. Aucune donnée n’a été envoyée ni enregistrée.' });
      return;
    }
    setFormState({ status: 'sending', message: 'Envoi en cours…' });
    try {
      const response = await fetch(contact.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(formValues) });
      if (!response.ok) throw new Error('Réponse du serveur invalide');
      setFormState({ status: 'success', message: 'Votre message a bien été envoyé. Merci pour votre prise de contact.' });
      setFormValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setFormState({ status: 'error', message: 'L’envoi a échoué. Vérifiez votre connexion ou réessayez plus tard.' });
    }
  };
  const updateField = (event) => setFormValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  const socialLinks = [
    { key: 'email', label: 'E-mail', icon: Mail, href: contact.email ? `mailto:${contact.email}` : '' },
    { key: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, href: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}` : '' },
    { key: 'github', label: 'GitHub', icon: Github, href: contact.github },
    { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: contact.linkedin },
    { key: 'facebook', label: 'Facebook', icon: Facebook, href: contact.facebook },
  ];
  return <MotionConfig reducedMotion="user" transition={{ duration: .55, ease: [.22, 1, .36, 1] }}>
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="TchatzDev, accueil"><span className="brand-mark">T<span>.</span></span><span className="brand-word">TCHATZ<span>DEV</span></span></a>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navigation principale">
          {navItems.map(([label, href], i) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><span className="nav-number">0{i + 1}</span>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Parlons d’un projet <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-grain" aria-hidden="true"/><div className="hero-glow" aria-hidden="true"/>
          <div className="hero-copy">
            <motion.div className="hero-kicker" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><span className="live-dot"/> DÉVELOPPEUR & CRÉATEUR NUMÉRIQUE <span className="kicker-line"/></motion.div>
            <motion.p className="hero-name" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18 }}>SAMSON ADJAHO</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .27 }}>Je donne vie aux idées <em>grâce à la technologie.</em></motion.h1>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .42 }}>Étudiant en systèmes informatiques et logiciels, développeur et créateur de solutions numériques au Bénin. J’imagine et construis des expériences utiles, pensées pour répondre à des besoins réels.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .52 }}><a className="button button-light" href="#realisations">Explorer mes réalisations <ArrowRight size={16}/></a><a className="button button-quiet" href="#apropos">Mon univers <ArrowDown size={15}/></a></motion.div>
            <motion.div className="hero-footnote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}><span className="tiny-rule"/> Basé au Bénin <span className="footnote-sep">/</span> Disponible pour échanger</motion.div>
          </div>
          <motion.div className="hero-portrait-wrap" initial={{ opacity: 0, scale: .96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .9, delay: .2 }}>
            <div className="portrait-frame"><img src="/samson-adjaho.jpeg" alt="Portrait de Samson Adjaho, développeur connu sous le nom TchatzDev" fetchPriority="high"/><span className="portrait-shade"/></div>
            <div className="portrait-label"><span className="portrait-label-top">SALUT, MOI C’EST</span><strong>TchatzDev</strong><span className="label-spark">✳</span></div>
            <div className="portrait-caption"><span>DES IDÉES.</span><span>DU CODE.</span><span>DE L’IMPACT.</span></div>
            <div className="portrait-index">01 <span>/</span> 07</div>
          </motion.div>
          <a className="scroll-cue" href="#apropos" aria-label="Défiler vers la section À propos"><span>FAIRE DÉFILER</span><span className="scroll-line"/></a>
          <span className="hero-side-note">CURIOSITÉ · CRÉATION · TECHNOLOGIE</span>
        </section>

        <section className="section about-section" id="apropos">
          <div className="section-aside"><span className="aside-label">01 — QUI JE SUIS</span><span className="aside-vertical">TCHATZDEV / PORTFOLIO PERSONNEL</span></div>
          <div className="about-content"><SectionHeading index="01" eyebrow="À propos" title={<>Construire avec <em>intention.</em></>} text="La technologie n’a de sens que lorsqu’elle répond à quelque chose de concret."/>
            <div className="about-columns"><div className="about-main-copy"><p className="lead-copy">Je suis <strong>Samson Adjaho</strong>, étudiant en Licence 2 de Systèmes Informatiques et Logiciels, développeur et créateur de solutions numériques.</p><p>Mon parcours se construit au croisement de l’apprentissage et de la pratique. Je m’intéresse à la conception de sites web, d’applications et d’outils qui rendent les usages plus simples et les idées plus accessibles.</p></div><div className="about-side-copy"><span className="quote-mark">“</span><p>Comprendre le besoin. Imaginer une réponse. La façonner, ligne après ligne.</p><div className="signature-line"><span/> MA FAÇON D’ABORDER LE NUMÉRIQUE</div></div></div>
            <div className="about-bottom"><div><span className="small-overline">EN CE MOMENT</span><p>Étudiant · Licence 2<br/>Systèmes Informatiques & Logiciels</p></div><div><span className="small-overline">MES CENTRES D’INTÉRÊT</span><p>Développement · Innovation<br/>Vulgarisation informatique</p></div><a href="#competences" className="round-link" aria-label="Découvrir les compétences"><ArrowDown size={18}/></a></div>
          </div>
        </section>

        <section className="section skills-section" id="competences">
          <div className="skills-top"><SectionHeading index="02" eyebrow="Outils & langages" title={<>Les outils pour <em>concrétiser.</em></>} text="Un socle technique en développement web et logiciel, que je continue de faire évoluer."/><div className="skills-note"><span className="note-icon"><Sparkles size={16}/></span><p>Chaque projet est l’occasion d’apprendre, d’expérimenter et de choisir la bonne approche.</p></div></div>
          <div className="skills-board">{skills.map((skill, index) => <motion.div className="skill-row" key={skill.name} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .35 }} transition={{ delay: index * .08 }}><span className="skill-index">0{index + 1}</span><div className="skill-name-wrap"><h3>{skill.name}</h3><span>{skill.label}</span></div><div className="skill-meter" aria-label={skill.level == null ? `${skill.name}, niveau à renseigner` : `${skill.name}, ${skill.level} pour cent`}><span className={`meter-track ${skill.level == null ? 'meter-unrated' : ''}`}><motion.span className="meter-fill" initial={{ scaleX: 0 }} whileInView={{ scaleX: skill.level == null ? 0 : skill.level / 100 }} viewport={{ once: true }} transition={{ duration: 1, delay: .2 + index * .08 }}/></span>{skill.level == null ? <span className="skill-value skill-value-empty">À renseigner</span> : <motion.span className="skill-value" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: .4 + index * .08 }}>{skill.level}%</motion.span>}</div></motion.div>)}</div>
          <p className="skills-disclaimer"><span>*</span> Les niveaux d’auto-évaluation ne sont pas renseignés afin de ne pas afficher de maîtrise arbitraire.</p>
        </section>

        <section className="section work-section" id="realisations">
          <div className="work-heading-row"><SectionHeading index="03" eyebrow="Le travail en mouvement" title={<>Des projets, des <em>possibilités.</em></>} text="Chaque réalisation raconte un besoin, un chemin de conception et des choix techniques."/><div className="work-stamp"><span>FAIT AVEC</span><strong>INTENTION</strong><span>ET CURIOSITÉ <Sparkles size={12}/></span></div></div>
          <ProjectGallery projects={projects}/>
        </section>

        <section className="content-section" id="contenu">
          <div className="content-inner"><div className="content-copy"><SectionHeading index="04" eyebrow="Création de contenu" title={<>Partager pour <em>transmettre.</em></>} text="En parallèle du code, je crée du contenu pour rendre l’informatique plus accessible."/><p>Développement, intelligence artificielle, cybersécurité, programmation et nouvelles technologies : je partage autour de sujets qui éveillent la curiosité et donnent envie de comprendre.</p><a className="button button-light" href={contact.facebook} target="_blank" rel="noreferrer">Retrouver Samson sur Facebook <ArrowUpRight size={16}/></a><span className="facebook-note"><Facebook size={14}/> Profil Facebook personnel de Samson Adjaho</span></div>
            <div className="content-showcase"><div className="content-card-head"><span>LE CARNET DE CONTENU</span><span className="card-counter">{String(posts.length).padStart(2, '0')} / POSTS</span></div>{posts.length ? <div className="post-grid">{posts.map((post) => <a className="post-card" key={post.url} href={post.url} target="_blank" rel="noreferrer">{post.image && <img src={post.image} alt={post.imageAlt || ''} loading="lazy"/>}<span className="post-date">{post.date || 'Publication'}</span><h3>{post.text}</h3><ArrowUpRight size={17}/></a>)}</div> : <div className="posts-empty"><div className="post-symbol">t<span>.</span></div><div><span className="small-overline">LES PUBLICATIONS ARRIVENT ICI</span><p>Un espace prêt à accueillir les vrais contenus, sans inventer de posts ni de statistiques.</p></div><a className="circle-arrow" href={contact.facebook} target="_blank" rel="noreferrer" aria-label="Ouvrir le profil Facebook de Samson Adjaho"><ArrowUpRight size={18}/></a></div>}<div className="content-card-footer"><span>PROGRAMMATION · IA · CYBERSÉCURITÉ</span><span>BENIN <span className="benin-dot">●</span></span></div></div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="services-heading"><SectionHeading index="05" eyebrow="Ce que je peux apporter" title={<>De l’idée à <em>l’expérience.</em></>} text="Des services numériques pour faire avancer une présence, une idée ou un projet."/><p className="service-intro">Vous avez une idée en tête ? Parlons de vos besoins et voyons comment lui donner forme.</p></div>
          <div className="services-list">{services.map(({ icon: Icon, number, title, text }) => <motion.article className="service-item" key={number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ delay: Number(number) * .05 }}><span className="service-number">{number}</span><span className="service-icon"><Icon size={20}/></span><div className="service-copy"><h3>{title}</h3><p>{text}</p></div><a href="#contact" className="service-arrow" aria-label={`Discuter de : ${title}`}><MoveUpRight size={18}/></a></motion.article>)}</div>
          <div className="services-bottom"><span>UNE IDÉE À EXPLORER ?</span><a href="#contact">Échangeons ensemble <ArrowRight size={15}/></a></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-backdrop" aria-hidden="true"><span>CONTACT</span></div><div className="contact-inner">
            <div className="contact-intro"><span className="eyebrow"><span className="eyebrow-mark">06</span> Faisons connaissance</span><h2>Une idée en tête ?<br/><em>Écrivons la suite.</em></h2><p>Parlez-moi de ce que vous aimeriez construire, améliorer ou simplement explorer. Je serai ravi d’en discuter.</p><div className="contact-socials"><span className="small-overline">RETROUVEZ-MOI</span><div>{socialLinks.filter((link) => link.href).map(({ key, label, icon: Icon, href }) => <a key={key} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} aria-label={label} title={label}><Icon size={18}/></a>)}</div><p className="contact-social-note">{contact.email || contact.whatsapp || contact.github || contact.linkedin ? 'Les coordonnées affichées sont configurées.' : 'Les autres coordonnées seront ajoutées dès qu’elles seront disponibles.'}</p></div></div>
            <form className="contact-form" onSubmit={handleForm}>
              <div className="form-heading"><span>VOTRE MESSAGE</span><span className="form-asterisk">* Champs obligatoires</span></div>
              <div className="form-grid"><label>Nom <span>*</span><input name="name" value={formValues.name} onChange={updateField} required autoComplete="name" placeholder="Votre nom"/></label><label>Adresse e-mail <span>*</span><input name="email" type="email" value={formValues.email} onChange={updateField} required autoComplete="email" placeholder="nom@exemple.com"/></label></div>
              <label>Objet <span>*</span><input name="subject" value={formValues.subject} onChange={updateField} required placeholder="Le sujet de votre message"/></label>
              <label>Message <span>*</span><textarea name="message" value={formValues.message} onChange={updateField} required rows="4" placeholder="Quelques mots sur votre idée ou votre projet…"/></label>
              {formState.message && <div className={`form-feedback ${formState.status}`} role="status">{formState.status === 'success' ? <CheckCircle2 size={17}/> : <AlertCircle size={17}/>}<span>{formState.message}</span></div>}
              <div className="form-bottom"><button type="submit" className="button button-light" disabled={formState.status === 'sending'}>{formState.status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'} <Send size={15}/></button><span><span className="privacy-dot"/> Vos informations restent confidentielles</span></div>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer"><a className="footer-brand" href="#accueil"><span className="brand-mark">T<span>.</span></span><span>TchatzDev</span></a><span>© {new Date().getFullYear()} Samson Adjaho. Conçu avec curiosité au Bénin.</span><a href="#accueil" className="back-top">RETOUR EN HAUT <ArrowUpRight size={14}/></a></footer>
    </div>
  </MotionConfig>;
}
export default App;
