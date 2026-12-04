import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { FacebookIcon, GitHubIcon, WhatsAppIcon } from '../components/TechIcons';
import { contact } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  const location = useLocation();
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _honey: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [formState, setFormState] = useState({ status: 'idle', message: '' });

  usePageMeta({
    title: 'Contact — Samson Adjaho (TchatzDev)',
    description:
      'Contactez Samson Adjaho (TchatzDev) pour vos projets de création de site web, application ou accompagnement numérique au Bénin et à distance.',
    path: '/contact',
  });

  useEffect(() => {
    if (location.state?.subject) {
      setFormValues((prev) => ({
        ...prev,
        subject: location.state.subject,
      }));
    }
  }, [location.state]);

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

    // Anti-spam honeypot
    if (formValues._honey) {
      return;
    }

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setFormState({
        status: 'error',
        message: 'Certains champs nécessitent votre attention avant l’envoi.',
      });
      return;
    }

    setFormState({ status: 'submitting', message: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          subject: formValues.subject.trim(),
          message: formValues.message.trim(),
          _subject: `[TchatzDev Portfolio] ${formValues.subject.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Échec de l’envoi du message.');
      }

      setFormState({
        status: 'success',
        message:
          'Votre message a bien été envoyé. Je vous répondrai dans les plus brefs délais.',
      });
      setFormValues({
        name: '',
        email: '',
        subject: '',
        message: '',
        _honey: '',
      });
      setFormErrors({});
    } catch {
      setFormState({
        status: 'error',
        message:
          'L’envoi a échoué pour le moment. Vous pouvez me joindre directement par e-mail ou sur WhatsApp.',
      });
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-editorial-header">
          <SectionHeading
            eyebrow="Contact"
            title="Discutons de votre projet."
            text="Disponible au Bénin et à distance pour concevoir votre site web, votre application ou vous accompagner sur votre projet numérique."
          />
        </div>

        <div className="contact-modern-grid">
          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="contact-direct-block">
              <span className="contact-block-label">Coordonnées directes</span>
              <a href={`mailto:${contact.email}`} className="contact-email-link">
                <Mail size={18} aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
              <div className="contact-location-row">
                <MapPin size={18} aria-hidden="true" />
                <span>{contact.location}</span>
              </div>
            </div>

            <div className="contact-socials-block">
              <span className="contact-block-label">Réseaux</span>
              <div className="contact-social-list">
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-card"
                >
                  <span className="contact-social-icon" aria-hidden="true">
                    <WhatsAppIcon size={20} />
                  </span>
                  <span className="contact-social-name">WhatsApp</span>
                  <ArrowUpRight size={16} className="contact-social-arrow" aria-hidden="true" />
                </a>

                <a
                  href={contact.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-card"
                >
                  <span className="contact-social-icon" aria-hidden="true">
                    <FacebookIcon size={20} />
                  </span>
                  <span className="contact-social-name">Facebook</span>
                  <ArrowUpRight size={16} className="contact-social-arrow" aria-hidden="true" />
                </a>

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-card"
                >
                  <span className="contact-social-icon" aria-hidden="true">
                    <GitHubIcon size={20} />
                  </span>
                  <span className="contact-social-name">GitHub</span>
                  <ArrowUpRight size={16} className="contact-social-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-panel"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h2 className="contact-form-title">Envoyer un message</h2>
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Honeypot anti-spam */}
              <input
                type="text"
                name="_honey"
                value={formValues._honey}
                onChange={updateField}
                style={{ display: 'none' }}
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
                    value={formValues.name}
                    onChange={updateField}
                    placeholder="Votre nom complet"
                    aria-invalid={Boolean(formErrors.name)}
                    required
                  />
                  {formErrors.name && <span className="field-error">{formErrors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Adresse e-mail</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formValues.email}
                    onChange={updateField}
                    placeholder="vous@exemple.com"
                    aria-invalid={Boolean(formErrors.email)}
                    required
                  />
                  {formErrors.email && <span className="field-error">{formErrors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Objet du message</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formValues.subject}
                  onChange={updateField}
                  placeholder="Ex. Création de site vitrine, application..."
                  aria-invalid={Boolean(formErrors.subject)}
                  required
                />
                {formErrors.subject && <span className="field-error">{formErrors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formValues.message}
                  onChange={updateField}
                  placeholder="Décrivez votre besoin ou votre projet..."
                  aria-invalid={Boolean(formErrors.message)}
                  required
                />
                {formErrors.message && <span className="field-error">{formErrors.message}</span>}
              </div>

              {formState.status === 'success' && (
                <div className="form-feedback is-success" role="status">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{formState.message}</span>
                </div>
              )}

              {formState.status === 'error' && (
                <div className="form-feedback is-error" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{formState.message}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn-submit-contact"
                disabled={formState.status === 'submitting'}
              >
                <Send size={16} aria-hidden="true" />
                <span>
                  {formState.status === 'submitting' ? 'Envoi en cours...' : 'Envoyer le message'}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
