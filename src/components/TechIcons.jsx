export function WhatsAppIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.85 16.05C17.61 16.73 16.44 17.35 15.89 17.43C15.39 17.5 14.76 17.53 14.07 17.31C13.65 17.17 13.11 16.99 12.42 16.69C9.52 15.44 7.62 12.51 7.47 12.31C7.33 12.12 6.29 10.74 6.29 9.31C6.29 7.88 7.04 7.18 7.31 6.89C7.58 6.6 7.9 6.53 8.1 6.53C8.3 6.53 8.5 6.53 8.67 6.54C8.86 6.55 9.11 6.47 9.36 7.07C9.61 7.68 10.22 9.18 10.3 9.33C10.37 9.48 10.42 9.65 10.32 9.85C10.22 10.05 10.17 10.17 10.02 10.34C9.88 10.51 9.72 10.72 9.59 10.85C9.45 10.99 9.3 11.15 9.46 11.43C9.62 11.71 10.19 12.63 11.03 13.38C12.11 14.34 13.02 14.64 13.3 14.78C13.58 14.92 13.74 14.9 13.91 14.71C14.08 14.52 14.63 13.87 14.82 13.59C15.01 13.31 15.2 13.35 15.47 13.45C15.74 13.55 17.17 14.25 17.46 14.4C17.75 14.55 17.95 14.62 18.02 14.74C18.09 14.86 18.09 15.37 17.85 16.05Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FacebookIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 12.06C22 6.5 17.52 2 12 2C6.48 2 2 6.5 2 12.06C2 17.08 5.66 21.24 10.44 22V14.97H7.9V12.06H10.44V9.84C10.44 7.32 11.93 5.93 14.22 5.93C15.31 5.93 16.45 6.13 16.45 6.13V8.6H15.19C13.95 8.6 13.56 9.37 13.56 10.16V12.06H16.34L15.89 14.97H13.56V22C18.34 21.24 22 17.08 22 12.06Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GitHubIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.475 2 2 6.475 2 12C2 16.425 4.8625 20.1625 8.8375 21.4875C9.3375 21.575 9.525 21.275 9.525 21.0125C9.525 20.775 9.5125 19.9875 9.5125 19.15C7 19.6125 6.35 18.5375 6.15 17.975C6.0375 17.6875 5.55 16.8 5.125 16.5625C4.775 16.375 4.275 15.9125 5.1125 15.9C5.9 15.8875 6.4625 16.625 6.65 16.925C7.55 18.4375 8.9875 18.0125 9.5625 17.75C9.65 17.1 9.9125 16.6625 10.2 16.4125C7.975 16.1625 5.65 15.3 5.65 11.475C5.65 10.3875 6.0375 9.4875 6.675 8.7875C6.575 8.5375 6.225 7.5125 6.775 6.1375C6.775 6.1375 7.6125 5.875 9.525 7.1625C10.325 6.9375 11.175 6.825 12.025 6.825C12.875 6.825 13.725 6.9375 14.525 7.1625C16.4375 5.8625 17.275 6.1375 17.275 6.1375C17.825 7.5125 17.475 8.5375 17.375 8.7875C18.0125 9.4875 18.4 10.375 18.4 11.475C18.4 15.3125 16.0625 16.1625 13.8375 16.4125C14.2 16.725 14.5125 17.325 14.5125 18.2625C14.5125 19.6 14.5 20.675 14.5 21.0125C14.5 21.275 14.6875 21.5875 15.1875 21.4875C19.1375 20.1625 22 16.4125 22 12C22 6.475 17.525 2 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TechLogo({ name, size = 28 }) {
  const key = name.toLowerCase();

  if (key === 'html') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3L5.45 19.2L12 21L18.55 19.2L20 3H4Z" fill="#E34F26" />
        <path d="M12 4.3V19.6L17.3 18.1L18.5 4.3H12Z" fill="#EF652A" />
        <path
          d="M7.5 7.5H16.5L16.3 9.7H9.8L10 11.9H16.1L15.6 17.1L12 18.1L8.4 17.1L8.2 14.5H10.4L10.5 15.6L12 16L13.5 15.6L13.7 13.9H8.1L7.5 7.5Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === 'css') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3L5.45 19.2L12 21L18.55 19.2L20 3H4Z" fill="#1572B6" />
        <path d="M12 4.3V19.6L17.3 18.1L18.5 4.3H12Z" fill="#33A9DC" />
        <path
          d="M7.5 7.5H16.5L16.3 9.7H11.9L12 11.9H16.1L15.6 17.1L12 18.1L8.4 17.1L8.2 14.5H10.4L10.5 15.6L12 16L13.5 15.6L13.7 13.9H8.1L7.9 11.9H10.1L10 9.7H7.7L7.5 7.5Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === 'javascript') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
        <path
          d="M10.8 16.8C10.8 18.2 9.95 18.95 8.75 18.95C7.7 18.95 7.05 18.4 6.75 17.75L8.05 16.95C8.25 17.35 8.48 17.6 8.85 17.6C9.25 17.6 9.48 17.4 9.48 16.75V12.2H10.8V16.8ZM15.55 18.95C14.15 18.95 13.25 18.25 12.8 17.35L14.08 16.58C14.42 17.15 14.88 17.55 15.58 17.55C16.22 17.55 16.62 17.23 16.62 16.78C16.62 16.25 16.2 16.05 15.42 15.7L14.98 15.5C13.72 14.95 12.92 14.28 12.92 12.92C12.92 11.68 13.86 10.72 15.32 10.72C16.38 10.72 17.15 11.1 17.68 12.05L16.45 12.84C16.18 12.35 15.88 12.14 15.32 12.14C14.82 12.14 14.5 12.46 14.5 12.84C14.5 13.34 14.82 13.55 15.68 13.92L16.12 14.12C17.6 14.76 18.22 15.42 18.22 16.76C18.22 18.22 17.08 18.95 15.55 18.95Z"
          fill="#1A1816"
        />
      </svg>
    );
  }

  if (key === 'kotlin') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="kotlinGrad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E44857" />
            <stop offset="50%" stopColor="#C711E1" />
            <stop offset="100%" stopColor="#7F52FF" />
          </linearGradient>
        </defs>
        <path d="M3 3H21L12 12L21 21H3V3Z" fill="url(#kotlinGrad)" />
      </svg>
    );
  }

  if (key === 'python') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11.9 3C8.9 3 9.1 4.3 9.1 4.3V5.7H12V6.3H7.2C7.2 6.3 5 6.05 5 9.2C5 12.35 6.9 12.2 6.9 12.2H8.1V10.6C8.1 10.6 8.05 8.7 9.95 8.7H13.65C13.65 8.7 15.4 8.75 15.4 7V4.7C15.4 4.7 15.65 3 11.9 3ZM10.1 4.1C10.45 4.1 10.75 4.4 10.75 4.75C10.75 5.1 10.45 5.4 10.1 5.4C9.75 5.4 9.45 5.1 9.45 4.75C9.45 4.4 9.75 4.1 10.1 4.1Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 21C15.1 21 14.9 19.7 14.9 19.7V18.3H12V17.7H16.8C16.8 17.7 19 17.95 19 14.8C19 11.65 17.1 11.8 17.1 11.8H15.9V13.4C15.9 13.4 15.95 15.3 14.05 15.3H10.35C10.35 15.3 8.6 15.25 8.6 17V19.3C8.6 19.3 8.35 21 12.1 21ZM13.9 19.9C13.55 19.9 13.25 19.6 13.25 19.25C13.25 18.9 13.55 18.6 13.9 18.6C14.25 18.6 14.55 18.9 14.55 19.25C14.55 19.6 14.25 19.9 13.9 19.9Z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  if (key === 'php') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
        <text
          x="12"
          y="14.2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="6.5"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="0.3"
        >
          PHP
        </text>
      </svg>
    );
  }

  if (key === 'mysql') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="2.8" stroke="#4479A1" strokeWidth="1.8" fill="#EDF4F8" />
        <path d="M4.5 6.5V17.5C4.5 19.05 7.86 20.3 12 20.3C16.14 20.3 19.5 19.05 19.5 17.5V6.5" stroke="#4479A1" strokeWidth="1.8" />
        <path d="M4.5 12C4.5 13.55 7.86 14.8 12 14.8C16.14 14.8 19.5 13.55 19.5 12" stroke="#E48E00" strokeWidth="1.6" />
      </svg>
    );
  }

  if (key === 'mariadb') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="4" fill="#003545" />
        <path
          d="M6.5 15.5C8.5 15.5 9.5 12 11.5 11C13.2 10.15 15.2 10.6 17.5 12.2C16.2 13.2 15.1 14.5 13.8 14.8C12.2 15.2 10.4 15.5 6.5 15.5Z"
          fill="#C0765A"
        />
        <circle cx="14.5" cy="11.8" r="0.8" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === 'git') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="12"
          y="2.1"
          width="14"
          height="14"
          rx="2.2"
          transform="rotate(45 12 2.1)"
          fill="#F05032"
        />
        <circle cx="12" cy="8.5" r="1.4" fill="#FFFFFF" />
        <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
        <circle cx="15.5" cy="12" r="1.4" fill="#FFFFFF" />
        <path d="M12 9.5V14.5M12 9.5L14.8 11.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // Linux
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#1A1816" />
      <path d="M8.5 15.5C8.5 12.5 10 9.5 12 9.5C14 9.5 15.5 12.5 15.5 15.5H8.5Z" fill="#FAF7F2" />
      <circle cx="10.7" cy="9.2" r="1" fill="#FAF7F2" />
      <circle cx="13.3" cy="9.2" r="1" fill="#FAF7F2" />
      <path d="M10.5 11.2L12 12.3L13.5 11.2H10.5Z" fill="#F59E0B" />
      <ellipse cx="9.2" cy="16.4" rx="2.1" ry="1" fill="#F59E0B" />
      <ellipse cx="14.8" cy="16.4" rx="2.1" ry="1" fill="#F59E0B" />
    </svg>
  );
}
