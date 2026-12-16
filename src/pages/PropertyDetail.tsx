import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PropertyGallery from "../components/property/PropertyGallery";
import PropertyCard from "../components/property/PropertyCard";
import ViewingRequestDialog from "../components/property/ViewingRequestDialog";
import Reveal from "../components/ui/Reveal";
import { ArrowRightIcon, BathIcon, BedIcon, CalendarIcon, CheckIcon, HeartIcon, MailIcon, PhoneIcon, PinIcon } from "../components/ui/Icon";
import { getPropertyBySlug, getSimilarProperties, type Property } from "../data/properties";
import { team } from "../data/site";
import { useFavorites } from "../hooks/useFavorites";
import { formatNumber } from "../lib/format";
import NotFound from "./NotFound";

function Specs({ property }: { property: Property }) {
  const specs = [
    { label: "Bedrooms", value: String(property.beds), Icon: BedIcon },
    { label: "Bathrooms", value: String(property.baths), Icon: BathIcon },
    { label: "Interior", value: `${formatNumber(property.sqft)} sq ft`, Icon: null },
    { label: "Lot", value: property.lotAcres > 0 ? `${property.lotAcres} acres` : "—", Icon: null },
    { label: "Built", value: String(property.yearBuilt), Icon: null },
  ];

  return (
    <dl className="grid grid-cols-2 gap-y-6 rounded-[1.15rem] border border-sand px-6 py-6 sm:grid-cols-5 sm:gap-x-4">
      {specs.map(({ label, value, Icon }) => (
        <div key={label}>
          <dt className="flex items-center gap-1.5 text-[10.5px] tracking-[0.16em] text-ink/40 uppercase">
            {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
            {label}
          </dt>
          <dd className="mt-2 font-display text-[1.1rem] text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function PropertyDetail() {
  const { slug } = useParams();
  const property = getPropertyBySlug(slug);
  const { toggle, isFavorite } = useFavorites();
  const [viewingOpen, setViewingOpen] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => setNearBottom(entry.isIntersecting), { threshold: 0 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (!property) return <NotFound />;

  const agent = team.find((member) => member.id === property.agentId) ?? team[0];
  const similar = getSimilarProperties(property);
  const saved = isFavorite(property.id);

  return (
    <>
      <div className="bg-white pt-[96px] pb-20 lg:pt-[124px] lg:pb-28">
        <div className="container-x">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[11.5px] tracking-[0.1em] text-ink/40 uppercase">
            <Link to="/" className="transition-colors duration-300 hover:text-ink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/properties" className="transition-colors duration-300 hover:text-ink">
              Properties
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink/70">{property.name}</span>
          </nav>

          {/* Title block */}
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-champagne/50 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-champagne uppercase">
                  {property.type}
                </span>
                <span className="flex items-center gap-1.5 text-[12.5px] text-ink/50">
                  <PinIcon className="h-3.5 w-3.5" />
                  {property.location.label}
                </span>
              </div>
              <h1 className="mt-4 text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.08]">{property.name}</h1>
              <p className="mt-3 max-w-xl text-[14.5px] leading-[1.75] text-ink/55">{property.summary}</p>
            </div>

            <div className="flex items-center gap-4 lg:flex-col lg:items-end lg:gap-3">
              <p className="font-display text-[clamp(1.6rem,3vw,2.1rem)] whitespace-nowrap text-ink">
                {property.priceLabel}
              </p>
              <button
                type="button"
                onClick={() => toggle(property.id)}
                aria-pressed={saved}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-[12px] font-medium text-ink/70 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ink/40 hover:text-ink"
              >
                <HeartIcon filled={saved} className={`h-4 w-4 ${saved ? "text-champagne" : ""}`} />
                {saved ? "Saved" : "Save"}
              </button>
            </div>
          </div>

          {/* Gallery */}
          <div className="mt-8 lg:mt-10">
            <PropertyGallery images={property.gallery} title={property.name} />
          </div>

          {/* Body */}
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
            <div>
              <Specs property={property} />

              <section aria-labelledby="overview-heading" className="mt-12">
                <h2 id="overview-heading" className="eyebrow text-champagne">
                  The residence
                </h2>
                <div className="mt-5 space-y-4">
                  {property.description.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="text-[15px] leading-[1.85] text-ink/65">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <section aria-labelledby="features-heading" className="mt-12">
                <h2 id="features-heading" className="eyebrow text-champagne">
                  Key features
                </h2>
                <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {property.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[14px] leading-[1.7] text-ink/70">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-champagne" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="amenities-heading" className="mt-12">
                <h2 id="amenities-heading" className="eyebrow text-champagne">
                  Amenities
                </h2>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="rounded-full border border-ink/10 bg-ivory px-4 py-2 text-[12.5px] text-ink/65"
                    >
                      {amenity}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="location-heading" className="mt-12">
                <h2 id="location-heading" className="eyebrow text-champagne">
                  Location
                </h2>
                <div className="mt-5 flex items-start gap-4 rounded-[1.15rem] border border-sand px-6 py-6">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-champagne" />
                  <div>
                    <p className="font-display text-[1.1rem] text-ink">{property.location.label}</p>
                    <p className="mt-2 max-w-md text-[13.5px] leading-[1.75] text-ink/55">
                      The exact address and access arrangements are shared with qualified buyers on request.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[1.25rem] border border-sand bg-white p-6 shadow-[0_30px_80px_-60px_rgba(10,22,38,0.45)]">
                <p className="eyebrow text-champagne">Listed by</p>

                <div className="mt-5 flex items-center gap-4">
                  <img
                    src={agent.image}
                    alt={`Portrait of ${agent.name}`}
                    width={120}
                    height={120}
                    loading="lazy"
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-display text-[1.15rem] leading-tight text-ink">{agent.name}</p>
                    <p className="mt-1 text-[10.5px] tracking-[0.16em] text-champagne uppercase">{agent.role}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-sand pt-5 text-[13.5px]">
                  <a
                    href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
                    className="flex items-center gap-3 text-ink/70 transition-colors duration-300 hover:text-ink"
                  >
                    <PhoneIcon className="h-4 w-4 text-ink/35" />
                    {agent.phone}
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center gap-3 text-ink/70 transition-colors duration-300 hover:text-ink"
                  >
                    <MailIcon className="h-4 w-4 text-ink/35" />
                    {agent.email}
                  </a>
                </div>

                <div className="mt-6 grid gap-3">
                  <Link
                    to={`/contact?property=${property.slug}`}
                    className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-[13px] font-medium text-ivory transition-colors duration-500 hover:bg-ink-soft"
                  >
                    Contact agent
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setViewingOpen(true)}
                    className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-ink/15 px-6 text-[13px] font-medium text-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ink/50"
                  >
                    <CalendarIcon className="h-4 w-4" />
                    Schedule a viewing
                  </button>
                </div>

                <p className="mt-4 text-center text-[11px] leading-relaxed text-ink/40">
                  Typical response within two hours, seven days a week.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Similar properties */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-champagne" aria-hidden="true" />
                <span className="eyebrow text-champagne">Similar</span>
              </div>
              <h2 className="mt-5 text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1]">You may also like</h2>
            </div>
            <Link
              to="/properties"
              className="hidden items-center gap-2 text-[11.5px] font-medium tracking-[0.18em] text-ink/60 uppercase transition-colors duration-300 hover:text-ink sm:inline-flex"
            >
              All properties
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item, index) => (
              <Reveal as="li" key={item.id} delay={index * 70}>
                <PropertyCard property={item} isFavorite={isFavorite(item.id)} onToggleFavorite={toggle} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Mobile sticky actions */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-white/95 px-4 py-3 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          nearBottom ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-[1.05rem] text-ink">{property.priceLabel}</p>
            <p className="truncate text-[11px] text-ink/45">{property.location.city}</p>
          </div>
          <button
            type="button"
            onClick={() => toggle(property.id)}
            aria-pressed={saved}
            aria-label={saved ? "Remove from saved" : "Save property"}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60"
          >
            <HeartIcon filled={saved} className={`h-[18px] w-[18px] ${saved ? "text-champagne" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setViewingOpen(true)}
            className="inline-flex h-11 shrink-0 items-center rounded-full bg-ink px-5 text-[12.5px] font-medium text-ivory"
          >
            Contact agent
          </button>
        </div>
      </div>

      <ViewingRequestDialog property={property} open={viewingOpen} onClose={() => setViewingOpen(false)} />
    </>
  );
}
