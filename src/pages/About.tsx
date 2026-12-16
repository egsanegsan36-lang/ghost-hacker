import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import TeamSection from "../sections/TeamSection";
import CtaSection from "../sections/CtaSection";
import { stats } from "../data/site";
import { ArrowRightIcon } from "../components/ui/Icon";

const steps = [
  {
    number: "01",
    title: "A conversation",
    body: "We start by understanding how you live, what you are protecting and what the next ten years need to hold — before we show you a single property.",
  },
  {
    number: "02",
    title: "A curated search",
    body: "You see a short list, not a catalogue. Every home we present has been visited, measured and checked against your brief by your advisor.",
  },
  {
    number: "03",
    title: "Negotiation and closing",
    body: "We handle offers, inspections, surveys and paperwork with the same advisor throughout — and we tell you when to walk away.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        label="About us"
        title={
          <>
            A practice built on
            <br className="hidden sm:block" /> architecture and trust
          </>
        }
        intro="Horizon Properties was founded in 2009 with a simple premise: that exceptional homes deserve representation by people who understand design, and that clients deserve the truth about value."
      />

      {/* Story */}
      <section className="bg-white pb-20 md:pb-28 lg:pb-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <div className="overflow-hidden rounded-[1.25rem]">
              <img
                src="/images/about-main.jpg"
                alt="Modern villa with glass facade and olive trees in golden light"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="flex flex-col justify-center">
            <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1.12]">Who We Are</h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-ink/65">
              <p>
                At Horizon Properties, we connect people with extraordinary homes and smart investments. Integrity,
                transparency, and client satisfaction are at the heart of everything we do.
              </p>
              <p>
                Our team of four advisors works across Texas, California, Arizona, Florida and Nevada. We are
                deliberately small: a client works with one advisor from first conversation to closing, and that
                advisor knows the house, the street and the comparables behind the price.
              </p>
              <p>
                Around half of what we sell is never publicly advertised. Those listings move through a private list
                of buyers we have come to know well — people who value discretion as much as architecture.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-sand pt-6">
              <div>
                <p className="font-display text-[1.1rem] text-ink">Daniel Morgan</p>
                <p className="mt-1 text-[10.5px] tracking-[0.16em] text-champagne uppercase">Founder &amp; Managing Director</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-sand bg-ivory py-14 lg:py-16">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-[clamp(1.8rem,3.6vw,2.6rem)] text-ink">{stat.value}</span>
                  <span className="mt-2 block text-[11px] tracking-[0.16em] text-ink/45 uppercase">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              <span className="eyebrow text-champagne">How we work</span>
            </div>
            <h2 className="mt-5 text-[clamp(1.8rem,3.8vw,2.9rem)] leading-[1.1]">
              Three steps, no surprises
            </h2>
          </div>

          <ol className="mt-12 grid gap-10 border-t border-sand pt-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.number} delay={index * 80}>
                <span className="eyebrow text-champagne">{step.number}</span>
                <h3 className="mt-4 font-display text-[1.35rem] text-ink">{step.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.8] text-ink/60">{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={120}>
            <Link
              to="/contact"
              className="group mt-12 inline-flex items-center gap-3 text-[12px] font-medium tracking-[0.18em] text-ink/60 uppercase transition-colors duration-300 hover:text-ink"
            >
              Start a conversation
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                <ArrowRightIcon className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <TeamSection showLink={false} />
      <CtaSection />
    </>
  );
}
