interface IconProps {
  size?: number;
  className?: string;
}

const stroke = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
});

export const ArrowRight = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const ArrowLeft = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M20 12H5M11 18l-6-6 6-6" />
  </svg>
);

export const ArrowUpRight = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const Phone = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M6.5 3h-2A1.5 1.5 0 0 0 3 4.6C3 13 11 21 19.4 21a1.5 1.5 0 0 0 1.6-1.5v-2a1 1 0 0 0-.8-1l-3.3-.7a1 1 0 0 0-1 .4l-.9 1.2a14.6 14.6 0 0 1-6.4-6.4l1.2-.9a1 1 0 0 0 .4-1l-.7-3.3a1 1 0 0 0-1-.8Z" />
  </svg>
);

export const MapPin = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const Bed = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M3 18v-7h18v7M3 18v2M21 18v2M3 11V7M7 11V9h4v2M13 11V9h4v2" />
  </svg>
);

export const Bath = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3ZM6 12V6a2.5 2.5 0 0 1 5 0M7 21l-1 1M17 21l1 1" />
  </svg>
);

export const Area = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M4 9V4h5M20 15v5h-5M20 9V4h-5M4 15v5h5" />
  </svg>
);

export const Heart = ({ size = 16, className, filled = false }: IconProps & { filled?: boolean }) => (
  <svg {...stroke(size)} className={className} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3c0 5-7.5 9.6-7.5 9.6Z" />
  </svg>
);

export const Search = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

export const Close = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const ChevronDown = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="m5 9 7 7 7-7" />
  </svg>
);

export const ChevronRight = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

export const ChevronLeft = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="m15 5-7 7 7 7" />
  </svg>
);

export const Mail = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const Check = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="m4 12.5 5 5L20 6.5" />
  </svg>
);

export const Calendar = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

export const Key = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <circle cx="8" cy="8" r="4.4" />
    <path d="m11.2 11.2 8.3 8.3M16 16l-2 2M18.5 18.5l-2 2" />
  </svg>
);

export const Menu = ({ size = 20, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M3 7h18M3 12h18M3 17h18" />
  </svg>
);

export const Expand = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M9 4H4v5M15 4h5v5M15 20h5v-5M9 20H4v-5" />
  </svg>
);

export const Instagram = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const LinkedIn = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
    <path d="M8 10.5V17M8 7.6v.1M12 17v-3.6a1.9 1.9 0 0 1 3.8 0V17" />
  </svg>
);

export const Facebook = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size)} className={className}>
    <path d="M14.5 8.5H17V5h-2.5A4 4 0 0 0 10.5 9v2H8v3.5h2.5V21H14v-6.5h2.6l.4-3.5h-3V9c0-.3.2-.5.5-.5Z" />
  </svg>
);
