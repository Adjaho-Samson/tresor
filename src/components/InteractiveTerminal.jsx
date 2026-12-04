import { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Terminal as TerminalIcon } from 'lucide-react';
import { skillGroups, projects, services, contact, contentCreation } from '../data/portfolio';

const COMMANDS = ['whoami', 'skills', 'projects', 'services', 'contact', 'content', 'about', 'help', 'clear'];

const INITIAL_HISTORY = [
  {
    id: 'init',
    command: 'tchatzdev-cli --interactive',
    output: [
      'TchatzDev CLI v2.0 — Interface interactive de découverte du portfolio.',
      'Tapez « help » pour afficher les commandes disponibles.',
    ],
  },
];

export default function InteractiveTerminal() {
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histPointer, setHistPointer] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollBottom = () => {
    requestAnimationFrame(() => {
      if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    });
  };

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const go = (path) => {
    setTimeout(() => navigate(path), 450);
  };

  const execute = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [...prev, raw.trim()]);
    setHistPointer(-1);

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let output = [];
    switch (cmd) {
      case 'whoami':
        output = [
          'Samson Adjaho — TchatzDev',
          'Développeur web & logiciel · Étudiant en Systèmes Informatiques et Logiciels.',
          'Basé à Porto-Novo, Bénin · Disponible pour des projets à distance.',
        ];
        break;
      case 'skills':
        output = [
          'Compétences (5 domaines) :',
          ...skillGroups.map((g) => `  ${g.title} : ${g.skills.join(', ')}`),
        ];
        scrollToSection('competences');
        break;
      case 'about':
        output = [
          'À propos : allier rigueur technique et utilité concrète.',
          'Des projets web et logiciels pensés pour des besoins réels.',
          '→ Section À propos de l’accueil.',
        ];
        scrollToSection('apropos');
        break;
      case 'projects':
        output = [
          `${projects.length} réalisations :`,
          ...projects.map((p) => `  • ${p.title} — ${p.category} (${p.status})`),
          '→ Ouverture de la page Réalisations…',
        ];
        go('/projets');
        break;
      case 'services':
        output = [
          'Services proposés :',
          ...services.map((s) => `  • ${s.title}`),
          '→ Ouverture de la page Services…',
        ];
        go('/services');
        break;
      case 'content':
        output = [
          'Création de contenu sur Facebook (profil personnel).',
          `${contentCreation.followers} followers · expériences, réflexions et quotidien numérique.`,
          '→ Ouverture de la page Création de contenu…',
        ];
        go('/creation-de-contenu');
        break;
      case 'contact':
        output = [
          `Email : ${contact.email}`,
          `WhatsApp : ${contact.whatsappNumber}`,
          '→ Ouverture de la page Contact…',
        ];
        go('/contact');
        break;
      case 'help':
        output = [
          'Commandes disponibles :',
          '  whoami    — Mon identité',
          '  about     — Section À propos',
          '  skills    — Mes compétences',
          '  projects  — Mes réalisations',
          '  services  — Mes services',
          '  content   — Ma création de contenu',
          '  contact   — Me contacter',
          '  clear     — Effacer le terminal',
          'Astuce : ↑ / ↓ pour parcourir l’historique.',
        ];
        break;
      default:
        output = [
          `Commande introuvable : « ${raw.trim()} ».`,
          'Tapez « help » pour voir les commandes disponibles.',
        ];
    }

    setHistory((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, command: raw.trim(), output }]);
    scrollBottom();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!input.trim()) return;
    execute(input);
    setInput('');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = histPointer === -1 ? cmdHistory.length - 1 : Math.max(0, histPointer - 1);
      setHistPointer(next);
      setInput(cmdHistory[next]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (histPointer === -1) return;
      const next = histPointer + 1;
      if (next >= cmdHistory.length) {
        setHistPointer(-1);
        setInput('');
      } else {
        setHistPointer(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <div
      className="terminal-shell"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Terminal interactif TchatzDev CLI"
    >
      <div className="terminal-header">
        <div className="terminal-dots" aria-hidden="true">
          <span className="t-dot t-dot-red" />
          <span className="t-dot t-dot-amber" />
          <span className="t-dot t-dot-green" />
        </div>
        <div className="terminal-title">
          <TerminalIcon size={14} aria-hidden="true" />
          <span>tchatzdev-cli — bash</span>
        </div>
        <span className="terminal-badge">interactif</span>
      </div>

      <div className="terminal-body" ref={bodyRef}>
        {history.map((entry) => (
          <div key={entry.id} className="terminal-entry">
            <div className="terminal-line">
              <span className="terminal-prompt">tchatz@tchatz:~$</span>
              <span className="terminal-cmd">{entry.command}</span>
            </div>
            {entry.output.map((line, idx) => (
              <div key={idx} className="terminal-output">{line}</div>
            ))}
          </div>
        ))}

        <form onSubmit={handleSubmit} className="terminal-input-row">
          <label htmlFor="tchatz-cli-input" className="sr-only">Saisir une commande dans le terminal</label>
          <span className="terminal-prompt" aria-hidden="true">tchatz@tchatz:~$</span>
          <input
            ref={inputRef}
            id="tchatz-cli-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tapez une commande (ex : whoami, help, projects)…"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            className="terminal-input"
          />
        </form>
      </div>

      <div className="terminal-quickbar" aria-label="Raccourcis de commandes">
        {COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="terminal-chip"
            onClick={(e) => {
              e.stopPropagation();
              execute(cmd);
              inputRef.current?.focus();
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
