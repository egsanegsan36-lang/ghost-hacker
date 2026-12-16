import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import PropertyCard from "../components/property/PropertyCard";
import Reveal from "../components/ui/Reveal";
import Select from "../components/ui/Select";
import { SearchIcon, CloseIcon } from "../components/ui/Icon";
import { priceBands, properties, propertyStates, propertyTypes } from "../data/properties";
import { useFavorites } from "../hooks/useFavorites";

const sortOptions = [
  { id: "featured", label: "Featured first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "size-desc", label: "Largest first" },
  { id: "newest", label: "Newest build" },
];

export default function Properties() {
  const [params, setParams] = useSearchParams();
  const { toggle, isFavorite } = useFavorites();

  const query = params.get("q") ?? "";
  const state = params.get("state") ?? "";
  const type = params.get("type") ?? "";
  const price = params.get("price") ?? "";
  const beds = params.get("beds") ?? "";
  const baths = params.get("baths") ?? "";
  const sort = params.get("sort") ?? "featured";

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const reset = () => setParams(new URLSearchParams(), { replace: true });

  const hasFilters = Boolean(query || state || type || price || beds || baths);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const band = priceBands.find((item) => item.id === price);

    const filtered = properties.filter((property) => {
      const matchesQuery =
        !needle ||
        [property.name, property.location.label, property.type, property.summary]
          .join(" ")
          .toLowerCase()
          .includes(needle);

      return (
        matchesQuery &&
        (!state || property.location.state === state) &&
        (!type || property.type === type) &&
        (!band || (property.price >= band.min && property.price < band.max)) &&
        (!beds || property.beds >= Number(beds)) &&
        (!baths || property.baths >= Number(baths))
      );
    });

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "size-desc":
          return b.sqft - a.sqft;
        case "newest":
          return b.yearBuilt - a.yearBuilt;
        default:
          return Number(b.featured) - Number(a.featured) || b.price - a.price;
      }
    });
  }, [query, state, type, price, beds, baths, sort]);

  return (
    <>
      <PageHero
        label="Properties"
        title={
          <>
            The collection
          </>
        }
        intro="Ten residences currently represented by Horizon — private homes, estates and penthouses across the Sun Belt. Filter the collection, or tell us what you are looking for."
      />

      <section className="bg-white pb-20 md:pb-28 lg:pb-32">
        <div className="container-x">
          {/* Filter panel */}
          <Reveal className="relative z-10 -mt-4 rounded-[1.25rem] border border-sand bg-white p-5 shadow-[0_30px_80px_-60px_rgba(10,22,38,0.45)] sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="relative min-w-0 flex-1">
                <label htmlFor="property-search" className="sr-only">
                  Search properties
                </label>
                <SearchIcon className="pointer-events-none absolute top-1/2 left-5 h-[18px] w-[18px] -translate-y-1/2 text-ink/35" />
                <input
                  id="property-search"
                  type="search"
                  value={query}
                  onChange={(event) => update("q", event.target.value)}
                  placeholder="Search by name, city or feature…"
                  className="h-12 w-full rounded-full border border-ink/12 bg-white pr-5 pl-12 text-[13.5px] text-ink placeholder:text-ink/35 transition-colors duration-300 hover:border-ink/25 focus:border-ink/40 focus:outline-none"
                />
              </div>

              {hasFilters ? (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/12 px-5 text-[12.5px] text-ink/60 transition-colors duration-300 hover:border-ink/30 hover:text-ink"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                  Clear filters
                </button>
              ) : null}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-sand pt-5 sm:grid-cols-2 lg:grid-cols-5">
              <Select label="Location" hideLabel value={state} onChange={(event) => update("state", event.target.value)}>
                <option value="">All locations</option>
                {propertyStates.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>

              <Select label="Property type" hideLabel value={type} onChange={(event) => update("type", event.target.value)}>
                <option value="">All property types</option>
                {propertyTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>

              <Select label="Price range" hideLabel value={price} onChange={(event) => update("price", event.target.value)}>
                <option value="">Any price</option>
                {priceBands.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </Select>

              <Select label="Bedrooms" hideLabel value={beds} onChange={(event) => update("beds", event.target.value)}>
                <option value="">Any bedrooms</option>
                {[3, 4, 5, 6].map((item) => (
                  <option key={item} value={item}>
                    {item}+ bedrooms
                  </option>
                ))}
              </Select>

              <Select label="Bathrooms" hideLabel value={baths} onChange={(event) => update("baths", event.target.value)}>
                <option value="">Any bathrooms</option>
                {[2, 3, 4, 5].map((item) => (
                  <option key={item} value={item}>
                    {item}+ bathrooms
                  </option>
                ))}
              </Select>
            </div>
          </Reveal>

          {/* Results header */}
          <div className="mt-10 flex flex-col gap-5 border-b border-sand pb-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-[13px] tracking-[0.06em] text-ink/50 uppercase" role="status" aria-live="polite">
              {results.length} {results.length === 1 ? "property" : "properties"}
              <span className="text-ink/25"> / {properties.length} in the collection</span>
            </p>
            <Select
              label="Sort by"
              hideLabel
              value={sort}
              onChange={(event) => update("sort", event.target.value)}
              className="sm:w-56"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>

          {/* Grid */}
          {results.length > 0 ? (
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
              {results.map((property, index) => (
                <Reveal as="li" key={property.id} delay={Math.min(index, 5) * 60}>
                  <PropertyCard
                    property={property}
                    isFavorite={isFavorite(property.id)}
                    onToggleFavorite={toggle}
                    priority={index < 3}
                  />
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="mt-16 flex flex-col items-center rounded-[1.25rem] border border-dashed border-ink/15 px-6 py-20 text-center">
              <p className="font-display text-[1.6rem] text-ink">Nothing matches those filters</p>
              <p className="mt-3 max-w-sm text-[14px] leading-[1.75] text-ink/55">
                Try widening the price range or choosing a different location — or speak with an advisor about
                off-market opportunities.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-7 inline-flex h-11 items-center rounded-full bg-ink px-6 text-[12.5px] font-medium text-ivory transition-colors duration-300 hover:bg-ink-soft"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
