/**
 * Data attributes RevealScope animates. Pages opt elements in by markup
 * alone (`<div data-reveal>`), so server components can carry scroll motion
 * without becoming client components themselves. Lives outside the
 * "use client" module so the names stay importable from server code.
 */
export const REVEAL_ATTR = {
  /** Fades and rises once when the element scrolls into view. */
  reveal: "data-reveal",
  /** Extra delay in seconds for a `data-reveal` element, for staggered rows. */
  revealDelay: "data-reveal-delay",
  /** Horizontal bar that fills from the left when it scrolls into view. */
  bar: "data-reveal-bar",
  /** Hero content that plays in on mount. */
  heroEnter: "data-hero-enter",
  /** Hero content that drifts up and fades as its hero scrolls away. */
  heroExit: "data-hero-exit",
  /** The section a `data-hero-exit` element measures its scroll-out against. */
  heroSection: "data-hero-section",
} as const;
