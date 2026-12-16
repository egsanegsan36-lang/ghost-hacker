import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getPropertyBySlug,
  getSimilarProperties,
  type Property,
} from "../data/properties";
import { getAgent } from "../data/team";
import { formatNumber, formatPrice, propertyLocation } from "../lib/format";
import { photoUrl } from "../lib/images";
import { PropertyGallery } from "../components/property/PropertyGallery";
import { PropertyCard } from "../components/property/PropertyCard";
import { FavoriteButton } from "../components/property/FavoriteButton";
import { EnquiryModal } from "../components/property/EnquiryModal";
import { Reveal } from "../components/ui/Reveal";
import { Area, ArrowRight, Bath, Bed, Calendar, Check, Mail, MapPin, Phone } from "../components/ui/Icons";
import { NotFound } from "../components/layout/NotFound";
import "./pages.css";

const DetailView = ({ property }: { property: Property }) => {
  const [modal, setModal] = useState<"contact" | "viewing" | null>(null);
  const agent = getAgent(property.agentId);
  const similar = getSimilarProperties(property);

  return (
    <>
      <article className="detail">
        <div className="shell detail__crumbs">
          <nav aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/properties">Properties</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{property.name}</li>
            </ol>
          </nav>
        </div>

        <div className="shell detail__grid">
          <div className="detail__gallery">
            <PropertyGallery images={property.images} name={property.name} />
          </div>

          <Reveal className="detail__body">
              <section className="detail__section">
                <p className="eyebrow">The property</p>
                <h2 className="detail__heading">About this property</h2>
                {property.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="detail__para">
                    {paragraph}
                  </p>
                ))}
              </section>

              <section className="detail__section">
                <h3 className="detail__subheading">Key features</h3>
                <ul className="detail__chips">
                  {property.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </section>

              <section className="detail__section">
                <h3 className="detail__subheading">Amenities</h3>
                <ul className="detail__amenities">
                  {property.amenities.map((amenity) => (
                    <li key={amenity}>
                      <Check size={14} />
                      {amenity}
                    </li>
                  ))}
                </ul>
            </section>
          </Reveal>

          <aside className="detail__aside">
            <div className="summary">
              <div className="summary__top">
                <span className="summary__type">{property.type}</span>
                <FavoriteButton
                  id={property.id}
                  name={property.name}
                  className="favorite--inline summary__fav"
                />
              </div>
              <h1 className="summary__title">{property.name}</h1>
              <p className="summary__loc">
                <MapPin size={14} />
                {propertyLocation(property)}
              </p>
              <p className="summary__price">{formatPrice(property.price)}</p>

              <dl className="summary__meta">
                <div>
                  <dt>
                    <Bed size={15} /> Bedrooms
                  </dt>
                  <dd>{property.beds}</dd>
                </div>
                <div>
                  <dt>
                    <Bath size={15} /> Bathrooms
                  </dt>
                  <dd>{property.baths}</dd>
                </div>
                <div>
                  <dt>
                    <Area size={15} /> Interior
                  </dt>
                  <dd>{formatNumber(property.sqft)} sq ft</dd>
                </div>
                <div>
                  <dt>
                    <Calendar size={15} /> Built
                  </dt>
                  <dd>{property.year}</dd>
                </div>
              </dl>

              <div className="summary__actions">
                <button
                  type="button"
                  className="btn btn--gold btn--block"
                  onClick={() => setModal("viewing")}
                >
                  Schedule a viewing
                  <Calendar size={15} />
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--block"
                  onClick={() => setModal("contact")}
                >
                  Contact agent
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="summary__agent">
                <img
                  src={photoUrl(agent.portrait, 160)}
                  alt={`${agent.name}, ${agent.role}`}
                  loading="lazy"
                  decoding="async"
                  width={160}
                  height={160}
                />
                <div>
                  <p className="summary__agent-name">{agent.name}</p>
                  <p className="summary__agent-role">{agent.role}</p>
                  <a className="summary__agent-link" href={`tel:+1${agent.phone.replace(/\D/g, "")}`}>
                    <Phone size={13} /> {agent.phone}
                  </a>
                  <a className="summary__agent-link" href={`mailto:${agent.email}`}>
                    <Mail size={13} /> Email
                  </a>
                </div>
              </div>

              <p className="summary__lot">Lot · {property.lot}</p>
            </div>
          </aside>
        </div>

        <section className="section section--ink similar" aria-labelledby="similar-title">
          <div className="shell">
            <Reveal className="section-head">
              <div>
                <p className="eyebrow">You may also like</p>
                <h2 className="section-title" id="similar-title">
                  Similar properties
                </h2>
              </div>
              <Link className="link-arrow" to="/properties">
                View all properties
                <ArrowRight size={14} />
              </Link>
            </Reveal>
            <div className="cards similar__grid">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </div>
        </section>

        <div className="mobile-cta">
          <div>
            <span className="mobile-cta__label">Guide price</span>
            <strong>{formatPrice(property.price)}</strong>
          </div>
          <button
            type="button"
            className="btn btn--gold btn--sm"
            onClick={() => setModal("viewing")}
          >
            Schedule viewing
          </button>
        </div>

        <EnquiryModal
          open={modal !== null}
          onClose={() => setModal(null)}
          kind={modal ?? "contact"}
          property={property}
          agentName={agent.name}
        />
      </article>
    </>
  );
};

export const PropertyDetailPage = () => {
  const { slug } = useParams();
  const property = slug ? getPropertyBySlug(slug) : undefined;

  if (!property) {
    return (
      <NotFound
        title="This property is no longer listed"
        text="The residence you were looking for may have been sold or withdrawn. Browse the current collection instead."
      />
    );
  }

  return <DetailView key={property.id} property={property} />;
};
