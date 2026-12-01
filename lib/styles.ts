import type { CSSProperties } from "react";
import { SECTION_MAX_WIDTH, SECTION_PADDING_X, SECTION_PADDING_Y } from "@/lib/constants";

const BLUEPRINT_CELL = "56px";
const DOT_CELL = "12px";

/** Centered content column shared by every section's inner wrapper. */
export const CONTAINER_STYLE: CSSProperties = {
  width: "100%",
  maxWidth: SECTION_MAX_WIDTH,
  margin: "0 auto",
  paddingInline: SECTION_PADDING_X,
  boxSizing: "border-box",
};

/** Default vertical rhythm for a content section. */
export const SECTION_STYLE: CSSProperties = {
  paddingBlock: SECTION_PADDING_Y,
};

/** Faint engineering-paper grid behind heroes. */
export const BLUEPRINT_GRID_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(var(--color-grid) 1px, transparent 1px), linear-gradient(90deg, var(--color-grid) 1px, transparent 1px)",
  backgroundSize: `${BLUEPRINT_CELL} ${BLUEPRINT_CELL}`,
};

/** Dot matrix used inside motion-graphic panels. */
export const DOT_GRID_STYLE: CSSProperties = {
  backgroundImage: "radial-gradient(var(--color-hairline) 1px, transparent 1px)",
  backgroundSize: `${DOT_CELL} ${DOT_CELL}`,
};

/**
 * Grid whose 1px gaps read as hairlines between cells: the container paints
 * the hairline color and each cell paints its own background over it.
 */
export const HAIRLINE_GRID_STYLE: CSSProperties = {
  display: "grid",
  gap: "1px",
  background: "var(--color-hairline)",
  border: "1px solid var(--color-hairline)",
};

/** Full-width band with a raised surface and hairline rules top and bottom. */
export const BAND_STYLE: CSSProperties = {
  background: "var(--color-surface)",
  borderTop: "1px solid var(--color-hairline)",
  borderBottom: "1px solid var(--color-hairline)",
};
