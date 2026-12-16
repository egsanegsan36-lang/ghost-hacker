export type PropertyType = "Villa" | "Estate" | "Residence" | "House" | "Penthouse" | "Retreat";

export type PropertyImage = { src: string; alt: string };

export type Property = {
  id: string;
  slug: string;
  name: string;
  type: PropertyType;
  location: { city: string; state: string; country: string; label: string };
  price: number;
  priceLabel: string;
  beds: number;
  baths: number;
  sqft: number;
  yearBuilt: number;
  lotAcres: number;
  featured: boolean;
  summary: string;
  description: string[];
  features: string[];
  amenities: string[];
  image: string;
  imageAlt: string;
  gallery: PropertyImage[];
  agentId: string;
};

/** Interiors used across the gallery of every listing. */
const interiors: Record<string, string> = {
  living: "/images/interiors/living-glass-pool.jpg",
  kitchen: "/images/interiors/kitchen-marble-island.jpg",
  bedroom: "/images/interiors/bedroom-linen-light.jpg",
  bath: "/images/interiors/bath-stone-tub.jpg",
  stairs: "/images/interiors/stairs-concrete-detail.jpg",
  pool: "/images/interiors/infinity-pool-sunset.jpg",
  terrace: "/images/interiors/terrace-fireplace-dusk.jpg",
  dining: "/images/interiors/dining-open-plan.jpg",
};

const interiorAlts: Record<string, string> = {
  living: "Open-plan living room with full-height glass walls opening onto a pool and garden",
  kitchen: "Kitchen with a marble-topped island and warm wood cabinetry",
  bedroom: "Bedroom in warm window light with white linen bedding",
  bath: "Bathroom with a freestanding stone tub and louvred timber shutters",
  stairs: "Concrete staircase rising in soft natural daylight",
  pool: "Infinity pool at sunset overlooking the coastline",
  terrace: "Covered terrace lounge with a lit fireplace at dusk",
  dining: "Open-plan dining room with a glazed wall onto the garden",
};

const galleryOrder: (keyof typeof interiors)[][] = [
  ["living", "kitchen", "bedroom", "pool"],
  ["pool", "living", "terrace", "bath"],
  ["living", "dining", "bedroom", "kitchen"],
  ["terrace", "living", "kitchen", "bedroom"],
  ["living", "stairs", "bedroom", "pool"],
  ["dining", "living", "kitchen", "terrace"],
  ["living", "bedroom", "bath", "stairs"],
  ["stairs", "living", "kitchen", "bedroom"],
  ["pool", "living", "terrace", "bath"],
  ["living", "kitchen", "bedroom", "pool"],
];

function gallery(slug: string, exteriorAlt: string, index: number): PropertyImage[] {
  const order = galleryOrder[index] ?? galleryOrder[0];
  return [
    { src: `/images/properties/${slug}.jpg`, alt: exteriorAlt },
    ...order.map((key) => ({ src: interiors[key], alt: interiorAlts[key] })),
  ];
}

