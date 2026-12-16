/** Formats a full price such as 2350000 as "$2.35 Million". */
export function formatPrice(price: number): string {
  if (price >= 1_000_000) {
    const millions = price / 1_000_000;
    const rounded = Math.round(millions * 100) / 100;
    return `$${rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(2).replace(/0$/, "")} Million`;
  }
  return `$${price.toLocaleString("en-US")}`;
}

/** Compact price used on cards: "$2.35M". */
export function formatPriceShort(price: number): string {
  if (price >= 1_000_000) {
    const millions = price / 1_000_000;
    return `$${millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(2).replace(/0$/, "")}M`;
  }
  return `$${Math.round(price / 1000)}K`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
