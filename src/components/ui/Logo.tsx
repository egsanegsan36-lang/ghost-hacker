import { Link } from "react-router-dom";

interface LogoProps {
  variant?: "light" | "dark";
  onClick?: () => void;
}

export const Logo = ({ variant = "light", onClick }: LogoProps) => (
  <Link
    to="/"
    className={`logo logo--${variant}`}
    aria-label="Horizon Properties — home"
    onClick={onClick}
  >
    <svg className="logo__mark" viewBox="0 0 34 34" aria-hidden="true" focusable="false">
      <path
        d="M7 27V15.5a10 10 0 0 1 20 0V27"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M3 27h28" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M17 27v-8" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="17" cy="15.5" r="1.6" fill="currentColor" />
    </svg>
    <span className="logo__type">
      <span className="logo__name">Horizon</span>
      <span className="logo__sub">Properties</span>
    </span>
  </Link>
);
