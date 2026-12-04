import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { FacebookIcon, GitHubIcon, WhatsAppIcon, MailIcon } from '../components/TechIcons';
import { contact } from '../data/portfolio';
import { sendContactMessage } from '../lib/contactApi';
import { usePageMeta } from '../hooks/usePageMeta';

const initialFields = { name: '', email: '', subject: '', message: '', website: '' };

export default function ContactPage() {
  const location = useLocation();
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  usePageMeta({
    title: 'Contact — Samson Adjaho (TchatzDev)',
    description:
      'Contactez Samson Adjaho (TchatzDev) pour vos projets de création de site web, application ou accompagnement numérique au Bénin et à distance.',
    path: '/contact',
  });

  useEffect(() => {
    if (location.state?.subject) {
      setFields((prev) => ({ ...prev, subject: location.state.subject }));
    }
  }, [location.state]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!fields.name.trim() || fields.name.trim().length < 2) e.name = 'Indiquez votre nom (au moins 2 caractères).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) e.email = 'Saisissez une adresse e-mail valide.';
    if (!fields.subject.trim()) e.subject = 'Précisez l’objet de votre message.';
    if (!fields.message.trim() || fields.message.trim().length < 10) e.message = 'Rédigez un message d’au moins 10 caractères.';
    return e;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.state === 'submitting') return;

    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setStatus({ state: 'error', message: 'Certains champs nécessitent votre attention avant l’envoi.' });
      return;
    }

    setStatus({ state: 'submitting', message: '' });
    try {
      await sendContactMessage({
        name: fields.name.trim(),
        email: fields.email.trim(),
        subject: fields.subject.trim(),
        message: fields.message.trim(),
        website: fields.website,
      });
      setStatus({
        state: 'success',
        message: 'Votre message a bien été envoyé. Je vous répondrai dans les plus brefs délais.',
      });
      setFields(initialFields);
      setErrors({});
    } catch (error) {
      setStatus({
        state: 'error',
        message: error.message || 'L’envoi a échoué. Vous pouvez me joindre directement par e-mail ou WhatsApp.',
      });
    }
  };

  const channels = [
    { href: contact.whatsapp, label: 'WhatsApp', value: contact.whatsappNumber, Icon: WhatsAppIcon, external: true },
    { href: `mailto:${contact.email}`, label: 'Email', value: contact.email, Icon: MailIcon, external: false },
    { href: contact.facebook, label: 'Facebook', value: 'Samson Adjaho', Icon: FacebookIcon, external: true },
    { href: contact.github, label: 'GitHub', value: 'Adjaho-Samson', Icon: GitHubIcon, external: true },
  ];

  return (
    <section className="page-section contact-page">
      <div className="container">
        <div className="page-header">
          <SectionHeading
            eyebrow="Contact"
            title={
              <>
                Discutons de votre <em>projet</em>.
              </>
            }
            text="Disponible au Bénin et à distance pour concevoir votre site web, votre application ou vous accompagner sur votre projet numérique."
          />
        </div>

        <div className="contact-grid">
          <motion.aside
            className="contact-direct"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <h2 className="contact-direct-title">Parlons directement</h2>
            <p className="contact-direct-text">
              Le plus simple est de m’écrire sur WhatsApp ou par e-mail. Je réponds rapidement et
              avec plaisir.
            </p>

            <div className="contact-channels">
              {channels.map(({ href, label, value, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="contact-channel"
                >
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="contact-channel-body">
                    <span className="contact-channel-label">{label}</span>
                    <span className="contact-channel-value">{value}</span>
                  </span>
                  <ArrowUpRight size={16} className="contact-channel-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="contact-location">
              <MapPin size={16} aria-hidden="true" />
              <span>{contact.location}</span>
            </div>
          </motion.aside>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h2 className="contact-form-title">Envoyer un message</h2>

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <input
                type="text"
                name="website"
                value={fields.website}
                onChange={updateField}
                className="hp-field"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name">Nom</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={fields.name}
                    onChange={updateField}
                    placeholder="Votre nom complet"
                    aria-invalid={Boolean(errors.name)}
                    required
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={fields.email}
                    onChange={updateField}
                    placeholder="vous@exemple.com"
                    aria-invalid={Boolean(errors.email)}
                    required
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Sujet</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={fields.subject}
                  onChange={updateField}
                  placeholder="Ex. Création de site vitrine, application…"
                  aria-invalid={Boolean(errors.subject)}
                  required
                />
                {errors.subject && <span className="field-error">{errors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={fields.message}
                  onChange={updateField}
                  placeholder="Décrivez votre projet ou votre besoin…"
                  aria-invalid={Boolean(errors.message)}
                  required
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary contact-submit" disabled={status.state === 'submitting'}>
                {status.state === 'submitting' ? (
                  <>
                    <Loader2 size={17} className="spin" aria-hidden="true" />
                    Envoi en cours…
                  </>
                ) : (
                  <>Envoyer le message</>
                )}
              </button>

              {status.state === 'success' && (
                <p className="form-status is-success" role="status">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  {status.message}
                </p>
              )}
              {status.state === 'error' && (
                <p className="form-status is-error" role="alert">
                  <AlertCircle size={17} aria-hidden="true" />
                  {status.message}
                </p>
              )}

              <p className="form-privacy">
                Vos informations servent uniquement à répondre à votre demande. Aucun secret n’est
                exposé côté navigateur.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
