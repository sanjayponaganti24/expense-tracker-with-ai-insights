const Icon = ({ children, className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const IconTrend = ({ className }) => (
  <Icon className={className}>
    <path d="M3 17l6-6 4 4 7-7" />
    <path d="M14 8h6v6" />
  </Icon>
);

export const IconHome = ({ className }) => (
  <Icon className={className}>
    <path d="M3 10.5l9-7 9 7" />
    <path d="M5 9.5V20h14V9.5" />
  </Icon>
);

export const IconSwap = ({ className }) => (
  <Icon className={className}>
    <path d="M7 7h10" />
    <path d="M14 4l3 3-3 3" />
    <path d="M17 17H7" />
    <path d="M10 20l-3-3 3-3" />
  </Icon>
);

export const IconTag = ({ className }) => (
  <Icon className={className}>
    <path d="M20.5 13.5L13.5 20.5 3 10V3h7l10.5 10.5z" />
    <path d="M7 7h.01" />
  </Icon>
);

export const IconWallet = ({ className }) => (
  <Icon className={className}>
    <path d="M3 7h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
    <path d="M3 7a2 2 0 0 1 2-2h14" />
    <path d="M17 13h.01" />
  </Icon>
);

export const IconTarget = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3" />
    <path d="M22 12h-3" />
    <path d="M12 22v-3" />
    <path d="M2 12h3" />
  </Icon>
);

export const IconBar = ({ className }) => (
  <Icon className={className}>
    <path d="M4 20V10" />
    <path d="M10 20V4" />
    <path d="M16 20v-8" />
    <path d="M22 20H2" />
  </Icon>
);

export const IconSparkles = ({ className }) => (
  <Icon className={className}>
    <path d="M12 2l1.2 3.8L17 7l-3.8 1.2L12 12l-1.2-3.8L7 7l3.8-1.2L12 2z" />
    <path d="M19 12l.8 2.2L22 15l-2.2.8L19 18l-.8-2.2L16 15l2.2-.8L19 12z" />
  </Icon>
);

export const IconSettings = ({ className }) => (
  <Icon className={className}>
    <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
    <path d="M19.4 15a7.9 7.9 0 0 0 .1-2l2-1.5-2-3.5-2.4 1a7.7 7.7 0 0 0-1.7-1L15 3h-6l-.4 3a7.7 7.7 0 0 0-1.7 1l-2.4-1-2 3.5 2 1.5a7.9 7.9 0 0 0 .1 2L2.5 16.5l2 3.5 2.4-1a7.7 7.7 0 0 0 1.7 1L9 21h6l.4-3a7.7 7.7 0 0 0 1.7-1l2.4 1 2-3.5L19.4 15z" />
  </Icon>
);

export const IconCalendar = ({ className }) => (
  <Icon className={className}>
    <path d="M8 2v3" />
    <path d="M16 2v3" />
    <path d="M3 9h18" />
    <path d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
  </Icon>
);

export const IconBell = ({ className }) => (
  <Icon className={className}>
    <path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </Icon>
);

export const IconChevronDown = ({ className }) => (
  <Icon className={className}>
    <path d="M6 9l6 6 6-6" />
  </Icon>
);

export const IconMenu = ({ className }) => (
  <Icon className={className}>
    <path d="M4 6h16" />
    <path d="M4 12h16" />
    <path d="M4 18h16" />
  </Icon>
);

export const IconX = ({ className }) => (
  <Icon className={className}>
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </Icon>
);

export const IconArrowUp = ({ className }) => (
  <Icon className={className}>
    <path d="M12 19V5" />
    <path d="M5 12l7-7 7 7" />
  </Icon>
);

export const IconArrowDown = ({ className }) => (
  <Icon className={className}>
    <path d="M12 5v14" />
    <path d="M19 12l-7 7-7-7" />
  </Icon>
);

