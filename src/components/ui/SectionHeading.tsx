import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

/** Eyebrow label (champagne, tracked) + display heading + optional intro. */
export default function SectionHeading({
  label,
  title,
  intro,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const light = tone === "light";

  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {label ? (
        <Reveal>
          <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            <span className="eyebrow text-champagne">{label}</span>
          </div>
        </Reveal>
      ) : null}

      <Reveal delay={80}>
        <h2
          className={`mt-5 text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.08] ${
            light ? "text-ivory" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {intro ? (
        <Reveal delay={140}>
          <p className={`mt-5 text-[15px] leading-[1.75] ${light ? "text-ivory/65" : "text-ink/60"}`}>{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
