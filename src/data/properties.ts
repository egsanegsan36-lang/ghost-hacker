export type PropertyType =
  | "Villa"
  | "House"
  | "Estate"
  | "Residence"
  | "Retreat"
  | "Penthouse";

export interface Property {
  id: string;
  slug: string;
  name: string;
  city: string;
  region: string;
  country: string;
  price: number;
  type: PropertyType;
  beds: number;
  baths: number;
  sqft: number;
  year: number;
  lot: string;
  featured: boolean;
  summary: string;
  description: string[];
  highlights: string[];
  amenities: string[];
  images: string[];
  agentId: string;
}

export const properties: Property[] = [
  {
    id: "lakeside-modern-villa",
    slug: "lakeside-modern-villa",
    name: "Lakeside Modern Villa",
    city: "Austin",
    region: "Texas",
    country: "USA",
    price: 2350000,
    type: "Villa",
    beds: 5,
    baths: 6,
    sqft: 6850,
    year: 2021,
    lot: "0.8 acres",
    featured: true,
    summary:
      "A lakefront villa of glass and travertine, framed by mature oaks and a cantilevered terrace.",
    description: [
      "Set on a private stretch of shoreline twenty minutes from downtown Austin, Lakeside Modern Villa was designed around the water. Floor-to-ceiling glazing runs the length of the living wing, dissolving the line between the great room and the infinity-edge pool beyond.",
      "Materials were chosen for permanence: honed travertine, white oak, blackened steel. The main suite occupies its own wing with a spa bath and a private terrace positioned for sunrise over the lake.",
    ],
    highlights: ["Waterfront", "Infinity pool", "Private dock", "Smart home"],
    amenities: [
      "Infinity-edge pool",
      "Private boat dock",
      "Wine cellar",
      "Home cinema",
      "Gym & wellness suite",
      "Chef's kitchen",
      "Four-car garage",
      "Guest pavilion",
    ],
    images: [
      "1613490493576-7fde63acd811",
      "1600607687939-ce8a6c25118c",
      "1600566753086-00f18fb6b3ea",
      "1582268611958-ebfd161ef9cf",
    ],
    agentId: "daniel-morgan",
  },
  {
    id: "pacific-glass-house",
    slug: "pacific-glass-house",
    name: "Pacific Glass House",
    city: "Malibu",
    region: "California",
    country: "USA",
    price: 4800000,
    type: "House",
    beds: 4,
    baths: 5,
    sqft: 5900,
    year: 2019,
    lot: "0.6 acres",
    featured: true,
    summary:
      "Ocean-facing glass pavilions above the Pacific, with uninterrupted sunset views from every room.",
    description: [
      "Perched on a bluff with one hundred feet of ocean frontage, Pacific Glass House is a study in restraint. Three glass pavilions step down the slope, each opening fully to a terrace and the horizon beyond.",
      "The kitchen is anchored by a ten-foot island of honed marble; the primary suite opens to a private plunge pool. A separate studio pavilion works equally well as a guest house or a quiet office.",
    ],
    highlights: ["Ocean frontage", "Sunset views", "Plunge pool", "Studio pavilion"],
    amenities: [
      "Ocean-view terrace",
      "Plunge pool",
      "Outdoor kitchen",
      "Radiant heating",
      "Solar array",
      "Guest studio",
      "Two-car garage",
      "Private stair to beach",
    ],
    images: [
      "1512917774080-9991f1c4c750",
      "1600607687920-4e2a09cf159d",
      "1493809842364-78817add7ffb",
      "1600210492486-724fe5c67fb0",
    ],
    agentId: "olivia-carter",
  },
  {
    id: "desert-horizon-estate",
    slug: "desert-horizon-estate",
    name: "Desert Horizon Estate",
    city: "Scottsdale",
    region: "Arizona",
    country: "USA",
    price: 3150000,
    type: "Estate",
    beds: 5,
    baths: 5,
    sqft: 7200,
    year: 2022,
    lot: "1.4 acres",
    featured: true,
    summary:
      "Low-slung desert architecture in board-formed concrete, opening onto a courtyard pool and mountain views.",
    description: [
      "Desert Horizon Estate sits against the McDowell foothills, its long horizontal roof line echoing the ridge behind it. Deep overhangs shade the interiors through the afternoon, while the evening courtyard gathers around a fire feature and a still reflecting pool.",
      "Interiors pair board-formed concrete with warm walnut and lime plaster. A casita, an outdoor kitchen and a shaded ramada make the property as suited to entertaining as to quiet retreat.",
    ],
    highlights: ["Mountain views", "Courtyard pool", "Casita", "Desert landscaping"],
    amenities: [
      "Courtyard pool & spa",
      "Fire terrace",
      "Casita",
      "Outdoor kitchen",
      "Motor court",
      "Climate-controlled cellar",
      "Shaded ramada",
      "Desert botanical garden",
    ],
    images: [
      "1600596542815-ffad4c1539a9",
      "1600566753190-17f0baa2a6c3",
      "1600607686527-6fb886090705",
      "1600573472550-8090b5e0745e",
    ],
    agentId: "james-wilson",
  },
  {
    id: "oceanfront-residence",
    slug: "oceanfront-residence",
    name: "Oceanfront Residence",
    city: "Miami",
    region: "Florida",
    country: "USA",
    price: 5200000,
    type: "Residence",
    beds: 6,
    baths: 7,
    sqft: 8100,
    year: 2020,
    lot: "0.5 acres",
    featured: true,
    summary:
      "Direct beachfront living with a resort-grade pool deck, a summer kitchen and a private boardwalk.",
    description: [
      "A rare direct-beachfront parcel on the quieter stretch of the island, Oceanfront Residence was conceived as a private resort. The main house wraps a central courtyard, with the pool deck and summer kitchen positioned for late-afternoon light.",
      "Six suites, a media lounge and a full wellness floor support extended stays. Hurricane-rated glazing and a whole-home generator make the house as practical as it is beautiful.",
    ],
    highlights: ["Direct beachfront", "Resort pool deck", "Wellness floor", "Summer kitchen"],
    amenities: [
      "Resort pool deck",
      "Private boardwalk",
      "Summer kitchen",
      "Wellness floor & sauna",
      "Media lounge",
      "Elevator",
      "Whole-home generator",
      "Staff quarters",
    ],
    images: [
      "1600047509807-ba8f99d2cdde",
      "1600607688969-a5bfcd646154",
      "1600585154526-990dced4db0d",
      "1600047509358-9dc75507daeb",
    ],
    agentId: "sophia-bennett",
  },
  {
    id: "modern-hillside-retreat",
    slug: "modern-hillside-retreat",
    name: "Modern Hillside Retreat",
    city: "Los Angeles",
    region: "California",
    country: "USA",
    price: 3750000,
    type: "Retreat",
    beds: 4,
    baths: 4,
    sqft: 5200,
    year: 2023,
    lot: "0.4 acres",
    featured: true,
    summary:
      "A terraced hillside retreat above the canyon, with a glass-walled pavilion and a lap pool at the edge.",
    description: [
      "Tucked into a canyon ridge, this retreat steps down the hillside in three terraces. The upper pavilion holds the living spaces and opens to a deck that runs the full width of the house; below, a lap pool sits flush with the view.",
      "The material palette is deliberately quiet — limewashed walls, pale oak, unlacquered brass — so the landscape stays the focus. Minutes from the city, the property feels entirely removed from it.",
    ],
    highlights: ["Canyon views", "Lap pool", "Three terraces", "Detached studio"],
    amenities: [
      "Lap pool",
      "Full-width view deck",
      "Outdoor shower",
      "Detached studio",
      "Two-car carport",
      "Mature olive trees",
      "Water filtration",
      "Smart lighting",
    ],
    images: [
      "1568605114967-8130f3a36994",
      "1605276374104-dee2a0ed3cd6",
      "1613977257592-4871e5fcd7c4",
      "1600607687939-ce8a6c25118c",
    ],
    agentId: "daniel-morgan",
  },
  {
    id: "palm-garden-residence",
    slug: "palm-garden-residence",
    name: "Palm Garden Residence",
    city: "Beverly Hills",
    region: "California",
    country: "USA",
    price: 6400000,
    type: "Residence",
    beds: 6,
    baths: 8,
    sqft: 9400,
    year: 2018,
    lot: "1.1 acres",
    featured: true,
    summary:
      "A walled garden estate in the flats, restored and extended with a pool house and a formal lawn.",
    description: [
      "Behind a hedge and a gated motor court, Palm Garden Residence opens to a formal garden that has matured over two decades. The house was comprehensively restored in 2018: new glazing, a reconfigured kitchen wing and a principal suite with its own terrace.",
      "A pool house with a kitchenette and changing room anchors the rear lawn, screened by mature palms and citrus. The property offers something increasingly rare in the neighbourhood — genuine privacy and a garden of real scale.",
    ],
    highlights: ["Walled garden", "Pool house", "Formal lawn", "Gated motor court"],
    amenities: [
      "Pool & spa",
      "Pool house",
      "Formal lawn",
      "Gated motor court",
      "Wine room",
      "Library",
      "Staff suite",
      "Mature orchard",
    ],
    images: [
      "1580587771525-78b9dba3b914",
      "1592595896551-12b371d546d5",
      "1600566753086-00f18fb6b3ea",
      "1582268611958-ebfd161ef9cf",
    ],
    agentId: "olivia-carter",
  },
  {
    id: "contemporary-lake-house",
    slug: "contemporary-lake-house",
    name: "Contemporary Lake House",
    city: "Lake Tahoe",
    region: "Nevada",
    country: "USA",
    price: 2950000,
    type: "House",
    beds: 4,
    baths: 4,
    sqft: 4600,
    year: 2021,
    lot: "0.9 acres",
    featured: false,
    summary:
      "Cedar and glass above the waterline, with a boat house, a stone hearth and ski-in convenience.",
    description: [
      "Contemporary Lake House balances alpine warmth with modern restraint. Cedar cladding and a standing-seam roof shelter a double-height living room anchored by a stone hearth; glazing on three sides frames the lake.",
      "A heated mudroom and gear room handle mountain life, while the boat house and private pier make the most of summer. The village and the lifts are both a short drive away.",
    ],
    highlights: ["Lake frontage", "Boat house", "Stone hearth", "Ski access"],
    amenities: [
      "Private pier",
      "Boat house",
      "Heated mudroom",
      "Ski & gear room",
      "Stone fireplace",
      "Outdoor hot tub",
      "Two-car garage",
      "Generator",
    ],
    images: [
      "1600585154340-be6161a56a0c",
      "1600607687920-4e2a09cf159d",
      "1600047509807-ba8f99d2cdde",
      "1600573472550-8090b5e0745e",
    ],
    agentId: "james-wilson",
  },
  {
    id: "architectural-downtown-penthouse",
    slug: "architectural-downtown-penthouse",
    name: "Architectural Downtown Penthouse",
    city: "Austin",
    region: "Texas",
    country: "USA",
    price: 1850000,
    type: "Penthouse",
    beds: 3,
    baths: 3,
    sqft: 3100,
    year: 2024,
    lot: "Full floor",
    featured: false,
    summary:
      "A full-floor penthouse with wraparound terraces, skyline views and a private lift lobby.",
    description: [
      "Occupying the entire twenty-eighth floor, this penthouse was designed for a collector. A private lift lobby opens to a gallery-like entry; the living space runs the length of the building with wraparound terraces to the east and west.",
      "Interiors are understated and exact: pale oak floors, integrated millwork, a kitchen by a Milanese atelier. Building amenities include a lap pool, a residents' lounge and twenty-four-hour concierge.",
    ],
    highlights: ["Skyline views", "Wraparound terrace", "Private lift", "Concierge"],
    amenities: [
      "Wraparound terraces",
      "Private lift lobby",
      "Concierge",
      "Residents' lap pool",
      "Fitness studio",
      "Wine storage",
      "Two parking spaces",
      "Smart climate control",
    ],
    images: [
      "1564013799919-ab600027ffc6",
      "1600607688969-a5bfcd646154",
      "1493809842364-78817add7ffb",
      "1570129477492-45c003edd2be",
    ],
    agentId: "sophia-bennett",
  },
];

export const propertyTypes: PropertyType[] = [
  "Villa",
  "House",
  "Estate",
  "Residence",
  "Retreat",
  "Penthouse",
];

export const getPropertyBySlug = (slug: string) =>
  properties.find((property) => property.slug === slug);

export const getSimilarProperties = (property: Property, limit = 3) =>
  properties
    .filter((item) => item.id !== property.id)
    .sort((a, b) => {
      const score = (candidate: Property) =>
        (candidate.type === property.type ? 2 : 0) +
        (candidate.region === property.region ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
