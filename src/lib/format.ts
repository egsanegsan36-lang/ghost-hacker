const millions = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 2350000 → "$2.35 Million" */
export const formatPrice = (value: number) =>
  `$${millions.format(value / 1_000_000).replace(/\.?0+$/, "")} Million`;

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export const propertyLocation = (property: {
  city: string;
  region: string;
  country: string;
}) => `${property.city}, ${property.region}, ${property.country}`;
