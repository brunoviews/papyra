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
