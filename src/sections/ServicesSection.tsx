import { useState } from "react";
import { Link } from "react-router-dom";
import { services } from "../data/site";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { ArrowUpRightIcon } from "../components/ui/Icon";

export default function ServicesSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="scroll-mt-24 bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="Services"
            title={
              <>
                Considered advice,
                <br className="hidden sm:block" /> end to end
              </>
            }
            intro="Six disciplines, one relationship. Everything we do is designed to protect the value of your property and your time."
          />
          <Reveal delay={120}>
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 text-[12px] font-medium tracking-[0.18em] text-ink/60 uppercase transition-colors duration-300 hover:text-ink"
            >
              All services
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <ul className="border-t border-sand">
              {services.map((service, index) => (
                <li key={service.id} className="border-b border-sand">
                  <Link
                    to={`/services#${service.id}`}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className="group flex items-start gap-5 py-6 sm:gap-7 sm:py-7"
                  >
                    <span className="eyebrow w-7 shrink-0 pt-1.5 text-champagne">0{index + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1.4rem] leading-snug text-ink transition-colors duration-300 group-hover:text-ink/70 sm:text-[1.6rem]">
                        {service.title}
                      </span>
                      <span className="mt-2 block max-w-md text-[14px] leading-[1.75] text-ink/55">
                        {service.summary}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="mt-2 h-5 w-5 shrink-0 text-ink/25 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Image follows the active row on desktop */}
          <Reveal delay={120} className="hidden lg:block">
            <div className="sticky top-28 overflow-hidden rounded-[1.15rem] bg-ivory">
              <div className="relative aspect-[4/5]">
                {services.map((service, index) => (
                  <img
                    key={service.id}
                    src={service.image}
                    alt={service.title}
                    width={900}
                    height={1125}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                    }`}
                  />
                ))}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/55 to-transparent"
                />
                <p className="absolute bottom-6 left-6 text-[11px] tracking-[0.22em] text-white/80 uppercase">
                  0{active + 1} — {services[active].title}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
