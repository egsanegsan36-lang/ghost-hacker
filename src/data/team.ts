export interface Agent {
  id: string;
  name: string;
  role: string;
  bio: string;
  phone: string;
  email: string;
  portrait: string;
  specialties: string[];
}

export const team: Agent[] = [
  {
    id: "daniel-morgan",
    name: "Daniel Morgan",
    role: "Managing Director",
    bio: "Daniel founded Horizon Properties in 2006 after a decade in architecture. He leads the firm's private client practice and its architectural resale division.",
    phone: "(555) 246-7890",
    email: "daniel@horizonproperties.com",
    portrait: "1507003211169-0a1dd7228f2d",
    specialties: ["Architectural resale", "Private clients"],
  },
  {
    id: "olivia-carter",
    name: "Olivia Carter",
    role: "Luxury Property Advisor",
    bio: "Olivia represents coastal and waterfront properties along the Pacific. She is known for discreet off-market transactions and long-standing client relationships.",
    phone: "(555) 246-7891",
    email: "olivia@horizonproperties.com",
    portrait: "1494790108377-be9c29b29330",
    specialties: ["Waterfront", "Off-market"],
  },
  {
    id: "james-wilson",
    name: "James Wilson",
    role: "Investment Consultant",
    bio: "James advises private funds and family offices on residential investment strategy, underwriting and portfolio structuring across the Sun Belt.",
    phone: "(555) 246-7892",
    email: "james@horizonproperties.com",
    portrait: "1500648767791-00dcc994a43e",
    specialties: ["Investment", "Portfolio strategy"],
  },
  {
    id: "sophia-bennett",
    name: "Sophia Bennett",
    role: "Senior Property Specialist",
    bio: "Sophia guides buyers through the acquisition process from first viewing to closing, with a particular focus on new developments and full-floor residences.",
    phone: "(555) 246-7893",
    email: "sophia@horizonproperties.com",
    portrait: "1438761681033-6461ffad8d80",
    specialties: ["New developments", "Relocation"],
  },
];

export const getAgent = (id: string) =>
  team.find((member) => member.id === id) ?? team[0];

export const firm = {
  name: "Horizon Properties",
  phone: "(555) 246-7890",
  phoneHref: "tel:+15552467890",
  email: "hello@horizonproperties.com",
  address: "1420 Westlake Avenue, Suite 900",
  city: "Austin, TX 78701",
  hours: "Mon – Fri, 9:00 – 18:00 · Sat by appointment",
  founded: 2006,
};
