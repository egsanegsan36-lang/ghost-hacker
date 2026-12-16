import { Link } from "react-router-dom";
import { PageHeader } from "../components/layout/PageHeader";
import { WhyChoose } from "../components/home/WhyChoose";
import { TeamSection } from "../components/home/TeamSection";
import { CtaSection } from "../components/home/CtaSection";
import { Reveal } from "../components/ui/Reveal";
import { ArrowRight } from "../components/ui/Icons";
import { photoSrcSet, photoUrl } from "../lib/images";
import "./pages.css";

const STORY_MAIN = "1613977257363-707ba9348227";
const STORY_SIDE = "1600566753086-00f18fb6b3ea";

export const AboutPage = () => (
  <>
    <PageHeader
      eyebrow="About Horizon"
      title={
        <>
          A quieter way to <em>buy property</em>
        </>
      }
      lede="Horizon Properties was founded in 2006 on a simple premise: that buying an exceptional home should feel considered, private and unhurried."
    />

    <section className="section section--paper story" aria-labelledby="story-title">
      <div className="shell story__grid">
        <Reveal className="story__copy">
          <p className="eyebrow">Our story</p>
          <h2 className="section-title" id="story-title">
            Founded on architecture, built on trust.
          </h2>
          <p className="lede story__lede">
            Daniel Morgan spent a decade in architectural practice before founding Horizon. That
            background still shapes how we work: we look at a building before we look at a
            spreadsheet, and we would rather lose a listing than misrepresent one.
          </p>
          <p className="story__para">
            Today the firm advises private clients, families and family offices across the
            American South and West. Most of what we sell is never publicly listed. Our clients
            tend to come to us through other clients — ninety-six percent of our business, in
            fact.
          </p>
          <p className="story__para">
            We keep the team deliberately small so that every client works directly with a
            partner, and every property is presented by someone who has walked it.
          </p>
          <Link className="btn btn--ink" to="/contact">
            Speak with an advisor
            <ArrowRight size={15} />
          </Link>
        </Reveal>

        <Reveal className="story__media" delay={120}>
          <figure className="story__figure story__figure--tall">
            <img
              src={photoUrl(STORY_MAIN, 900)}
              srcSet={photoSrcSet(STORY_MAIN, [600, 900, 1200])}
              sizes="(max-width: 900px) 100vw, 40vw"
              alt="A contemporary villa lit at dusk, seen across its reflecting pool"
              loading="lazy"
              decoding="async"
              width={900}
              height={1100}
            />
          </figure>
          <figure className="story__figure story__figure--wide">
            <img
              src={photoUrl(STORY_SIDE, 700)}
              srcSet={photoSrcSet(STORY_SIDE, [400, 700, 1000])}
              sizes="(max-width: 900px) 50vw, 20vw"
              alt="Interior detail with pale oak floors and a garden view"
              loading="lazy"
              decoding="async"
              width={700}
              height={520}
            />
          </figure>
        </Reveal>
      </div>
    </section>

    <WhyChoose />
    <TeamSection />
    <CtaSection />
  </>
);
