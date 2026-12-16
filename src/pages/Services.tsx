import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import CtaSection from "../sections/CtaSection";
import { services } from "../data/site";
import { ArrowRightIcon } from "../components/ui/Icon";

export default function Services() {
  return (
    <>
      <PageHero
        label="Services"
        title={
          <>
            What we do,
            <br className="hidden sm:block" /> and how we do it
          </>
        }
        intro="Six disciplines that cover the life of a property — from the first valuation to the day you hand over the keys. Each is led by a named advisor."
      />

      <section className="bg-white pb-20 md:pb-28 lg:pb-32">
        <div className="container-x">
          <ul className="border-t border-sand">
            {services.map((service, index) => (
              <li key={service.id} id={service.id} className="scroll-mt-28 border-b border-sand">
                <Reveal>
                  <article className="grid gap-8 py-12 md:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                    <div className={`overflow-hidden rounded-[1.15rem] ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                      <img
                        src={service.image}
                        alt={service.title}
                        width={900}
                        height={700}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-center">
                      <span className="eyebrow text-champagne">0{index + 1}</span>
                      <h2 className="mt-4 font-display text-[clamp(1.5rem,3vw,2.15rem)] leading-[1.15]">
                        {service.title}
                      </h2>
                      <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-ink/60">{service.summary}</p>
                      <p className="mt-3 max-w-xl text-[14px] leading-[1.8] text-ink/50">{service.detail}</p>
                      <Link
                        to="/contact"
                        className="group mt-7 inline-flex items-center gap-3 text-[11.5px] font-medium tracking-[0.18em] text-ink/60 uppercase transition-colors duration-300 hover:text-ink"
                      >
                        Enquire about this service
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                          <ArrowRightIcon className="h-4 w-4" />
                        </span>
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
