import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import { Button } from "../components/ui/Button";
import { CheckIcon, MailIcon, PhoneIcon, PinIcon } from "../components/ui/Icon";
import { getPropertyBySlug } from "../data/properties";
import { site } from "../data/site";

const inputClasses =
  "h-12 w-full rounded-xl border border-ink/12 bg-white px-4 text-[14px] text-ink placeholder:text-ink/35 transition-colors duration-300 hover:border-ink/25 focus:border-ink/40 focus:outline-none";

export default function Contact() {
  const [params] = useSearchParams();
  const property = getPropertyBySlug(params.get("property") ?? undefined);
  const [name, setName] = useState("");
  const [message, setMessage] = useState(
    property ? `I would like more information about ${property.name} (${property.location.label}).` : "",
  );
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        label="Contact"
        title={
          <>
            Let's talk about
            <br className="hidden sm:block" /> your next move
          </>
        }
        intro="Tell us what you are looking for — a home, an investment, or an honest opinion on a property you already own. We reply within one business day."
      />

      <section className="bg-white pb-20 md:pb-28 lg:pb-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* Form */}
          <Reveal>
            {sent ? (
              <div className="flex h-full flex-col items-start justify-center rounded-[1.25rem] border border-champagne/40 bg-ivory px-8 py-16">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-champagne text-ink">
                  <CheckIcon className="h-6 w-6" />
                </span>
                <h2 className="mt-6 font-display text-[1.8rem] leading-tight text-ink">
                  Thank you{name ? `, ${name.split(" ")[0]}` : ""}
                </h2>
                <p className="mt-3 max-w-sm text-[14.5px] leading-[1.8] text-ink/60">
                  Your message is with an advisor. Expect a reply within one business day — sooner if you are already
                  under offer.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to="/properties"
                    className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-[12.5px] font-medium text-ivory transition-colors duration-300 hover:bg-ink-soft"
                  >
                    Browse properties
                  </Link>
                  <a
                    href={site.phoneHref}
                    className="inline-flex h-11 items-center rounded-full border border-ink/15 px-6 text-[12.5px] font-medium text-ink transition-colors duration-300 hover:border-ink/40"
                  >
                    Call {site.phone}
                  </a>
                </div>
              </div>
            ) : (
              <form
                className="grid gap-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
              >
                {property ? (
                  <div className="flex items-center gap-3 rounded-xl border border-champagne/40 bg-ivory px-4 py-3">
                    <img
                      src={property.image}
                      alt=""
                      width={80}
                      height={80}
                      loading="lazy"
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-[10.5px] tracking-[0.16em] text-champagne uppercase">Regarding</p>
                      <Link
                        to={`/properties/${property.slug}`}
                        className="block truncate text-[13.5px] font-medium text-ink hover:underline"
                      >
                        {property.name} — {property.priceLabel}
                      </Link>
                    </div>
                  </div>
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="eyebrow mb-2.5 block text-ink/40">Full name</span>
                    <input
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Jane Ellis"
                      className={inputClasses}
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow mb-2.5 block text-ink/40">Phone</span>
                    <input type="tel" autoComplete="tel" placeholder="(555) 000-0000" className={inputClasses} />
                  </label>
                </div>

                <label className="block">
                  <span className="eyebrow mb-2.5 block text-ink/40">Email</span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="jane@email.com"
                    className={inputClasses}
                  />
                </label>

                <label className="block">
                  <span className="eyebrow mb-2.5 block text-ink/40">I'm interested in</span>
                  <select className={inputClasses} defaultValue={property ? "Buying" : "Buying"}>
                    <option>Buying</option>
                    <option>Selling</option>
                    <option>Investment</option>
                    <option>Valuation</option>
                    <option>Relocation</option>
                    <option>Something else</option>
                  </select>
                </label>

                <label className="block">
                  <span className="eyebrow mb-2.5 block text-ink/40">Message</span>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tell us what you are looking for…"
                    className="w-full rounded-xl border border-ink/12 bg-white px-4 py-3 text-[14px] text-ink placeholder:text-ink/35 transition-colors duration-300 hover:border-ink/25 focus:border-ink/40 focus:outline-none"
                  />
                </label>

                <Button type="submit" variant="primary" size="lg" className="mt-1 w-full sm:w-auto">
                  Send message
                </Button>
                <p className="text-[11.5px] leading-relaxed text-ink/40">
                  Your details stay with Horizon Properties. No lists, no third parties.
                </p>
              </form>
            )}
          </Reveal>

          {/* Details */}
          <Reveal delay={100}>
            <div className="rounded-[1.25rem] bg-ivory p-7 sm:p-9">
              <p className="eyebrow text-champagne">Office</p>

              <ul className="mt-6 space-y-5 text-[14px]">
                <li>
                  <a href={site.phoneHref} className="flex items-start gap-4 text-ink/70 transition-colors duration-300 hover:text-ink">
                    <PhoneIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                    <span>
                      {site.phone}
                      <span className="mt-0.5 block text-[12px] text-ink/40">Mon – Fri, 9:00 – 18:00</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-start gap-4 text-ink/70 transition-colors duration-300 hover:text-ink"
                  >
                    <MailIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                    {site.email}
                  </a>
                </li>
                <li className="flex items-start gap-4 text-ink/70">
                  <PinIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-champagne" />
                  <span>
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </span>
                </li>
              </ul>

              <div className="mt-8 border-t border-sand pt-6">
                <p className="text-[13px] leading-[1.8] text-ink/55">
                  Private viewings are arranged seven days a week. For press, careers or development enquiries, write
                  to{" "}
                  <a href={`mailto:${site.email}`} className="text-ink underline decoration-champagne underline-offset-4">
                    {site.email}
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[1.25rem]">
              <img
                src="/images/about-detail.jpg"
                alt="Timber louvred facade screening a glazed elevation"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
