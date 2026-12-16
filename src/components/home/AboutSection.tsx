import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import { ArrowRight, ArrowUpRight } from "../ui/Icons";
import { photoSrcSet, photoUrl } from "../../lib/images";

const MAIN_IMAGE = "1523217582562-09d0def993a6";
const SIDE_IMAGE = "1600607687939-ce8a6c25118c";

export const AboutSection = () => (
  <section className="section section--paper about" id="about" aria-labelledby="about-title">
    <div className="shell about__grid">
      <Reveal className="about__copy">
        <p className="eyebrow">About us</p>
        <h2 className="section-title" id="about-title">
          Who We Are
        </h2>
        <p className="lede about__lede">
          At Horizon Properties, we connect people with extraordinary homes and smart
          investments. Integrity, transparency, and client satisfaction are at the heart of
          everything we do.
        </p>
        <p className="about__body">
          Since 2006 we have represented architecturally significant homes across the American
          South and West — quietly, precisely, and with a genuine understanding of what makes a
          building worth owning.
        </p>
        <div className="about__actions">
          <Link className="btn btn--ink" to="/about">
            Learn more
            <ArrowRight size={15} />
          </Link>
          <span className="about__signature">Daniel Morgan, Managing Director</span>
        </div>
      </Reveal>

      <Reveal className="about__media" delay={120}>
        <figure className="about__figure about__figure--main">
          <img
            src={photoUrl(MAIN_IMAGE, 1000)}
            srcSet={photoSrcSet(MAIN_IMAGE, [600, 900, 1200])}
            sizes="(max-width: 900px) 100vw, 45vw"
            alt="A contemporary home with a pool terrace, photographed at golden hour"
            loading="lazy"
            decoding="async"
            width={1000}
            height={750}
          />
        </figure>
        <figure className="about__figure about__figure--side">
          <img
            src={photoUrl(SIDE_IMAGE, 600)}
            srcSet={photoSrcSet(SIDE_IMAGE, [400, 600, 900])}
            sizes="(max-width: 900px) 40vw, 18vw"
            alt="Interior detail with pale oak flooring and floor-to-ceiling glazing"
            loading="lazy"
            decoding="async"
            width={600}
            height={800}
          />
        </figure>
        <Link className="about__badge" to="/about" aria-label="More about Horizon Properties">
          <ArrowUpRight size={20} />
        </Link>
      </Reveal>
    </div>
  </section>
);
