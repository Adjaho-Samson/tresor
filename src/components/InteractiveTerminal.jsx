import { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Terminal as TerminalIcon } from 'lucide-react';

const AVAILABLE_COMMANDS = [
  'whoami',
  'skills',
  'projects',
  'services',
  'contact',
  'content',
  'about',
  'help',
  'clear',
];

const INITIAL_HISTORY = [
  {
    id: 'init-1',
    command: 'tchatzdev-cli --interactive',
    output: [
      'TchatzDev CLI v2.0 — Interface interactive sécurisée.',
      'Tapez « help » pour afficher les commandes disponibles.',
    ],
  },
];

export default function InteractiveTerminal() {
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const executeCommand = (rawCommand) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let output = [];

    switch (cmd) {
      case 'whoami':
        output = [
          'Samson Adjaho (TchatzDev)',
          'Développeur web et logiciel, étudiant en Systèmes Informatiques et Logiciels.',
          'Basé au Bénin, disponible pour des projets à distance.',
        ];
        break;
      case 'help':
        output = [
          'Commandes disponibles :',
          '  whoami    — Présenter mon identité',
          '  about     — Accéder à la section À propos',
          '  skills    — Accéder à la section Compétences',
          '  projects  — Ouvrir la page des réalisations',
          '  services  — Ouvrir la page des services',
          '  content   — Ouvrir la page création de contenu',
          '  contact   — Ouvrir la page contact',
          '  clear     — Effacer l’historique du terminal',
        ];
        break;
      case 'about':
        output = ['Navigation vers la section À propos...'];
        scrollToSection('apropos');
        break;
      case 'skills':
        output = ['Navigation vers la section Compétences...'];
        scrollToSection('competences');
        break;
      case 'projects':
        output = ['Ouverture de la page Réalisations (/projets)...'];
        navigate('/projets');
        break;
      case 'services':
        output = ['Ouverture de la page Services (/services)...'];
        navigate('/services');
        break;
      case 'content':
        output = ['Ouverture de la page Création de contenu (/creation-de-contenu)...'];
        navigate('/creation-de-contenu');
        break;
      case 'contact':
        output = ['Ouverture de la page Contact (/contact)...'];
        navigate('/contact');
        break;
      default:
        output = [
          `Commande introuvable : « ${rawCommand.trim()} ».`,
          'Tapez « help » pour voir la liste des commandes disponibles.',
        ];
    }

    setHistory((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        command: rawCommand.trim(),
        output,
      },
    ]);

    requestAnimationFrame(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput('');
  };

  const handleQuickCommand = (cmd) => {
    executeCommand(cmd);
    inputRef.current?.focus();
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
              <div key={idx} className="terminal-output">
                {line}
              </div>
            ))}
          </div>
        ))}

        <form onSubmit={handleSubmit} className="terminal-input-row">
          <label htmlFor="tchatz-cli-input" className="sr-only">
            Saisir une commande dans le terminal
          </label>
          <span className="terminal-prompt" aria-hidden="true">
            tchatz@tchatz:~$
          </span>
          <input
            ref={inputRef}
            id="tchatz-cli-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tapez une commande (ex: whoami, help, projects)..."
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            className="terminal-input"
          />
        </form>
      </div>

      <div className="terminal-quickbar" aria-label="Raccourcis de commandes">
        {AVAILABLE_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="terminal-chip"
            onClick={(e) => {
              e.stopPropagation();
              handleQuickCommand(cmd);
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
