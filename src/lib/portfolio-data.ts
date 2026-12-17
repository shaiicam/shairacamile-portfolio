export const profile = {
  name: "Mira Solano",
  role: "Product designer & front-end engineer",
  location: "Lisbon, Portugal",
  email: "hello@mirasolano.com",
  availability: "Taking on two projects for Q1",
  intro:
    "I design and build calm, considered interfaces for products that are anything but simple — nine years of turning dense financial, health and logistics software into something people actually enjoy using.",
  portrait:
    "https://vibe.filesafe.space/1797488813849787276/assets/7864c0ef-a50e-4dc4-9f44-e63a1008e03a.png",
};

export const disciplines = [
  "Product design",
  "Design systems",
  "Interaction design",
  "Front-end engineering",
  "Prototyping",
  "Research",
  "Accessibility",
  "Art direction",
];

export type Project = {
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  blurb: string;
  tags: string[];
  image: string;
  alt: string;
  href: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Ledger",
    subtitle: "Reporting platform for a fintech scale-up",
    year: "2025",
    role: "Lead product designer",
    blurb:
      "A quarterly reporting tool that used to take finance teams four days now takes forty minutes. I rebuilt the information architecture around the questions people actually ask, then shipped the component library that made it possible.",
    tags: ["Product design", "Design system", "React"],
    image:
      "https://vibe.filesafe.space/1797488813849787276/assets/7377623a-9106-4941-a646-901c1c433195.png",
    alt: "A laptop on an oak desk showing the Ledger financial dashboard",
    href: "#work",
  },
  {
    index: "02",
    title: "Quiet Hours",
    subtitle: "Sleep and recovery app, 0 to 180k users",
    year: "2024",
    role: "Design & front-end",
    blurb:
      "Most sleep apps shout. This one whispers. A restrained type system, a single accent, and one honest number on the home screen — retention went up 34% after we removed everything else.",
    tags: ["Mobile", "Brand", "Prototyping"],
    image:
      "https://vibe.filesafe.space/1797488813849787276/assets/27197363-a86d-4f84-9157-753ed0ab958f.png",
    alt: "Three phones showing the Quiet Hours app interface",
    href: "#work",
  },
  {
    index: "03",
    title: "Aura + Oak",
    subtitle: "Identity for a Copenhagen furniture studio",
    year: "2023",
    role: "Art direction",
    blurb:
      "A wordmark drawn from the studio's own joinery marks, printed on uncoated stock in two inks. The system now runs across catalogues, packaging and a very quiet website.",
    tags: ["Identity", "Print", "Type"],
    image:
      "https://vibe.filesafe.space/1797488813849787276/assets/fb739065-9d61-4cd7-85ae-5d952e0a9132.png",
    alt: "Flat lay of Aura + Oak business cards, brochure and letterhead",
    href: "#work",
  },
];

export const stats = [
  { value: "09", label: "Years in practice" },
  { value: "31", label: "Products shipped" },
  { value: "06", label: "Design systems built" },
  { value: "12", label: "Teams mentored" },
];

export const experience = [
  {
    period: "2023 — Now",
    role: "Principal Designer",
    company: "Northwind",
    note: "Fintech infrastructure",
  },
  {
    period: "2020 — 2023",
    role: "Senior Product Designer",
    company: "Fieldnote",
    note: "Logistics · series B",
  },
  {
    period: "2017 — 2020",
    role: "Product Designer",
    company: "Studio Kestrel",
    note: "Health & culture",
  },
  {
    period: "2016 — 2017",
    role: "Front-end Engineer",
    company: "Halcyon Labs",
    note: "First job, first browser",
  },
];

export const socials = [
  { label: "Email", href: "mailto:hello@mirasolano.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "Read.cv", href: "https://read.cv" },
];
