const SCAN_SECONDS = 6;
const SCAN_HEIGHT = "120px";

/**
 * A soft green band that sweeps down its positioned parent on a loop, like
 * a scanner pass. Place inside a `position: relative; overflow: hidden`
 * element. Decorative.
 */
export function ScanLine() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        height: SCAN_HEIGHT,
        marginTop: `calc(-1 * ${SCAN_HEIGHT})`,
        background:
          "linear-gradient(180deg, transparent 0%, var(--color-brand-glow) 85%, var(--color-brand-on-dark) 100%)",
        opacity: 0.6,
        pointerEvents: "none",
        animation: `gb-scan ${SCAN_SECONDS}s linear infinite`,
      }}
    />
  );
}
