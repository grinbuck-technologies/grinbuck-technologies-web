import type { CSSProperties } from "react";

/**
 * Small mono uppercase label used above headings and on data rows. Color is
 * left to the caller: brand green for section eyebrows, muted for metadata.
 */
export const EYEBROW_STYLE: CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.8125rem",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
};

/** Mono label for metadata, spec rows, and tags. Slightly tighter tracking than an eyebrow. */
export const MONO_LABEL_STYLE: CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
};

/** Page-level hero heading (h1). */
export const DISPLAY_HEADING_STYLE: CSSProperties = {
  margin: 0,
  fontSize: "clamp(3.25rem, 8vw, 7rem)",
  lineHeight: 0.95,
  fontWeight: 800,
  letterSpacing: "-0.045em",
};

/** Section heading (h2). */
export const SECTION_HEADING_STYLE: CSSProperties = {
  margin: 0,
  fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)",
  lineHeight: 1.02,
  fontWeight: 800,
  letterSpacing: "-0.035em",
};

/** Smaller heading for CTA bands and sub-sections. */
export const SUBSECTION_HEADING_STYLE: CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
  lineHeight: 1.08,
  fontWeight: 800,
  letterSpacing: "-0.03em",
};

/** Large intro paragraph under a heading. */
export const LEAD_STYLE: CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.0625rem, 1.4vw, 1.1875rem)",
  lineHeight: 1.65,
  color: "var(--color-subhead)",
};

/** Standard body paragraph. */
export const BODY_STYLE: CSSProperties = {
  margin: 0,
  fontSize: "1.0625rem",
  lineHeight: 1.72,
  color: "var(--color-subhead)",
};
