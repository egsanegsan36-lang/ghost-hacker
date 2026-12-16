import { Link } from "react-router-dom";
import { ArrowRight } from "../ui/Icons";
import { photoSrcSet, photoUrl } from "../../lib/images";

const HERO_IMAGE = "1613977257363-707ba9348227";

export const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="hero__media">
      <img
        src={photoUrl(HERO_IMAGE, 1920)}
        srcSet={photoSrcSet(HERO_IMAGE, [960, 1400, 1920, 2400])}
        sizes="100vw"
        alt="A modern villa at dusk with glass walls, a reflecting pool and warm interior light"
        width={1920}
        height={1280}
        decoding="async"
      />
    </div>
    <div className="hero__veil" aria-hidden="true" />

    <div className="hero__inner shell">
      <p className="hero__eyebrow">Est. 2006 · Austin, Texas</p>
      <h1 className="hero__title display" id="hero-title">
        Discover Exceptional{" "}
        <br />
        <em>Homes</em> &amp; Investments
      </h1>
      <p className="hero__lede">
        Premium properties in prime locations. Find your dream home or the perfect investment
        with confidence.
      </p>
      <div className="hero__actions">
        <Link className="btn btn--gold" to="/properties">
          Browse Properties
          <ArrowRight size={15} />
        </Link>
        <Link className="btn btn--ghost" to="/contact">
          Speak to an advisor
        </Link>
      </div>
    </div>

    <div className="hero__cue" aria-hidden="true">
      <span>Scroll</span>
      <span className="hero__cue-line" />
    </div>
  </section>
);
