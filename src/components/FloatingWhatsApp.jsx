import { WhatsAppIcon } from './TechIcons';
import { contact } from '../data/portfolio';

export default function FloatingWhatsApp() {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label="Contacter Samson Adjaho sur WhatsApp"
    >
      <span className="wa-pulse-ring wa-ring-1" aria-hidden="true" />
      <span className="wa-pulse-ring wa-ring-2" aria-hidden="true" />
      <span className="wa-icon-wrap" aria-hidden="true">
        <WhatsAppIcon size={24} />
      </span>
      <span className="wa-tooltip" role="tooltip">
        Discuter sur WhatsApp
      </span>
    </a>
  );
}
