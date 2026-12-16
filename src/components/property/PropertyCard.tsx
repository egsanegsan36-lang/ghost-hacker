import { Link } from "react-router-dom";
import type { Property } from "../../data/properties";
import { formatNumber, formatPrice, propertyLocation } from "../../lib/format";
import { photoSrcSet, photoUrl } from "../../lib/images";
import { Area, Bath, Bed, MapPin } from "../ui/Icons";
import { FavoriteButton } from "./FavoriteButton";
import "./property.css";

interface PropertyCardProps {
  property: Property;
  eager?: boolean;
}

export const PropertyCard = ({ property, eager = false }: PropertyCardProps) => (
  <article className="pcard">
    <div className="pcard__media">
      <Link to={`/properties/${property.slug}`} aria-label={`View ${property.name}`}>
        <img
          src={photoUrl(property.images[0], 900)}
          srcSet={photoSrcSet(property.images[0], [480, 800, 1200])}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"
          alt={`${property.name} in ${propertyLocation(property)}`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          width={900}
          height={675}
        />
      </Link>
      <span className="pcard__type">{property.type}</span>
      <FavoriteButton id={property.id} name={property.name} />
    </div>

    <div className="pcard__body">
      <div className="pcard__heading">
        <h3 className="pcard__name">
          <Link to={`/properties/${property.slug}`}>{property.name}</Link>
        </h3>
        <p className="pcard__price">{formatPrice(property.price)}</p>
      </div>
      <p className="pcard__loc">
        <MapPin size={13} />
        {propertyLocation(property)}
      </p>
      <ul className="pcard__meta">
        <li>
          <Bed size={14} />
          {property.beds} Beds
        </li>
        <li>
          <Bath size={14} />
          {property.baths} Baths
        </li>
        <li>
          <Area size={14} />
          {formatNumber(property.sqft)} sq ft
        </li>
      </ul>
    </div>
  </article>
);
