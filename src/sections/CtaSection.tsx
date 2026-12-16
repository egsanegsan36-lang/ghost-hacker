import { Link } from "react-router-dom";
import Reveal from "../components/ui/Reveal";
import { ArrowRightIcon, KeyIcon } from "../components/ui/Icon";

export default function CtaSection() {
  return (
    <section className="bg-mist py-16 md:py-20 lg:py-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-start gap-10 rounded-[1.5rem] border border-white/70 bg-white/40 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:p-14">
            <div className="flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-8">
              <span className="inline-flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border border-champagne/45 bg-ivory text-champagne">
                <KeyIcon className="h-8 w-8" />
              </span>
              <div>
                <h2 className="max-w-md text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.12]">
                  Ready to Find Your Perfect Property?
                </h2>
                <p className="mt-3 max-w-md text-[14.5px] leading-[1.75] text-ink/55">
                  Let our experts guide you to the right home or investment.
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="group inline-flex h-[54px] shrink-0 items-center gap-3 rounded-full bg-ink px-8 text-[13px] font-medium text-ivory transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ink-soft"
            >
              Get in Touch
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
