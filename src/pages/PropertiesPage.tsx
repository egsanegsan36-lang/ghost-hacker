import { useMemo, useState } from "react";
import { properties, propertyTypes } from "../data/properties";
import { PropertyCard } from "../components/property/PropertyCard";
import { PageHeader } from "../components/layout/PageHeader";
import { CtaSection } from "../components/home/CtaSection";
import { Search } from "../components/ui/Icons";
import "./pages.css";

const priceRanges = [
  { id: "any", label: "Any price", min: 0, max: Number.POSITIVE_INFINITY },
  { id: "under-2", label: "Under $2M", min: 0, max: 2_000_000 },
  { id: "2-3.5", label: "$2M – $3.5M", min: 2_000_000, max: 3_500_000 },
  { id: "3.5-5", label: "$3.5M – $5M", min: 3_500_000, max: 5_000_000 },
  { id: "over-5", label: "Over $5M", min: 5_000_000, max: Number.POSITIVE_INFINITY },
];

const bedOptions = [0, 3, 4, 5, 6];
const bathOptions = [0, 3, 4, 5, 6];

const sortOptions = [
  { id: "featured", label: "Featured first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "size-desc", label: "Largest first" },
  { id: "newest", label: "Newest build" },
];

const cities = Array.from(new Set(properties.map((property) => property.city))).sort();

const initialFilters = {
  query: "",
  city: "all",
  type: "all",
  price: "any",
  beds: 0,
  baths: 0,
  sort: "featured",
};

export const PropertiesPage = () => {
  const [filters, setFilters] = useState(initialFilters);

  const set = <K extends keyof typeof initialFilters>(key: K, value: (typeof initialFilters)[K]) =>
    setFilters((current) => ({ ...current, [key]: value }));

  const results = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    const range = priceRanges.find((item) => item.id === filters.price) ?? priceRanges[0];

    const list = properties.filter((property) => {
      const matchesQuery =
        !query ||
        `${property.name} ${property.city} ${property.region} ${property.type}`
          .toLowerCase()
          .includes(query);
      const matchesCity = filters.city === "all" || property.city === filters.city;
      const matchesType = filters.type === "all" || property.type === filters.type;
      const matchesPrice = property.price >= range.min && property.price < range.max;
      const matchesBeds = property.beds >= filters.beds;
      const matchesBaths = property.baths >= filters.baths;
      return (
        matchesQuery && matchesCity && matchesType && matchesPrice && matchesBeds && matchesBaths
      );
    });

    return [...list].sort((a, b) => {
      switch (filters.sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "size-desc":
          return b.sqft - a.sqft;
        case "newest":
          return b.year - a.year;
        default:
          return Number(b.featured) - Number(a.featured) || a.price - b.price;
      }
    });
  }, [filters]);

  const dirty =
    filters.query !== "" ||
    filters.city !== "all" ||
    filters.type !== "all" ||
    filters.price !== "any" ||
    filters.beds > 0 ||
    filters.baths > 0;

  return (
    <>
      <PageHeader
        eyebrow="The collection"
        title={
          <>
            Explore our <em>properties</em>
          </>
        }
        lede="Eight current listings across the American South and West — waterfront villas, private estates and full-floor residences. Filter the collection to find what fits."
      />

      <div className="filters">
        <div className="shell filters__inner">
          <div className="filters__search">
            <Search size={16} />
            <label className="visually-hidden" htmlFor="property-search">
              Search properties
            </label>
            <input
              id="property-search"
              type="search"
              placeholder="Search by name, city or type"
              value={filters.query}
              onChange={(event) => set("query", event.target.value)}
            />
          </div>

          <div className="filters__selects">
            <label className="filters__select">
              <span>Location</span>
              <select value={filters.city} onChange={(event) => set("city", event.target.value)}>
                <option value="all">All locations</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>

            <label className="filters__select">
              <span>Type</span>
              <select value={filters.type} onChange={(event) => set("type", event.target.value)}>
                <option value="all">All types</option>
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="filters__select">
              <span>Price</span>
              <select value={filters.price} onChange={(event) => set("price", event.target.value)}>
                {priceRanges.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="filters__select">
              <span>Beds</span>
              <select
                value={filters.beds}
                onChange={(event) => set("beds", Number(event.target.value))}
              >
                {bedOptions.map((count) => (
                  <option key={count} value={count}>
                    {count === 0 ? "Any" : `${count}+`}
                  </option>
                ))}
              </select>
            </label>

            <label className="filters__select">
              <span>Baths</span>
              <select
                value={filters.baths}
                onChange={(event) => set("baths", Number(event.target.value))}
              >
                {bathOptions.map((count) => (
                  <option key={count} value={count}>
                    {count === 0 ? "Any" : `${count}+`}
                  </option>
                ))}
              </select>
            </label>

            <label className="filters__select">
              <span>Sort</span>
              <select value={filters.sort} onChange={(event) => set("sort", event.target.value)}>
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      <section className="section section--paper results" aria-labelledby="results-title">
        <div className="shell">
          <div className="results__bar">
            <h2 className="results__count" id="results-title" aria-live="polite">
              {results.length} {results.length === 1 ? "property" : "properties"}
              <span>{dirty ? "matching your search" : "in the collection"}</span>
            </h2>
            {dirty && (
              <button
                type="button"
                className="results__reset"
                onClick={() => setFilters(initialFilters)}
              >
                Clear filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="cards cards--paper">
              {results.map((property) => (
                <PropertyCard key={property.id} property={property} eager />
              ))}
            </div>
          ) : (
            <div className="results__empty">
              <p className="results__empty-title">No properties match those filters.</p>
              <p className="results__empty-text">
                Try widening the price range or choosing a different location.
              </p>
              <button
                type="button"
                className="btn btn--ink"
                onClick={() => setFilters(initialFilters)}
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
};
