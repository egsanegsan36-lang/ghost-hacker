import { Link } from "react-router-dom";
import { ArrowRight, Key } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";

export const CtaSection = () => (
  <section className="section section--sand cta" aria-labelledby="cta-title">
    <div className="shell cta__inner">
      <Reveal className="cta__icon">
        <span className="cta__icon-ring">
          <Key size={26} />
        </span>
      </Reveal>

      <Reveal className="cta__copy" delay={80}>
        <h2 className="cta__title" id="cta-title">
          Ready to Find Your Perfect Property?
        </h2>
        <p className="cta__text">Let our experts guide you to the right home or investment.</p>
      </Reveal>

      <Reveal className="cta__action" delay={160}>
        <Link className="btn btn--ink" to="/contact">
          Get in touch
          <ArrowRight size={15} />
        </Link>
      </Reveal>
    </div>
  </section>
);
