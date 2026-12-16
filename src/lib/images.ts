const BASE = "https://images.unsplash.com/photo-";

export const photoUrl = (id: string, width = 1200) =>
  `${BASE}${id}?auto=format&fit=crop&w=${width}&q=80`;

export const photoSrcSet = (
  id: string,
  widths: number[] = [480, 800, 1200, 1800],
) => widths.map((width) => `${photoUrl(id, width)} ${width}w`).join(", ");
