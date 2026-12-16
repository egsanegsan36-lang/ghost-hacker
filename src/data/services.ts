export interface Service {
  id: string;
  title: string;
  summary: string;
  detail: string;
  points: string[];
  image: string;
}

export const services: Service[] = [
  {
    id: "luxury-home-sales",
    title: "Luxury Home Sales",
    summary: "Representation for architecturally significant homes.",
    detail:
      "We present exceptional homes to a qualified international audience, with photography, film and print produced in-house and viewings conducted privately.",
    points: ["Private viewings", "In-house photography & film", "International buyer network"],
    image: "1613490493576-7fde63acd811",
  },
  {
    id: "property-investment",
    title: "Property Investment",
    summary: "Underwriting, acquisition and portfolio strategy.",
    detail:
      "Our investment team models every acquisition on real numbers — yield, hold cost and exit — and advises on structuring across single assets or portfolios.",
    points: ["Market underwriting", "Acquisition advisory", "Portfolio structuring"],
    image: "1600596542815-ffad4c1539a9",
  },
  {
    id: "property-marketing",
    title: "Property Marketing",
    summary: "Editorial campaigns built around the architecture.",
    detail:
      "Every listing is treated as a story. We produce the campaign end to end — art direction, photography, film, copy and placement — to reach the right buyers, not the largest audience.",
    points: ["Art direction", "Film & photography", "Targeted placement"],
    image: "1512917774080-9991f1c4c750",
  },
  {
    id: "real-estate-advisory",
    title: "Real Estate Advisory",
    summary: "Independent counsel on complex property decisions.",
    detail:
      "From estate planning to renovation feasibility, we provide independent, fee-based advice with no conflict of interest in the outcome.",
    points: ["Valuation review", "Renovation feasibility", "Estate & succession planning"],
    image: "1600607687920-4e2a09cf159d",
  },
  {
    id: "property-valuation",
    title: "Property Valuation",
    summary: "Precise, evidence-led appraisals.",
    detail:
      "We value properties against comparable transactions, replacement cost and current demand, delivering a written appraisal suitable for lending, insurance or estate purposes.",
    points: ["Comparable analysis", "Written appraisal", "Lending & insurance reports"],
    image: "1600566753190-17f0baa2a6c3",
  },
  {
    id: "relocation-services",
    title: "Relocation Services",
    summary: "A single point of contact for a move at any scale.",
    detail:
      "We manage the practical side of relocation — neighbourhood guidance, school introductions, interiors and household logistics — so the move is quiet and complete.",
    points: ["Neighbourhood guidance", "Interiors & styling", "Household logistics"],
    image: "1600607688969-a5bfcd646154",
  },
];

export const whyChooseUs = [
  {
    title: "Architectural expertise",
    text: "Our advisors trained in architecture and design before real estate. We understand the buildings we represent, and we know what makes one worth owning.",
  },
  {
    title: "A quiet, private process",
    text: "Most of what we sell is never publicly listed. Discretion is standard, not an upgrade — and your information stays with your advisor.",
  },
  {
    title: "Guidance past the sale",
    text: "Renovation, interiors, insurance, management: we stay involved after closing, because the relationship is longer than the transaction.",
  },
];

export const stats = [
  { value: "18", label: "Years advising" },
  { value: "480+", label: "Homes placed" },
  { value: "$1.2B", label: "Transaction volume" },
  { value: "96%", label: "Client referrals" },
];
