import { Link } from "react-router-dom";
import PropertyCarousel from "../components/property/PropertyCarousel";
import Reveal from "../components/ui/Reveal";
import { ArrowRightIcon } from "../components/ui/Icon";
import type { Property } from "../data/properties";

export default function FeaturedProperties({ properties }: { properties: Property[] }) {
  return (
    <section id="properties" className="scroll-mt-24 bg-ivory py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              <span className="eyebrow text-champagne">Featured</span>
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06]">Featured Properties</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-ink/60">
              A small, considered collection of homes and residences currently represented by our advisors.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 lg:mt-16">
          <PropertyCarousel properties={properties} />
        </div>

        <Reveal delay={80}>
          <div className="mt-12 flex justify-center lg:mt-14">
            <Link
              to="/properties"
              className="group inline-flex items-center gap-3 text-[12px] font-medium tracking-[0.18em] text-ink/70 uppercase transition-colors duration-300 hover:text-ink"
            >
              View all properties
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                <ArrowRightIcon className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
