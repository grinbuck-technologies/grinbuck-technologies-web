// Array-based structure is a permanent architectural requirement. Do not
// collapse back to a single object regardless of how many ventures exist:
// adding a venture is one entry here and nothing else changes.
export type VentureStatus = "Live" | "In Development" | "Coming Soon";

/** Which ambient motion graphic a venture card shows (components/motion). */
export type VentureMotif = "layers" | "bars" | "route";

export type Venture = {
  name: string;
  category: string;
  description: string;
  /** Optional second line, rendered smaller under the description. */
  detail?: string;
  url: string;
  status: VentureStatus;
  motif: VentureMotif;
};

export const ventures: Venture[] = [
  {
    name: "Grinbuck3D",
    category: "Manufacturing",
    description:
      "3D-print production for clients who need parts made to spec and delivered on time. We take every job from prototype to production run.",
    detail: "In-house printing and assembly on our own production floor in Victoria, BC.",
    url: "/grinbuck3d",
    status: "Live",
    motif: "layers",
  },
  {
    name: "tabMonk",
    category: "Fintech",
    description:
      "tabMonk tracks income and expenses, sends invoices, and keeps you ready for tax season. Built for personal budgets and small businesses alike.",
    url: "https://www.tabmonk.com",
    status: "Live",
    motif: "bars",
  },
  {
    name: "QP Quintet",
    category: "International Trade",
    description: "QP Quintet imports and exports goods between India and Canada.",
    url: "https://qpquintet.ca",
    status: "In Development",
    motif: "route",
  },
];
