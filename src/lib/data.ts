// All copy marked PLACEHOLDER is temporary. Replace with real content.

export type Company = {
  id: string;
  name: string;
  short: string;
  logo: string;
  url: string; // PLACEHOLDER: real website URL
  color: string; // brand accent
  colorDeep: string; // darker shade for gradients
  ink: string; // text colour that reads on `color`
  tagline: string;
  description: string;
  services: string[];
};

export const companies: Company[] = [
  {
    id: "sai",
    name: "Sai Motor Works",
    short: "Mechanical",
    logo: "/logos/sai.png",
    url: "#", // PLACEHOLDER
    color: "#f2c200",
    colorDeep: "#7a5d00",
    ink: "#141005",
    tagline: "Expert care for your car",
    description:
      "Servicing, diagnostics and mechanical repairs that keep your car running the way it should. Placeholder description.",
    services: [
      "Logbook servicing",
      "Brakes & suspension",
      "Engine diagnostics",
      "Tyres & wheel alignment",
      "Air-conditioning",
      "Pink & blue slips",
    ],
  },
  {
    id: "smash",
    name: "Hunter Valley Smash Repairs",
    short: "Smash Repairs",
    logo: "/logos/smash.png",
    url: "#", // PLACEHOLDER
    color: "#b3192f",
    colorDeep: "#4a0812",
    ink: "#fff4f2",
    tagline: "Back on the road, like it never happened",
    description:
      "Collision repair, panel beating and paint, with insurance claims handled for you. Placeholder description.",
    services: [
      "Collision repair",
      "Panel beating",
      "Spray painting & colour matching",
      "Insurance claims",
      "Paintless dent removal",
      "Hail damage",
    ],
  },
  {
    id: "deals",
    name: "Deals on Wheelz",
    short: "Car Sales",
    logo: "/logos/deals.png",
    url: "#", // PLACEHOLDER
    color: "#2c4fa3",
    colorDeep: "#0d1838",
    ink: "#eef2ff",
    tagline: "Quality used cars, fair deals",
    description:
      "Inspected used cars, honest trade-ins and finance that fits. Placeholder description.",
    services: [
      "Quality used cars",
      "Trade-ins",
      "Car finance",
      "Pre-purchase inspections",
      "Extended warranty",
      "We buy your car",
    ],
  },
];

// PLACEHOLDER: drop .mp4 files in /public/videos and set `src` (e.g. "/videos/work-1.mp4").
export const works: { title: string; tag: string; src?: string; poster?: string }[] = [
  { title: "Full respray", tag: "Smash Repairs" },
  { title: "Logbook service", tag: "Sai Motor Works" },
  { title: "Fresh arrival", tag: "Deals on Wheelz" },
  { title: "Panel restoration", tag: "Smash Repairs" },
  { title: "Brake rebuild", tag: "Sai Motor Works" },
  { title: "Handover day", tag: "Deals on Wheelz" },
  { title: "Hail damage fix", tag: "Smash Repairs" },
];

// PLACEHOLDER: swap for real client / partner logos.
export const clients = ["Client 1", "Client 2", "Client 3"];

// PLACEHOLDER testimonials
export const testimonials = [
  {
    quote:
      "Placeholder review. They had the car back to me two days early and you honestly can't tell it was ever in an accident.",
    name: "Customer Name",
    role: "Hunter Valley Smash Repairs customer",
    company: "smash",
  },
  {
    quote:
      "Placeholder review. Straight answers, fair price, and they showed me exactly what needed doing and what could wait.",
    name: "Customer Name",
    role: "Sai Motor Works customer",
    company: "sai",
  },
  {
    quote:
      "Placeholder review. No pressure, no games. Found the right car, sorted the finance and drove it home the same week.",
    name: "Customer Name",
    role: "Deals on Wheelz customer",
    company: "deals",
  },
];

// PLACEHOLDER numbers
export const stats = [
  {
    value: "00+",
    label: "Years in Business",
    body: "Placeholder. Years spent keeping Hunter Valley drivers on the road.",
  },
  {
    value: "000+",
    label: "Cars Serviced",
    body: "Placeholder. Services, repairs and inspections across the workshop.",
  },
  {
    value: "000+",
    label: "Happy Customers",
    body: "Placeholder. Locals, fleets and families who keep coming back.",
  },
];

export const navLinks = [
  { label: "Companies", href: "#companies" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];
