import { Link } from "react-router-dom";
import { properties } from "../../data/properties";
import { PropertyCarousel } from "../property/PropertyCarousel";
import { Reveal } from "../ui/Reveal";
import { ArrowRight } from "../ui/Icons";

export const FeaturedProperties = () => {
  const featured = properties.filter((property) => property.featured);

  return (
    <section
      className="section section--ink featured"
      id="featured"
      aria-labelledby="featured-title"
    >
      <div className="shell">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow eyebrow--center">Featured</p>
          <h2 className="section-title" id="featured-title">
            Featured Properties
          </h2>
          <p className="lede">
            A selection from our current collection — private estates, waterfront residences and
            architectural homes, many of them never publicly listed.
          </p>
        </Reveal>
      </div>

      <Reveal delay={100}>
        <PropertyCarousel properties={featured} label="Featured properties" />
      </Reveal>

      <div className="shell featured__foot">
        <Link className="link-arrow" to="/properties">
          View all properties
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
};
