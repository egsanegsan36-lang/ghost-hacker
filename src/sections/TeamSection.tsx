import { Link } from "react-router-dom";
import { team } from "../data/site";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { ArrowUpRightIcon, MailIcon, PhoneIcon } from "../components/ui/Icon";

export default function TeamSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="team" className="scroll-mt-24 bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="Our team"
            title={
              <>
                The people behind
                <br className="hidden sm:block" /> the portfolio
              </>
            }
            intro="Four advisors, each with their own discipline — and a shared standard for how a client should be treated."
          />
          {showLink ? (
            <Reveal delay={120}>
              <Link
                to="/team"
                className="group inline-flex items-center gap-3 text-[12px] font-medium tracking-[0.18em] text-ink/60 uppercase transition-colors duration-300 hover:text-ink"
              >
                Meet the team
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          ) : null}
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {team.map((member, index) => (
            <Reveal as="li" key={member.id} delay={index * 70}>
              <article className="group">
                <div className="relative overflow-hidden rounded-[1.15rem] bg-ivory">
                  <img
                    src={member.image}
                    alt={`Portrait of ${member.name}, ${member.role}`}
                    width={800}
                    height={1067}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-within:opacity-100"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center gap-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 text-ink transition-colors duration-300 hover:bg-champagne"
                    >
                      <MailIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={`tel:${member.phone.replace(/[^\d+]/g, "")}`}
                      aria-label={`Call ${member.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 text-ink transition-colors duration-300 hover:bg-champagne"
                    >
                      <PhoneIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="mt-5">
                  <h3 className="font-display text-[1.25rem] leading-snug">{member.name}</h3>
                  <p className="mt-1 text-[11px] tracking-[0.18em] text-champagne uppercase">{member.role}</p>
                  <p className="mt-3 text-[13.5px] leading-[1.7] text-ink/55">{member.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
