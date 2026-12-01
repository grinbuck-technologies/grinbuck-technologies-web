import { MONO_LABEL_STYLE } from "@/lib/typography";

const RING_SECONDS = 2.4;
const RING_COUNT = 3;
const PRESS_SECONDS = 0.8;

type ClickPulseProps = { caption: string };

/**
 * ClickIT hero graphic: a clicker body whose button presses on a loop,
 * with sound rings expanding out of it. Decorative.
 *
 * @param caption - Mono line under the graphic.
 */
export function ClickPulse({ caption }: ClickPulseProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "420px",
        aspectRatio: "21 / 20",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {Array.from({ length: RING_COUNT }, (_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            width: "52%",
            aspectRatio: "1 / 1",
            border: "2px solid var(--color-brand-on-dark)",
            borderRadius: "50%",
            animation: `gb-ring ${RING_SECONDS}s ease-out ${(index * RING_SECONDS) / RING_COUNT}s infinite`,
          }}
        />
      ))}
      <div
        style={{
          position: "relative",
          width: "170px",
          height: "104px",
          border: "2px solid var(--color-brand-on-dark)",
          background: "var(--color-surface-raised)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "54px",
            height: "54px",
            background: "var(--color-brand-on-dark)",
            animation: `gb-press ${PRESS_SECONDS}s ease-in-out infinite`,
          }}
        />
      </div>
      <span
        style={{
          ...MONO_LABEL_STYLE,
          position: "absolute",
          bottom: 0,
          letterSpacing: "0.14em",
          color: "var(--color-muted)",
        }}
      >
        {caption}
      </span>
    </div>
  );
}
