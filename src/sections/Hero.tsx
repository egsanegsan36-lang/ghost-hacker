import { site } from "../data/site";
import { ArrowRightIcon } from "../components/ui/Icon";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[600px] items-start overflow-hidden bg-ink pt-[72px] lg:h-[94svh] lg:max-h-[1000px] lg:min-h-[720px] lg:pt-[84px]">
      {/* Photography */}
      <img
        src="/images/hero.jpg"
        alt="Modern three-storey villa with glass walls and a pool at blue hour"
        width={2000}
        height={1250}
        fetchPriority="high"
        decoding="async"
        className="animate-scale-in absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />

      {/* Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,22,38,0.82)_0%,rgba(10,22,38,0.42)_38%,rgba(10,22,38,0.18)_62%,rgba(10,22,38,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_35%,rgba(10,22,38,0)_35%,rgba(10,22,38,0.35)_100%)]"
      />

      {/* Content */}
      <div className="container-x relative z-10 pt-[13vh] text-center lg:pt-[16vh]">
        <p className="animate-fade-up eyebrow text-champagne-soft" style={{ animationDelay: "80ms" }}>
          Private client real estate
        </p>

        <h1
          className="animate-fade-up mx-auto mt-7 max-w-[19ch] text-[clamp(2.4rem,6.6vw,5.25rem)] leading-[1.04] font-normal text-white"
          style={{ animationDelay: "180ms" }}
        >
          Discover Exceptional{" "}
          <span className="block">Homes &amp; Investments</span>
        </h1>

        <p
          className="animate-fade-up mx-auto mt-7 max-w-[36rem] text-[15px] leading-[1.8] text-white/75 sm:text-[16.5px]"
          style={{ animationDelay: "340ms" }}
        >
          Premium properties in prime locations. Find your dream home or the perfect investment with confidence.
        </p>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-8 hidden justify-center lg:flex">
        <a
          href="#about"
          className="group animate-fade-in flex flex-col items-center gap-3 text-[10.5px] tracking-[0.24em] text-white/60 uppercase transition-colors duration-500 hover:text-white"
          style={{ animationDelay: "700ms" }}
        >
          <span>Scroll</span>
          <span aria-hidden="true" className="h-10 w-px bg-gradient-to-b from-champagne to-white/20" />
        </a>
      </div>

      {/* Contact strip (desktop) */}
      <div className="absolute bottom-8 left-0 hidden lg:block">
        <div className="container-x">
          <a
            href={site.phoneHref}
            className="group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] text-white/70 uppercase transition-colors duration-500 hover:text-white"
          >
            <span className="h-px w-8 bg-champagne transition-all duration-500 group-hover:w-12" />
            Speak with an advisor
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
