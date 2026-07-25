// Iconos de Tabler (https://tablericons.com) como componentes SVG inline.
// Sin dependencias externas: cada icono es un stroke SVG que hereda el color.

type IconProps = {
  size?: number;
  className?: string;
};

function base(size = 18, className?: string) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
    focusable: false,
  };
}

export const IconGrip = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <circle cx="9" cy="5" r="1" />
    <circle cx="9" cy="12" r="1" />
    <circle cx="9" cy="19" r="1" />
    <circle cx="15" cy="5" r="1" />
    <circle cx="15" cy="12" r="1" />
    <circle cx="15" cy="19" r="1" />
  </svg>
);

export const IconChevronRight = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M9 6l6 6l-6 6" />
  </svg>
);

export const IconPlus = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconTrash = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
  </svg>
);

export const IconArrowUp = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M12 5v14M18 11l-6-6M6 11l6-6" />
  </svg>
);

export const IconArrowDown = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M12 5v14M18 13l-6 6M6 13l6 6" />
  </svg>
);

export const IconCopy = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </svg>
);

export const IconEdit = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M4 20h4L18.5 9.5a2.121 2.121 0 0 0-3-3L5 17v3" />
    <path d="M13.5 6.5l3 3" />
  </svg>
);

export const IconTag = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M7.5 7.5h.01" />
    <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.414 7.414a2 2 0 0 0 2.828 0l4.172-4.172a2 2 0 0 0 0-2.828L10.586 3.586A2 2 0 0 0 9.172 3H5a2 2 0 0 0-2 2z" />
  </svg>
);

export const IconArrowLeft = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M19 12H5M11 18l-6-6l6-6" />
  </svg>
);

export const IconCheck = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M5 12l5 5L20 7" />
  </svg>
);

export const IconSun = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const IconMoon = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M12 3a6 6 0 0 0 9 9a9 9 0 1 1-9-9z" />
  </svg>
);

export const IconShield = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9c-4-1.5-7-4.5-7-9V6l7-3z" />
    <path d="M9.5 12l1.8 1.8L15 10" />
  </svg>
);

export const IconFile = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z" />
    <path d="M9 9h1M9 13h6M9 17h6" />
  </svg>
);

export const IconMail = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6l9-6" />
  </svg>
);

export const IconPhone = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5-2.5l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

export const IconMapPin = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="10" r="2.5" />
    <path d="M12 21c-4-4-6.5-7-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 14 16 17 12 21z" />
  </svg>
);

export const IconWorld = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />
  </svg>
);

export const IconLink = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M9 15l6-6" />
    <path d="M11 6l.5-.5a3.5 3.5 0 0 1 5 5l-2 2" />
    <path d="M13 18l-.5.5a3.5 3.5 0 0 1-5-5l2-2" />
  </svg>
);

export const IconLinkedin = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M8 10v6M8 7v.01M12 16v-4a2 2 0 0 1 4 0v4M12 12v4" />
  </svg>
);

export const IconGithub = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2c2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2a4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6 0C6.6 3.5 5.5 3.8 5.5 3.8a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 10.2c0 4.6 2.7 5.7 5.5 6c-.6.6-.6 1.2-.5 2V22" />
  </svg>
);

export const IconExternal = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M12 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
    <path d="M11 13l9-9M15 4h5v5" />
  </svg>
);

export const IconX = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export const IconUser = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

export const IconBriefcase = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
  </svg>
);

export const IconSchool = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M12 4L2 9l10 5l10-5l-10-5z" />
    <path d="M6 11v5c0 1 2.5 2.5 6 2.5s6-1.5 6-2.5v-5" />
  </svg>
);

export const IconTools = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M7 10a3 3 0 0 1-3-3.5L6 8l2-2L6.5 4A3 3 0 0 1 10 7l8.5 8.5a2 2 0 0 1-3 3L7 10z" />
  </svg>
);

export const IconFolder = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
  </svg>
);

export const IconLanguage = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M4 5h9M8 3v2c0 5-2.5 8-5 9M6 9c0 2.5 3 4.5 6 5" />
    <path d="M13 20l4-9l4 9M14.5 17h5" />
  </svg>
);

export const IconSwitch = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M4 8h13M13 4l4 4l-4 4M20 16H7M11 12l-4 4l4 4" />
  </svg>
);

export const IconStar = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <path d="M12 3l2.6 5.6l6 .8l-4.4 4.1l1.1 6L12 16.9L6.7 19.6l1.1-6L3.4 9.4l6-.8L12 3z" />
  </svg>
);

export const IconCertificate = ({ size, className }: IconProps) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="9" r="5" />
    <path d="M9 13.5L8 21l4-2l4 2l-1-7.5" />
  </svg>
);
