import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="bg-white pt-[160px] pb-28 lg:pt-[200px] lg:pb-36">
      <div className="container-x text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          <span className="eyebrow text-champagne">404</span>
          <span className="h-px w-8 bg-champagne" aria-hidden="true" />
        </div>
        <h1 className="mx-auto mt-6 max-w-xl text-[clamp(1.9rem,4.4vw,3rem)] leading-[1.1]">
          This address isn't on the market
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-[1.8] text-ink/60">
          The page you were looking for has moved or never existed. The collection is still here.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to="/properties"
            className="inline-flex h-12 items-center rounded-full bg-ink px-7 text-[13px] font-medium text-ivory transition-colors duration-300 hover:bg-ink-soft"
          >
            Browse properties
          </Link>
          <Link
            to="/"
            className="inline-flex h-12 items-center rounded-full border border-ink/15 px-7 text-[13px] font-medium text-ink transition-colors duration-300 hover:border-ink/40"
          >
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
