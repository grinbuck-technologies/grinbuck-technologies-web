type StatusDotProps = {
  color?: string;
  /** Seconds to offset the pulse, so neighbouring dots don't blink in sync. */
  delay?: number;
};

const DOT_SIZE = "7px";
const PULSE_DURATION = "2s";

/**
 * Small square indicator that pulses slowly. Decorative, so it is hidden
 * from assistive tech; the label next to it carries the meaning.
 *
 * @param color - Fill color; defaults to the on-dark brand green.
 * @param delay - Pulse offset in seconds.
 */
export function StatusDot({ color = "var(--color-brand-on-dark)", delay = 0 }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        flexShrink: 0,
        width: DOT_SIZE,
        height: DOT_SIZE,
        background: color,
        animation: `gb-pulse ${PULSE_DURATION} ease-in-out ${delay}s infinite`,
      }}
    />
  );
}
