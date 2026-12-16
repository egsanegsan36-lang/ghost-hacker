import { Link } from "react-router-dom";
import Reveal from "../components/ui/Reveal";
import { ArrowUpRightIcon } from "../components/ui/Icon";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        {/* Copy */}
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              <span className="eyebrow text-champagne">About us</span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06]">Who We Are</h2>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-ink/60">
              At Horizon Properties, we connect people with extraordinary homes and smart investments. Integrity,
              transparency, and client satisfaction are at the heart of everything we do.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-4 max-w-lg text-[15px] leading-[1.85] text-ink/60">
              Since 2009 we have represented architect-designed residences across the Sun Belt — quietly, and always
              with the same advisor from first viewing to closing.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <Link
              to="/about"
              className="group mt-9 inline-flex h-[52px] items-center gap-3 rounded-full bg-ink px-8 text-[13px] font-medium text-ivory transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ink-soft"
            >
              Learn More
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Asymmetric image composition */}
        <Reveal delay={120} className="relative">
          <div className="grid grid-cols-5 gap-4 sm:gap-5">
            <div className="group col-span-5 overflow-hidden rounded-[1.15rem] sm:col-span-3">
              <img
                src="/images/about-main.jpg"
                alt="Modern villa with glass facade and olive trees in golden light"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
            <div className="group col-span-3 overflow-hidden rounded-[1.15rem] sm:col-span-2 sm:mt-12">
              <img
                src="/images/about-detail.jpg"
                alt="Timber louvred facade screening a glazed elevation"
                width={800}
                height={1100}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
          </div>

          <Link
            to="/about"
            aria-label="More about Horizon Properties"
            className="group absolute right-4 bottom-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-champagne text-ink shadow-[0_18px_40px_-18px_rgba(10,22,38,0.55)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ivory sm:right-6 sm:bottom-6 sm:h-[72px] sm:w-[72px]"
          >
            <ArrowUpRightIcon className="h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
