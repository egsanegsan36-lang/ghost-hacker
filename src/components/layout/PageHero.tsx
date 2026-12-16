import type { ReactNode } from "react";
import Reveal from "../ui/Reveal";

type PageHeroProps = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  tone?: "ivory" | "white";
};

/** Compact editorial header used by the interior pages. */
export default function PageHero({ label, title, intro, children, tone = "ivory" }: PageHeroProps) {
  return (
    <section className={`${tone === "ivory" ? "bg-ivory" : "bg-white"} pt-[104px] pb-12 lg:pt-[136px] lg:pb-16`}>
      <div className="container-x">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            <span className="eyebrow text-champagne">{label}</span>
          </div>
        </Reveal>
        <Reveal delay={70}>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.1rem,5.2vw,3.9rem)] leading-[1.05]">{title}</h1>
        </Reveal>
        {intro ? (
          <Reveal delay={130}>
            <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-ink/60">{intro}</p>
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}
