import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "light" | "outline" | "outlineLight" | "champagne" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-[0.01em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-ink-soft shadow-[0_1px_0_rgba(255,255,255,0.06)_inset]",
  light: "bg-white text-ink hover:bg-ivory",
  outline: "border border-ink/20 text-ink hover:border-ink/60 hover:bg-ink hover:text-ivory",
  outlineLight: "border border-white/35 text-white hover:border-white hover:bg-white hover:text-ink",
  champagne: "bg-champagne text-ink hover:bg-champagne-soft",
  ghost: "text-ink hover:text-ink/60",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[12px]",
  md: "h-11 px-6 text-[13px]",
  lg: "h-[52px] px-8 text-[13.5px]",
};

export function buttonStyles(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function Button({ variant = "primary", size = "md", className = "", children, ...props }: ButtonProps) {
  return (
    <button className={buttonStyles(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

type LinkButtonProps = {
  to: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  state?: unknown;
  "aria-label"?: string;
};

export function LinkButton({ to, variant = "primary", size = "md", className = "", children, ...rest }: LinkButtonProps) {
  return (
    <Link to={to} className={buttonStyles(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}
