import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6.4 3.5H4.2A1.7 1.7 0 0 0 2.5 5.3c0 8.4 8.1 16.2 16.4 16.2a1.7 1.7 0 0 0 1.7-1.7v-2.2a1.2 1.2 0 0 0-.9-1.2l-3.1-.8a1.2 1.2 0 0 0-1.2.4l-1 1.2a12.6 12.6 0 0 1-5.4-5.4l1.2-1a1.2 1.2 0 0 0 .4-1.2l-.8-3.1a1.2 1.2 0 0 0-1.2-.9Z" />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12h15.5" />
      <path d="m13.8 6 6 6-6 6" />
    </Svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 17 17.2 6.8" />
      <path d="M8.4 6.8h8.8v8.8" />
    </Svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 12H4.5" />
      <path d="m10.2 6-6 6 6 6" />
    </Svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />
    </Svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />
    </Svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m5.5 9.5 6.5 6.5 6.5-6.5" />
    </Svg>
  );
}

export function BedIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 18v-7.5h13.5A3.5 3.5 0 0 1 20 14v4" />
      <path d="M3 14h17" />
      <path d="M3 18v2" />
      <path d="M20 18v2" />
      <path d="M6.5 10.5V7.5h4v3" />
    </Svg>
  );
}

export function BathIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 12h17v2.5A4.5 4.5 0 0 1 15.5 19h-8A4.5 4.5 0 0 1 3 14.5Z" />
      <path d="M6 12V6.8A2.3 2.3 0 0 1 8.3 4.5c1 0 1.7.5 2.1 1.3" />
      <path d="M7 19v1.5" />
      <path d="M16.5 19v1.5" />
    </Svg>
  );
}

export function AreaIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 4h16v16H4z" />
      <path d="M4 9h4V4" />
      <path d="M20 15h-4v5" />
    </Svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </Svg>
  );
}

export function HeartIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <Svg fill={filled ? "currentColor" : "none"} {...props}>
      <path d="M12 20.2s-7.8-4.6-7.8-9.7a4.3 4.3 0 0 1 7.8-2.5 4.3 4.3 0 0 1 7.8 2.5c0 5.1-7.8 9.7-7.8 9.7Z" />
    </Svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </Svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 7h17" />
      <path d="M3.5 12h17" />
      <path d="M3.5 17h11" />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </Svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m4.5 12.5 5 5L19.5 7" />
    </Svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="1.6" />
      <path d="m3.8 6.6 8.2 6 8.2-6" />
    </Svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.6" />
      <path d="M3.5 10h17" />
      <path d="M8 3.5V6.5" />
      <path d="M16 3.5V6.5" />
    </Svg>
  );
}

export function ExpandIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9.5 4.5h-5v5" />
      <path d="M14.5 4.5h5v5" />
      <path d="M19.5 14.5v5h-5" />
      <path d="M9.5 19.5h-5v-5" />
    </Svg>
  );
}

export function KeyIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="8" cy="8" r="4.2" />
      <path d="m11 11 8.5 8.5" />
      <path d="m16.2 16.2 2.3-2.3" />
      <path d="m18.6 18.6 2.2-2.2" />
    </Svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <Svg strokeWidth={0} fill="currentColor" {...props}>
      <path d="M9.6 5.4c-3 1.5-4.8 4.2-4.8 7.6 0 3.2 1.8 5.6 4.4 5.6 2.2 0 3.8-1.5 3.8-3.6 0-2-1.4-3.4-3.3-3.4-.4 0-.8 0-1.1.2.4-1.6 1.6-3 3.2-3.9l-2.2-2.5Zm9 0c-3 1.5-4.8 4.2-4.8 7.6 0 3.2 1.8 5.6 4.4 5.6 2.2 0 3.8-1.5 3.8-3.6 0-2-1.4-3.4-3.3-3.4-.4 0-.8 0-1.1.2.4-1.6 1.6-3 3.2-3.9l-2.2-2.5Z" />
    </Svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.6" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.4" />
      <path d="M7.6 10.6v6" />
      <circle cx="7.6" cy="7.6" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.6 16.6v-6" />
      <path d="M11.6 12.9c0-1.3 1-2.3 2.3-2.3s2.4 1 2.4 2.3v3.7" />
    </Svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.4" />
      <path d="M14.4 8.2h-1.2a1.8 1.8 0 0 0-1.8 1.8v8.4" />
      <path d="M9.6 12.4h4.2" />
    </Svg>
  );
}

/** Brand mark: a minimal architectural horizon — a pitched roofline over a horizon rule. */
export function HorizonMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 22.5 16 7l13 15.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.6 22.5V16l6.4-7.6 6.4 7.6v6.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M2 27h28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
