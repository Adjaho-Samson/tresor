import { techLogoFiles } from '../data/portfolio';

export function WhatsAppIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2ZM12.04 20.13C10.56 20.13 9.11 19.73 7.85 19L7.55 18.82L4.44 19.64L5.27 16.6L5.07 16.29C4.26 14.99 3.83 13.47 3.83 11.91C3.83 7.39 7.52 3.7 12.04 3.7C16.56 3.7 20.25 7.39 20.25 11.92C20.25 16.44 16.56 20.13 12.04 20.13ZM16.53 14.05C16.28 13.93 15.07 13.33 14.84 13.25C14.62 13.16 14.45 13.12 14.29 13.37C14.12 13.62 13.66 14.17 13.51 14.34C13.37 14.5 13.22 14.52 12.97 14.4C12.72 14.27 11.93 14.01 11 13.18C10.27 12.53 9.78 11.73 9.63 11.48C9.49 11.23 9.62 11.1 9.74 10.97C9.85 10.86 9.99 10.68 10.11 10.53C10.24 10.39 10.28 10.28 10.36 10.12C10.45 9.95 10.4 9.81 10.34 9.68C10.28 9.56 9.78 8.34 9.57 7.84C9.37 7.36 9.16 7.42 9.01 7.41C8.86 7.41 8.7 7.4 8.53 7.4C8.36 7.4 8.09 7.46 7.86 7.71C7.64 7.96 7 8.56 7 9.77C7 10.98 7.88 12.15 8 12.32C8.13 12.48 9.77 15.03 12.31 16.12C12.91 16.38 13.38 16.54 13.75 16.65C14.35 16.84 14.9 16.81 15.33 16.75C15.81 16.68 16.81 16.15 17.02 15.57C17.22 14.99 17.22 14.5 17.16 14.4C17.1 14.29 16.93 14.23 16.68 14.1L16.53 14.05Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FacebookIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 12.06C22 6.5 17.52 2 12 2C6.48 2 2 6.5 2 12.06C2 17.08 5.66 21.24 10.44 22V14.97H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.97H13.56V22C18.34 21.24 22 17.08 22 12.06Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GitHubIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.475 2 2 6.475 2 12C2 16.425 4.8625 20.1625 8.8375 21.4875C9.3375 21.575 9.525 21.275 9.525 21.0125C9.525 20.775 9.5125 19.9875 9.5125 19.15C7 19.6125 6.35 18.5375 6.15 17.975C6.0375 17.6875 5.55 16.8 5.125 16.5625C4.775 16.375 4.275 15.9125 5.1125 15.9C5.9 15.8875 6.4625 16.625 6.65 16.925C7.55 18.4375 8.9875 18.0125 9.5625 17.75C9.65 17.1 9.9125 16.6625 10.2 16.4125C7.975 16.1625 5.65 15.3 5.65 11.475C5.65 10.3875 6.0375 9.4875 6.675 8.7875C6.575 8.5375 6.225 7.5125 6.775 6.1375C6.775 6.1375 7.6125 5.875 9.525 7.1625C10.325 6.9375 11.175 6.825 12.025 6.825C12.875 6.825 13.725 6.9375 14.525 7.1625C16.4375 5.8625 17.275 6.1375 17.275 6.1375C17.825 7.5125 17.475 8.5375 17.375 8.7875C18.0125 9.4875 18.4 10.375 18.4 11.475C18.4 15.3125 16.0625 16.1625 13.8375 16.4125C14.2 16.725 14.5125 17.325 14.5125 18.2625C14.5125 19.6 14.5 20.675 14.5 21.0125C14.5 21.275 14.6875 21.5875 15.1875 21.4875C19.1375 20.1625 22 16.4125 22 12C22 6.475 17.525 2 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MailIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 5H20C21.1 5 22 5.9 22 7V17C22 18.1 21.1 19 20 19H4C2.9 19 2 18.1 2 17V7C2 5.9 2.9 5 4 5ZM4 7V8.2L12 13.2L20 8.2V7H4ZM20 10.4L12 15.4L4 10.4V17H20V10.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Logos authentiques des technologies (fichiers SVG devicon locaux).
export function TechLogo({ name, size = 40, className = '', decorative = false }) {
  const file = techLogoFiles[name];
  if (!file) return null;
  return (
    <img
      src={`/images/tech/${file}.svg`}
      width={size}
      height={size}
      alt={decorative ? '' : name}
      aria-hidden={decorative ? 'true' : undefined}
      className={`tech-logo-img ${className}`}
      loading="lazy"
      draggable={false}
    />
  );
}
