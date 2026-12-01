import type { CSSProperties } from "react";
import type { VentureMotif as Motif } from "@/lib/ventures";
import { DOT_GRID_STYLE } from "@/lib/styles";
import { MONO_LABEL_STYLE } from "@/lib/typography";

const PANEL_HEIGHT = "140px";
const PANEL_STYLE: CSSProperties = {
  position: "relative",
  height: PANEL_HEIGHT,
  border: "1px solid var(--color-hairline)",
  boxSizing: "border-box",
  overflow: "hidden",
};

// Widths taper upward, like a part growing layer by layer on the bed.
const LAYERS = [
  { width: 150, color: "var(--color-brand)" },
  { width: 140, color: "var(--color-brand)" },
  { width: 124, color: "var(--color-brand-mid)" },
  { width: 104, color: "var(--color-brand-mid)" },
  { width: 80, color: "var(--color-brand-on-dark)" },
  { width: 52, color: "var(--color-brand-on-dark)" },
];
const LAYER_SECONDS = 4;
const LAYER_STEP = 0.25;

const BARS = [
  { height: "60%", color: "var(--color-brand)" },
  { height: "85%", color: "var(--color-brand-mid)" },
  { height: "45%", color: "var(--color-brand)" },
  { height: "95%", color: "var(--color-brand-on-dark)" },
  { height: "70%", color: "var(--color-brand-mid)" },
  { height: "100%", color: "var(--color-brand-on-dark)" },
];
const BAR_SECONDS = 3.2;
const BAR_STEP = 0.3;

const ROUTE_PATH = "M40 100 C 110 10, 190 10, 260 60";
const ROUTE_ENDPOINTS = [
  { cx: 40, cy: 100 },
  { cx: 260, cy: 60 },
];
const ROUTE_SECONDS = 1.6;

function LayerStack() {
  return (
    <div
      style={{
        ...PANEL_STYLE,
        ...DOT_GRID_STYLE,
        display: "flex",
        flexDirection: "column-reverse",
        alignItems: "center",
        gap: "3px",
        padding: "1rem",
      }}
    >
      {LAYERS.map((layer, index) => (
        <div
          key={layer.width}
          style={{
            width: `${layer.width}px`,
            height: "10px",
            flexShrink: 0,
            background: layer.color,
            animation: `gb-layer ${LAYER_SECONDS}s ${index * LAYER_STEP}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function GrowthBars() {
  return (
    <div
      style={{
        ...PANEL_STYLE,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: "10px",
        padding: "1rem",
        backgroundImage: "linear-gradient(var(--color-grid) 1px, transparent 1px)",
        backgroundSize: "100% 27px",
      }}
    >
      {BARS.map((bar, index) => (
        <div
          key={`${bar.height}-${index}`}
          style={{
            width: "22px",
            height: bar.height,
            background: bar.color,
            transformOrigin: "bottom",
            animation: `gb-grow ${BAR_SECONDS}s ease-in-out ${index * BAR_STEP}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function TradeRoute() {
  return (
    <div style={{ ...PANEL_STYLE, ...DOT_GRID_STYLE }}>
      <svg
        viewBox="0 0 300 140"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <path
          d={ROUTE_PATH}
          fill="none"
          stroke="var(--color-brand-on-dark)"
          strokeWidth="2"
          strokeDasharray="6 6"
          style={{ animation: `gb-dash ${ROUTE_SECONDS}s linear infinite` }}
        />
        {ROUTE_ENDPOINTS.map((point) => (
          <circle key={point.cx} cx={point.cx} cy={point.cy} r="6" fill="var(--color-brand-on-dark)" />
        ))}
      </svg>
      <span style={{ ...MONO_LABEL_STYLE, position: "absolute", left: "1.25rem", bottom: "0.75rem", color: "var(--color-muted)" }}>
        IN
      </span>
      <span style={{ ...MONO_LABEL_STYLE, position: "absolute", right: "1.25rem", top: "1.25rem", color: "var(--color-muted)" }}>
        CA
      </span>
    </div>
  );
}

const MOTIFS: Record<Motif, () => React.JSX.Element> = {
  layers: LayerStack,
  bars: GrowthBars,
  route: TradeRoute,
};

type VentureMotifProps = { motif: Motif };

/**
 * Small looping graphic at the top of each homepage venture card, chosen
 * by the venture's `motif` in `lib/ventures`: printed layers for
 * manufacturing, growing bars for fintech, a dashed route for trade.
 * Decorative only.
 *
 * @param motif - Which graphic to draw.
 */
export function VentureMotif({ motif }: VentureMotifProps) {
  const Graphic = MOTIFS[motif];
  return (
    <div aria-hidden="true">
      <Graphic />
    </div>
  );
}
