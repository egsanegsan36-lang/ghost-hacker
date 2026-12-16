import { useState } from "react";
import { Link } from "react-router-dom";
import { services } from "../../data/services";
import { Reveal } from "../ui/Reveal";
import { ArrowUpRight } from "../ui/Icons";
import { photoUrl } from "../../lib/images";

export const ServicesSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="section section--paper services" id="services" aria-labelledby="services-title">
      <div className="shell">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="section-title" id="services-title">
              What We Do
            </h2>
          </div>
          <p className="lede">
            Representation, investment and advisory — handled by one team, from the first
            conversation to long after the keys change hands.
          </p>
        </Reveal>

        <div className="services__grid">
          <ul className="services__list">
            {services.map((service, index) => (
              <li key={service.id}>
                <Link
                  to="/services"
                  className={`services__row ${active === index ? "is-active" : ""}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                >
                  <span className="services__num">0{index + 1}</span>
                  <span className="services__title">{service.title}</span>
                  <span className="services__summary">{service.summary}</span>
                  <span className="services__arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="services__preview" aria-hidden="true">
            <img
              key={services[active].image}
              src={photoUrl(services[active].image, 800)}
              alt=""
              loading="lazy"
              decoding="async"
              width={800}
              height={1000}
            />
            <span className="services__preview-label">{services[active].title}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
