import { Link } from "react-router-dom";
import { PageHeader } from "../components/layout/PageHeader";
import { CtaSection } from "../components/home/CtaSection";
import { Reveal } from "../components/ui/Reveal";
import { ArrowRight, Check } from "../components/ui/Icons";
import { services } from "../data/services";
import { photoSrcSet, photoUrl } from "../lib/images";
import "./pages.css";

export const ServicesPage = () => (
  <>
    <PageHeader
      eyebrow="Services"
      title={
        <>
          Everything around the <em>property</em>
        </>
      }
      lede="Six disciplines, one team. Whether you are buying, selling, investing or relocating, the same advisors stay with you from first conversation to long after closing."
    />

    <section className="section section--paper service-rows" aria-label="Our services">
      <div className="shell">
        {services.map((service, index) => (
          <Reveal
            key={service.id}
            className={`service-row ${index % 2 === 1 ? "is-reversed" : ""}`}
          >
            <figure className="service-row__media">
              <img
                src={photoUrl(service.image, 800)}
                srcSet={photoSrcSet(service.image, [480, 800, 1100])}
                sizes="(max-width: 900px) 100vw, 45vw"
                alt={service.title}
                loading="lazy"
                decoding="async"
                width={800}
                height={600}
              />
            </figure>
            <div className="service-row__copy">
              <span className="service-row__num">0{index + 1}</span>
              <h2 className="service-row__title">{service.title}</h2>
              <p className="service-row__detail">{service.detail}</p>
              <ul className="service-row__points">
                {service.points.map((point) => (
                  <li key={point}>
                    <Check size={14} />
                    {point}
                  </li>
                ))}
              </ul>
              <Link className="link-arrow" to="/contact">
                Enquire about this service
                <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <CtaSection />
  </>
);
