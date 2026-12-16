import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  children?: ReactNode;
}

export const PageHeader = ({ eyebrow, title, lede, children }: PageHeaderProps) => (
  <header className="page-head">
    <div className="shell page-head__inner">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-head__title">{title}</h1>
      {lede && <p className="page-head__lede">{lede}</p>}
      {children}
    </div>
  </header>
);
