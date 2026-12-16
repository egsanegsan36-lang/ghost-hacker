import { stats, testimonials, values } from "../data/site";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { QuoteIcon } from "../components/ui/Icon";

export default function WhyChoose() {
  return (
    <section id="why-horizon" className="scroll-mt-24 bg-ink py-20 text-ivory md:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              tone="light"
              label="Why Horizon"
              title={
                <>
                  A quieter way to
                  <br className="hidden sm:block" /> buy and sell
                </>
              }
              intro="Most of our work is done before a property is ever advertised: understanding the house, the street, and what the next owner will need."
            />

            <Reveal delay={200}>
              <figure className="mt-10 border-t border-white/10 pt-8">
                <QuoteIcon className="h-6 w-6 text-champagne/70" />
                <blockquote className="mt-4 font-display text-[1.15rem] leading-[1.6] text-ivory/85">
                  “{testimonials[0].quote}”
                </blockquote>
                <figcaption className="mt-4 text-[11.5px] tracking-[0.16em] text-ivory/40 uppercase">
                  {testimonials[0].name} — {testimonials[0].detail}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div>
            <ul className="border-t border-white/10">
              {values.map((value, index) => (
                <Reveal as="li" key={value.number} delay={index * 70} className="border-b border-white/10">
                  <div className="flex items-start gap-6 py-7">
                    <span className="eyebrow pt-1.5 text-champagne">{value.number}</span>
                    <div>
                      <h3 className="font-display text-[1.35rem] leading-snug text-ivory sm:text-[1.5rem]">
                        {value.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-[14px] leading-[1.8] text-ivory/55">{value.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={120}>
              <dl className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block font-display text-[1.75rem] text-champagne">{stat.value}</span>
                      <span className="mt-1.5 block text-[11px] leading-snug tracking-[0.14em] text-ivory/45 uppercase">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