export const properties: Property[] = [
  {
    id: "lakeside-modern-villa",
    slug: "lakeside-modern-villa",
    name: "Lakeside Modern Villa",
    type: "Villa",
    location: { city: "Austin", state: "Texas", country: "USA", label: "Austin, Texas, USA" },
    price: 2350000,
    priceLabel: "$2.35 Million",
    beds: 5,
    baths: 4,
    sqft: 4200,
    yearBuilt: 2021,
    lotAcres: 0.6,
    featured: true,
    summary: "A glass-and-limestone villa set on the quiet north shore, with an infinity pool that meets the lake.",
    description: [
      "Designed by a local studio in 2021, Lakeside Modern Villa is organised around a single idea: the water. Full-height glazing runs the length of the living wing, so the lake is present in every room, and the terrace steps down to an infinity pool that appears to spill into it.",
      "The interiors are deliberately restrained — pale limestone, white oak, and a kitchen built around a single slab of Calacatta marble. The primary suite occupies its own wing with a private courtyard, while three guest bedrooms sit above the garden level.",
    ],
    features: [
      "Full-height glazing along the lake elevation",
      "Infinity-edge pool with limestone terrace",
      "Chef's kitchen with Calacatta marble island",
      "Primary suite with private courtyard",
      "White oak floors and integrated joinery",
      "Three-car garage with EV charging",
    ],
    amenities: [
      "Infinity pool",
      "Lake access",
      "Home cinema",
      "Wine cellar",
      "Outdoor kitchen",
      "Smart home system",
      "Guest suite",
      "EV charging",
    ],
    image: "/images/properties/lakeside-modern-villa.jpg",
    imageAlt: "White villa with stacked glass balconies and a pool at blue hour",
    gallery: gallery("lakeside-modern-villa", "White villa with stacked glass balconies and a pool at blue hour", 0),
    agentId: "daniel-morgan",
  },
  {
    id: "pacific-glass-house",
    slug: "pacific-glass-house",
    name: "Pacific Glass House",
    type: "House",
    location: { city: "Malibu", state: "California", country: "USA", label: "Malibu, California, USA" },
    price: 4800000,
    priceLabel: "$4.8 Million",
    beds: 4,
    baths: 3,
    sqft: 3650,
    yearBuilt: 2019,
    lotAcres: 0.4,
    featured: true,
    summary: "A cliff-edge residence of glass and teak, with unobstructed Pacific views from every principal room.",
    description: [
      "Pacific Glass House sits on a bluff above the water, its cantilevered living wing wrapped in structural glass and teak. The architecture is uncompromising: a single open volume, a floating stair, and a terrace that runs the full length of the ocean elevation.",
      "Mornings are quiet here. The kitchen faces east, the primary suite opens to a private deck, and the pool terrace is sheltered from the afternoon wind by a planted screen of native grasses.",
    ],
    features: [
      "Cantilevered ocean-facing living wing",
      "Structural glass with teak mullions",
      "Floating oak staircase",
      "Private primary deck",
      "Heated lap pool and sun terrace",
      "Direct beach path access",
    ],
    amenities: [
      "Ocean views",
      "Heated pool",
      "Beach access",
      "Outdoor shower",
      "Wine store",
      "Solar array",
      "Gated entry",
      "Guest parking",
    ],
    image: "/images/properties/pacific-glass-house.jpg",
    imageAlt: "Glass villa with an infinity pool above the sea at golden hour",
    gallery: gallery("pacific-glass-house", "Glass villa with an infinity pool above the sea at golden hour", 1),
    agentId: "olivia-carter",
  },
  {
    id: "desert-horizon-estate",
    slug: "desert-horizon-estate",
    name: "Desert Horizon Estate",
    type: "Estate",
    location: { city: "Scottsdale", state: "Arizona", country: "USA", label: "Scottsdale, Arizona, USA" },
    price: 3150000,
    priceLabel: "$3.15 Million",
    beds: 5,
    baths: 5,
    sqft: 5100,
    yearBuilt: 2017,
    lotAcres: 1.4,
    featured: true,
    summary: "Low, horizontal architecture in board-formed concrete, framed by saguaro and a mirrored pool.",
    description: [
      "The house is arranged as a series of concrete bars stepping across the desert floor, each oriented to a different view of the McDowell range. Deep overhangs shade the glazing, and the pool runs along the southern edge like a second horizon.",
      "Inside, the palette is warm and mineral: travertine, smoked oak and bronze. A separate casita gives guests their own entrance and terrace, and the motor court is entirely screened from the house.",
    ],
    features: [
      "Board-formed concrete construction",
      "Deep overhangs and shaded courtyards",
      "Mirrored pool along the south elevation",
      "Detached casita with private terrace",
      "Travertine and smoked oak interiors",
      "Screened motor court for four cars",
    ],
    amenities: [
      "Pool and spa",
      "Casita",
      "Outdoor fireplace",
      "Desert landscaping",
      "Gym",
      "Home office",
      "Four-car garage",
      "Mountain views",
    ],
    image: "/images/properties/desert-horizon-estate.jpg",
    imageAlt: "Cantilevered desert house with an infinity pool and mountain views at sunset",
    gallery: gallery("desert-horizon-estate", "Cantilevered desert house with an infinity pool and mountain views at sunset", 2),
    agentId: "james-wilson",
  },
  {
    id: "oceanfront-residence",
    slug: "oceanfront-residence",
    name: "Oceanfront Residence",
    type: "Residence",
    location: { city: "Miami", state: "Florida", country: "USA", label: "Miami, Florida, USA" },
    price: 5200000,
    priceLabel: "$5.2 Million",
    beds: 6,
    baths: 6,
    sqft: 6400,
    yearBuilt: 2020,
    lotAcres: 0.35,
    featured: true,
    summary: "A white modernist residence on the water, with a dock, a palm-lined pool deck and 90 feet of frontage.",
    description: [
      "Completed in 2020, this is a house built for the climate: broad eaves, cross ventilation and a pool deck that reads as an outdoor room. The living spaces open fully to the terrace through sliding glass walls that disappear into the walls.",
      "Six bedrooms are arranged over two floors, with the primary suite taking the entire water-facing corner. A private dock accommodates a tender, and the garden is planted with mature palms and sea grape.",
    ],
    features: [
      "90 feet of protected water frontage",
      "Disappearing sliding glass walls",
      "Private dock with tender lift",
      "Palm-lined pool and sun deck",
      "Primary suite occupying the water corner",
      "Summer kitchen and shaded loggia",
    ],
    amenities: [
      "Private dock",
      "Pool and spa",
      "Summer kitchen",
      "Generator",
      "Impact glazing",
      "Elevator",
      "Two-car garage",
      "Gated entry",
    ],
    image: "/images/properties/oceanfront-residence.jpg",
    imageAlt: "White waterfront residence with floor-to-ceiling glass and tall palms",
    gallery: gallery("oceanfront-residence", "White waterfront residence with floor-to-ceiling glass and tall palms", 3),
    agentId: "olivia-carter",
  },
  {
    id: "modern-hillside-retreat",
    slug: "modern-hillside-retreat",
    name: "Modern Hillside Retreat",
    type: "Retreat",
    location: { city: "Los Angeles", state: "California", country: "USA", label: "Los Angeles, California, USA" },
    price: 3750000,
    priceLabel: "$3.75 Million",
    beds: 4,
    baths: 4,
    sqft: 3900,
    yearBuilt: 2022,
    lotAcres: 0.5,
    featured: true,
    summary: "A cantilevered retreat above the canyon, with city lights on one side and quiet oak woodland on the other.",
    description: [
      "The house steps down the hillside in three volumes, each opening to its own terrace. From the living level, the view runs across the canyon to the basin; behind, the hillside is left largely untouched, with mature oaks and a walking path.",
      "Materials are warm and honest — board-marked concrete, cedar ceilings and blackened steel — and the interiors are calm enough to disappear behind the view.",
    ],
    features: [
      "Three stepped volumes with private terraces",
      "Cantilevered living level over the canyon",
      "Cedar ceilings and blackened steel detailing",
      "Negative-edge plunge pool",
      "Landscaped oak woodland",
      "Two-car carport with storage",
    ],
    amenities: [
      "Plunge pool",
      "Canyon views",
      "City lights view",
      "Outdoor fireplace",
      "Studio",
      "Wine store",
      "Carport",
      "Walking trail",
    ],
    image: "/images/properties/modern-hillside-retreat.jpg",
    imageAlt: "Terraced white hillside villa with a pool deck",
    gallery: gallery("modern-hillside-retreat", "Terraced white hillside villa with a pool deck", 4),
    agentId: "daniel-morgan",
  },
  {
    id: "palm-garden-residence",
    slug: "palm-garden-residence",
    name: "Palm Garden Residence",
    type: "Estate",
    location: { city: "Beverly Hills", state: "California", country: "USA", label: "Beverly Hills, California, USA" },
    price: 6400000,
    priceLabel: "$6.4 Million",
    beds: 6,
    baths: 7,
    sqft: 7200,
    yearBuilt: 2016,
    lotAcres: 0.9,
    featured: true,
    summary: "A walled estate behind mature palms, with a north-south tennis court and a garden designed for entertaining.",
    description: [
      "Behind a hedge and a gate, the property opens into a sequence of garden rooms: a gravel court, a lawn framed by olive trees, and a pool terrace with a pavilion at its edge. The house itself is quietly classical in plan but contemporary in finish.",
      "The ground floor holds a formal living room, a library, and a kitchen that opens to the garden on two sides. Six bedrooms are upstairs, including a primary suite with dual dressing rooms.",
    ],
    features: [
      "Gated and hedged one-acre garden",
      "North-south tennis court",
      "Pool pavilion with outdoor kitchen",
      "Library and formal living room",
      "Primary suite with dual dressing rooms",
      "Staff quarters with separate entrance",
    ],
    amenities: [
      "Tennis court",
      "Pool and spa",
      "Pool pavilion",
      "Gym",
      "Library",
      "Staff quarters",
      "Four-car garage",
      "Gated entry",
    ],
    image: "/images/properties/palm-garden-residence.jpg",
    imageAlt: "White villa with dark stone accents, palms and a long pool",
    gallery: gallery("palm-garden-residence", "White villa with dark stone accents, palms and a long pool", 5),
    agentId: "sophia-bennett",
  },
  {
    id: "contemporary-lake-house",
    slug: "contemporary-lake-house",
    name: "Contemporary Lake House",
    type: "House",
    location: { city: "Lake Tahoe", state: "Nevada", country: "USA", label: "Lake Tahoe, Nevada, USA" },
    price: 2950000,
    priceLabel: "$2.95 Million",
    beds: 4,
    baths: 3,
    sqft: 3300,
    yearBuilt: 2018,
    lotAcres: 0.8,
    featured: false,
    summary: "Timber, stone and glass among the pines, a short walk from a private stretch of shoreline.",
    description: [
      "A house for all four seasons: a stone base anchors the slope, while a timber-and-glass upper volume opens to the lake through the pines. The living room is built around a stone hearth, with a wall of glass that slides back to a covered deck.",
      "The lower level holds a bunk room, a sauna and a mud room with direct access to the trail. Shoreline access is a four-minute walk through the association's private path.",
    ],
    features: [
      "Stone base with timber-and-glass upper volume",
      "Central stone hearth",
      "Sliding glass wall to a covered deck",
      "Sauna and mud room",
      "Private shoreline access",
      "Heated driveway",
    ],
    amenities: [
      "Sauna",
      "Lake access",
      "Deck",
      "Fireplace",
      "Bunk room",
      "Ski storage",
      "Two-car garage",
      "Heated driveway",
    ],
    image: "/images/properties/contemporary-lake-house.jpg",
    imageAlt: "Flat-roof lake house among pines, mirrored in still water",
    gallery: gallery("contemporary-lake-house", "Flat-roof lake house among pines, mirrored in still water", 6),
    agentId: "james-wilson",
  },
  {
    id: "architectural-downtown-penthouse",
    slug: "architectural-downtown-penthouse",
    name: "Architectural Downtown Penthouse",
    type: "Penthouse",
    location: { city: "Austin", state: "Texas", country: "USA", label: "Austin, Texas, USA" },
    price: 1850000,
    priceLabel: "$1.85 Million",
    beds: 3,
    baths: 2,
    sqft: 2150,
    yearBuilt: 2023,
    lotAcres: 0,
    featured: false,
    summary: "A full-floor penthouse with a 900-square-foot terrace above the city, delivered with a private lift lobby.",
    description: [
      "Occupying the top floor of a 2023 tower, the penthouse is organised around a corner living room with glazing on two sides and a terrace that runs the full western elevation. Finishes are warm and precise: oak floors, bronze hardware, and stone in every wet room.",
      "The building offers a concierge, a residents' pool and two secure parking spaces. Restaurants, the river trail and the theatre district are all within a ten-minute walk.",
    ],
    features: [
      "Full-floor layout with private lift lobby",
      "900 sq ft terrace with city views",
      "Corner living room with dual aspect",
      "Oak floors and bronze hardware",
      "Two secure parking spaces",
      "Concierge and residents' pool",
    ],
    amenities: [
      "Private lift",
      "Terrace",
      "Concierge",
      "Residents' pool",
      "Gym",
      "Storage",
      "Two parking spaces",
      "City views",
    ],
    image: "/images/properties/architectural-downtown-penthouse.jpg",
    imageAlt: "Rooftop terrace with a long dining table and city towers at night",
    gallery: gallery("architectural-downtown-penthouse", "Rooftop terrace with a long dining table and city towers at night", 7),
    agentId: "sophia-bennett",
  },
  {
    id: "cliffside-glass-residence",
    slug: "cliffside-glass-residence",
    name: "Cliffside Glass Residence",
    type: "Residence",
    location: { city: "Big Sur", state: "California", country: "USA", label: "Big Sur, California, USA" },
    price: 7900000,
    priceLabel: "$7.9 Million",
    beds: 5,
    baths: 5,
    sqft: 5600,
    yearBuilt: 2021,
    lotAcres: 2.1,
    featured: false,
    summary: "Two acres on the cliff edge, with a glass pavilion, a guest house and a horizon pool above the Pacific.",
    description: [
      "This is a rare piece of coastline: two acres, a private path to the water, and a house that sits low enough to disappear from the road. The main pavilion is almost entirely glass, with a roof that floats on a single steel beam.",
      "A separate guest house holds two suites and a studio. The horizon pool is heated year-round, and the garden is planted only with species native to the coast.",
    ],
    features: [
      "Two acres with private coastal path",
      "Glass pavilion with floating roof",
      "Separate two-suite guest house",
      "Heated horizon pool",
      "Native coastal planting",
      "Off-grid capable power system",
    ],
    amenities: [
      "Horizon pool",
      "Guest house",
      "Studio",
      "Ocean access",
      "Solar and battery",
      "Outdoor shower",
      "Greenhouse",
      "Helipad approval",
    ],
    image: "/images/properties/cliffside-glass-residence.jpg",
    imageAlt: "Aerial view of the residence, lawns and pool at golden hour",
    gallery: gallery("cliffside-glass-residence", "Aerial view of the residence, lawns and pool at golden hour", 8),
    agentId: "daniel-morgan",
  },
  {
    id: "minimalist-garden-villa",
    slug: "minimalist-garden-villa",
    name: "Minimalist Garden Villa",
    type: "Villa",
    location: { city: "Palm Springs", state: "California", country: "USA", label: "Palm Springs, California, USA" },
    price: 2150000,
    priceLabel: "$2.15 Million",
    beds: 3,
    baths: 3,
    sqft: 2480,
    yearBuilt: 2019,
    lotAcres: 0.3,
    featured: false,
    summary: "A single-storey villa of white plaster and glass, wrapped around a courtyard of olive trees.",
    description: [
      "The plan is a simple L around a courtyard, so every room looks onto planting rather than the street. White plaster walls, polished concrete floors and a restrained material palette keep the interiors cool through the desert summer.",
      "The pool terrace is sheltered by the house on two sides, with an outdoor fireplace for the cooler months and a pergola for shade at midday.",
    ],
    features: [
      "Single-storey L-plan around a courtyard",
      "White plaster and polished concrete",
      "Sheltered pool terrace",
      "Outdoor fireplace and pergola",
      "Drought-tolerant planting",
      "Detached studio",
    ],
    amenities: [
      "Pool",
      "Courtyard",
      "Outdoor fireplace",
      "Pergola",
      "Studio",
      "Mountain views",
      "Two-car garage",
      "Desert landscaping",
    ],
    image: "/images/properties/minimalist-garden-villa.jpg",
    imageAlt: "Minimalist stone facade with a lit timber entry at blue hour",
    gallery: gallery("minimalist-garden-villa", "Minimalist stone facade with a lit timber entry at blue hour", 9),
    agentId: "olivia-carter",
  },
];

export const propertyTypes: PropertyType[] = ["Villa", "Estate", "Residence", "House", "Penthouse", "Retreat"];

export const propertyStates = ["Texas", "California", "Arizona", "Florida", "Nevada"];

export const priceBands = [
  { id: "under-2", label: "Under $2M", min: 0, max: 2_000_000 },
  { id: "2-3.5", label: "$2M – $3.5M", min: 2_000_000, max: 3_500_000 },
  { id: "3.5-5", label: "$3.5M – $5M", min: 3_500_000, max: 5_000_000 },
  { id: "5-plus", label: "$5M and above", min: 5_000_000, max: Number.POSITIVE_INFINITY },
];

export function getPropertyBySlug(slug: string | undefined): Property | undefined {
  return properties.find((property) => property.slug === slug);
}

export function getSimilarProperties(property: Property, limit = 3): Property[] {
  return properties
    .filter((candidate) => candidate.id !== property.id)
    .sort((a, b) => {
      const score = (candidate: Property) =>
        (candidate.type === property.type ? 2 : 0) + (candidate.location.state === property.location.state ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
}
