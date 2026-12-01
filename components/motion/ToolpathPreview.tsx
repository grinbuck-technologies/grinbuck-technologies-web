import { StatusDot } from "@/components/StatusDot";
import { DOT_GRID_STYLE } from "@/lib/styles";
import { MONO_LABEL_STYLE } from "@/lib/typography";

// Outline of a bracket with a cut-out arch, in the SVG's 400x300 space.
// The nozzle follows the outer outline only, so it uses a shorter path.
const OUTER_PATH = "M60 240 L60 120 L120 60 L280 60 L340 120 L340 240 Z";
const FULL_PATH = `${OUTER_PATH} M150 240 L150 170 A50 50 0 0 1 250 170 L250 240`;
const VIEWBOX_WIDTH = 400;
const VIEWBOX_HEIGHT = 300;
const DRAW_SECONDS = 6;
const PATH_LENGTH = 1200;

const BAR_STYLE = {
  ...MONO_LABEL_STYLE,
  fontSize: "0.6875rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0.75rem 1rem",
  color: "var(--color-muted)",
} as const;

type ToolpathPreviewProps = {
  title: string;
  status: string;
  material: string;
  machine: string;
};

/**
 * Grinbuck3D hero graphic: a slicer-style panel where a part outline draws
 * itself while a nozzle marker travels the perimeter. Decorative.
 *
 * @param title - Top-left label.
 * @param status - Top-right status label next to a pulsing dot.
 * @param material - Bottom-left label.
 * @param machine - Bottom-right label.
 */
export function ToolpathPreview({ title, status, material, machine }: ToolpathPreviewProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: "100%",
        maxWidth: "460px",
        border: "1px solid var(--color-hairline-strong)",
        background: "var(--color-surface)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ ...BAR_STYLE, borderBottom: "1px solid var(--color-hairline)" }}>
        <span>{title}</span>
        <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--color-brand-on-dark)" }}>
          <StatusDot />
          {status}
        </span>
      </div>
      <div style={{ padding: "1.5rem 1.75rem" }}>
        <div
          style={{
            ...DOT_GRID_STYLE,
            position: "relative",
            aspectRatio: `${VIEWBOX_WIDTH} / ${VIEWBOX_HEIGHT}`,
            containerType: "size",
          }}
        >
          <svg
            viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          >
            <path d={FULL_PATH} fill="none" stroke="var(--color-hairline-strong)" strokeWidth="2" />
            <path
              d={FULL_PATH}
              fill="none"
              stroke="var(--color-brand-on-dark)"
              strokeWidth="3"
              strokeDasharray={PATH_LENGTH}
              style={{ animation: `gb-draw ${DRAW_SECONDS}s linear infinite` }}
            />
          </svg>
          {/* offset-path works in the element's own pixels, so the marker
              layer is scaled from the viewBox to the rendered width. */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: `${VIEWBOX_WIDTH}px`,
              height: `${VIEWBOX_HEIGHT}px`,
              transformOrigin: "0 0",
              transform: `scale(calc(100cqw / ${VIEWBOX_WIDTH}px))`,
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                boxSizing: "border-box",
                border: "2px solid var(--color-ink)",
                background: "var(--color-paper)",
                offsetPath: `path("${OUTER_PATH}")`,
                offsetRotate: "0deg",
                animation: `gb-nozzle ${DRAW_SECONDS}s linear infinite`,
              }}
            />
          </div>
        </div>
      </div>
      <div style={{ ...BAR_STYLE, borderTop: "1px solid var(--color-hairline)" }}>
        <span>{material}</span>
        <span>{machine}</span>
      </div>
    </div>
  );
}
