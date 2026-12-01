export const GRINBUCK3D_HERO = {
  eyebrow: "01 / Manufacturing",
  subhead:
    "3D-print production for clients who need parts made to spec and delivered on time. We take every job from prototype to production run.",
  primaryCta: "Get a quote",
  secondaryCta: "See what we've printed",
};

export const TOOLPATH_META = {
  title: "Toolpath preview",
  status: "Printing",
  material: "Material: ABS",
  machine: "Bambu Lab P1S",
};

export type Capability = { name: string; description: string };

// Capability language, not numbers that go stale or invite scrutiny.
export const CAPABILITIES: Capability[] = [
  { name: "Production floor", description: "Machines running client jobs daily, not a hobby setup." },
  { name: "In-house, start to finish", description: "Design, printing, and assembly happen under one roof." },
  { name: "Prototype to production", description: "Same process for one part or a full run." },
  { name: "Victoria, BC", description: "Built and shipped from Vancouver Island." },
];

export const CAPABILITIES_HEADING = "What we do.";
export const CAPABILITIES_COPY =
  "Every part starts as a design file and ends as a finished piece. We handle every step in between in-house, from first prototype through the full production run.";

/** Production pipeline, shown as one mono strip under the capabilities. */
export const PIPELINE_STEPS = ["File", "Slice", "Print", "Assemble", "Ship"];

export const MAKE_HEADING = "What we make.";
export const MAKE_COPY =
  "Alongside client work, Grinbuck3D designs and manufactures its own product lines in-house.";
export const FEATURED_LINE_EYEBROW = "Featured product line";

export const COMMERCIAL_HEADING = "Prototyping or a production run?";
export const COMMERCIAL_COPY =
  "If you have a part to prototype or a batch to produce, tell us what you need. We'll quote it.";
