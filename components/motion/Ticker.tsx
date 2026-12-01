import { MONO_LABEL_STYLE } from "@/lib/typography";

const MARQUEE_SECONDS = 32;
const SEPARATOR = " / ";
// The track holds two identical copies and slides by exactly half its own
// width, so the loop restarts on a frame that looks identical.
const COPIES = 2;

type TickerProps = { items: string[] };

/**
 * Endless horizontal marquee of short phrases. Decorative: the phrases
 * repeat content that already appears on the page.
 *
 * @param items - Phrases to scroll, in order.
 */
export function Ticker({ items }: TickerProps) {
  const line = items.join(SEPARATOR) + SEPARATOR;
  return (
    <div
      aria-hidden="true"
      style={{
        overflow: "hidden",
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-hairline)",
        borderBottom: "1px solid var(--color-hairline)",
      }}
    >
      <div
        style={{
          ...MONO_LABEL_STYLE,
          fontSize: "0.875rem",
          letterSpacing: "0.12em",
          display: "flex",
          width: "max-content",
          whiteSpace: "pre",
          color: "var(--color-muted)",
          animation: `gb-marquee ${MARQUEE_SECONDS}s linear infinite`,
        }}
      >
        {Array.from({ length: COPIES }, (_, index) => (
          <span key={index} style={{ padding: "1.125rem 0" }}>
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}
