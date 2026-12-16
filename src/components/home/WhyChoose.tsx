import { Link } from "react-router-dom";
import { stats, whyChooseUs } from "../../data/services";
import { Reveal } from "../ui/Reveal";
import { ArrowRight } from "../ui/Icons";
import { photoSrcSet, photoUrl } from "../../lib/images";

const IMAGE = "1613490493576-7fde63acd811";

export const WhyChoose = () => (
  <section className="section section--ink why" id="why" aria-labelledby="why-title">
    <div className="shell why__grid">
      <Reveal className="why__copy">
        <p className="eyebrow">Why Horizon</p>
        <h2 className="section-title" id="why-title">
          A considered approach to <em>exceptional</em> property.
        </h2>

        <ol className="why__items">
          {whyChooseUs.map((item, index) => (
            <li key={item.title}>
              <span className="why__num">0{index + 1}</span>
              <div>
                <h3 className="why__item-title">{item.title}</h3>
                <p className="why__item-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <Link className="link-arrow" to="/about">
          More about our approach
          <ArrowRight size={14} />
        </Link>
      </Reveal>

      <Reveal className="why__media" delay={120}>
        <img
          src={photoUrl(IMAGE, 1000)}
          srcSet={photoSrcSet(IMAGE, [600, 900, 1200])}
          sizes="(max-width: 900px) 100vw, 42vw"
          alt="A modern villa with an infinity pool overlooking the water at dusk"
          loading="lazy"
          decoding="async"
          width={1000}
          height={1250}
        />
      </Reveal>
    </div>

    <div className="shell">
      <Reveal>
        <dl className="why__stats">
          {stats.map((stat) => (
            <div key={stat.label} className="why__stat">
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);
