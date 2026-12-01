export const HOME_HERO = {
  eyebrow: "// Grinbuck Technologies Inc.",
  headingLead: "Serious Tech.",
  headingAccent: "Serious Fun.",
  subhead:
    "Grinbuck Technologies designs and manufactures 3D-printed products, builds great software, and engages in trade between India and Canada. Proudly based in Victoria, BC.",
  primaryCta: "See the ventures",
  secondaryCta: "Get in touch",
};

/** Labels around the hero's wireframe cube, one per thing the company does. */
export const HERO_ORBIT_LABELS = ["Make", "Build", "Trade"];

/** Phrases in the capabilities ticker under the hero, in order. */
export const TICKER_ITEMS = [
  "3D-print production",
  "Prototype to production run",
  "Fintech software",
  "Income · Expenses · Invoices",
  "India ⇄ Canada trade",
  "Built in Victoria, BC",
];

export const VENTURES_HEADING = {
  lead: "Three ventures.",
  accent: "Built and run in-house.",
};

export type Capability = { label: string; title: string; detail: string };

export const CAPABILITIES: Capability[] = [
  { label: "Hardware", title: "Bambu Lab P1S fleet", detail: "In-house printing and assembly" },
  { label: "Software", title: "Web & fintech products", detail: "Next.js · React · TypeScript" },
  { label: "Trade", title: "India ⇄ Canada", detail: "Import and export" },
];

export const ABOUT_TEASER = {
  eyebrow: "// About Grinbuck",
  heading: "Independent ventures. One team behind them.",
  beats: [
    "Grinbuck Technologies is a technology company in Victoria, BC. We make physical products, build software, and trade goods between India and Canada.",
    "Each venture runs on its own, with its own product and its own customers. Every venture gets the same discipline: careful engineering, honest execution, and a standard that doesn't slip whether the product is physical, digital, or moving across a border.",
  ],
  cta: "More about us",
};
