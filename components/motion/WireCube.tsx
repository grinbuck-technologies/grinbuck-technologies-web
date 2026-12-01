import type { CSSProperties } from "react";
import { MONO_LABEL_STYLE } from "@/lib/typography";

const CUBE_SIZE = 160; // px
const HALF = CUBE_SIZE / 2;
const SPIN_SECONDS = 14;
const ORBIT_SECONDS = 40;

const FACE_BASE: CSSProperties = { position: "absolute", inset: 0, border: "1.5px solid" };

// Front and back carry a faint fill, the top carries layer lines, so the
// cube reads as a printed solid rather than a bare wireframe.
const FACES: CSSProperties[] = [
  { borderColor: "var(--color-brand-on-dark)", background: "var(--color-brand-glow)", transform: `translateZ(${HALF}px)` },
  { borderColor: "var(--color-brand-on-dark)", background: "var(--color-brand-glow)", transform: `rotateY(180deg) translateZ(${HALF}px)` },
  { borderColor: "var(--color-brand)", transform: `rotateY(90deg) translateZ(${HALF}px)` },
  { borderColor: "var(--color-brand)", transform: `rotateY(-90deg) translateZ(${HALF}px)` },
  {
    borderColor: "var(--color-brand-on-dark)",
    backgroundImage: "linear-gradient(var(--color-brand) 1px, transparent 1px)",
    backgroundSize: "100% 16px",
    transform: `rotateX(90deg) translateZ(${HALF}px)`,
  },
  { borderColor: "var(--color-brand)", transform: `rotateX(-90deg) translateZ(${HALF}px)` },
];

type WireCubeProps = { labels: string[] };

/**
 * Homepage hero graphic: a rotating wireframe cube inside two orbit rings,
 * with a row of mono labels underneath. Pure CSS animation, decorative.
 *
 * @param labels - Short words spread along the bottom edge.
 */
export function WireCube({ labels }: WireCubeProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "400px",
        aspectRatio: "1 / 1",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "900px",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "92%",
          height: "92%",
          border: "1px dashed var(--color-hairline-strong)",
          borderRadius: "50%",
          animation: `gb-spin ${ORBIT_SECONDS}s linear infinite`,
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "-4px",
            left: "50%",
            width: "8px",
            height: "8px",
            marginLeft: "-4px",
            background: "var(--color-brand-on-dark)",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          width: "70%",
          height: "70%",
          border: "1px solid var(--color-hairline)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          width: `${CUBE_SIZE}px`,
          height: `${CUBE_SIZE}px`,
          position: "relative",
          transformStyle: "preserve-3d",
          animation: `gb-spin-3d ${SPIN_SECONDS}s linear infinite`,
        }}
      >
        {FACES.map((face) => (
          <div key={face.transform as string} style={{ ...FACE_BASE, ...face }} />
        ))}
      </div>
      <div
        style={{
          ...MONO_LABEL_STYLE,
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-between",
          color: "var(--color-faint)",
        }}
      >
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}
