import { Link } from "react-router-dom";
import type { Property } from "../../data/properties";
import { formatNumber, formatPriceShort } from "../../lib/format";
import { BathIcon, BedIcon, HeartIcon, PinIcon } from "../ui/Icon";

type PropertyCardProps = {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  priority?: boolean;
  className?: string;
};

export default function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  priority = false,
  className = "",
}: PropertyCardProps) {
  return (
    <article className={`group relative ${className}`}>
      <Link
        to={`/properties/${property.slug}`}
        className="block overflow-hidden rounded-[1.15rem] bg-ivory"
        aria-label={`${property.name}, ${property.location.label} — ${property.priceLabel}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={property.image}
            alt={property.imageAlt}
            width={1200}
            height={1500}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
          <span className="absolute top-4 left-4 rounded-full bg-ivory/95 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] text-ink/70 uppercase backdrop-blur-sm">
            {property.type}
          </span>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => onToggleFavorite(property.id)}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remove ${property.name} from saved` : `Save ${property.name}`}
        className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-ink/60 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ivory hover:text-ink"
      >
        <HeartIcon filled={isFavorite} className={`h-[17px] w-[17px] ${isFavorite ? "text-champagne" : ""}`} />
      </button>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate font-display text-[1.3rem] leading-snug text-ink">
            <Link
              to={`/properties/${property.slug}`}
              className="transition-colors duration-300 hover:text-ink/70 focus-visible:text-ink/70"
            >
              {property.name}
            </Link>
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink/50">
            <PinIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{property.location.label}</span>
          </p>
        </div>
        <p className="shrink-0 pt-1 font-display text-[1.05rem] text-ink">{formatPriceShort(property.price)}</p>
      </div>

      <dl className="mt-4 flex items-center gap-5 border-t border-sand pt-3.5 text-[12.5px] text-ink/55">
        <div className="flex items-center gap-1.5">
          <BedIcon className="h-4 w-4 text-ink/35" />
          <dt className="sr-only">Bedrooms</dt>
          <dd>{property.beds} bd</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <BathIcon className="h-4 w-4 text-ink/35" />
          <dt className="sr-only">Bathrooms</dt>
          <dd>{property.baths} ba</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Interior area</dt>
          <dd>{formatNumber(property.sqft)} sq ft</dd>
        </div>
      </dl>
    </article>
  );
}
