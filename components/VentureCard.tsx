import Link from "next/link";
import type { Venture } from "@/lib/ventures";
import { isExternalHref } from "@/lib/navigation";
import { VentureMotif } from "@/components/motion/VentureMotif";
import { StatusDot } from "@/components/StatusDot";
import { MONO_LABEL_STYLE } from "@/lib/typography";

const STATUS_LIVE = "Live";
const VISIT_LABEL = "Visit";

type VentureCardProps = {
  venture: Venture;
  index: number;
};

/**
 * One venture tile on the homepage: index and category, the venture's
 * motion motif, name, copy, and a status row. The whole tile is the link.
 *
 * @param venture - The venture to render.
 * @param index - Zero-based position, shown as a two-digit number and used
 *   to stagger the reveal and the status pulse.
 */
export function VentureCard({ venture, index }: VentureCardProps) {
  const external = isExternalHref(venture.url);
  const statusColor =
    venture.status === STATUS_LIVE ? "var(--color-brand-on-dark)" : "var(--color-status-pending)";
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={venture.url}
      className="panel-link"
      data-reveal=""
      data-reveal-delay={index * 0.1}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        padding: "clamp(1.5rem, 3vw, 2.25rem)",
        background: "var(--color-paper)",
        color: "inherit",
        textDecoration: "none",
      }}
    >
      <div style={{ ...MONO_LABEL_STYLE, display: "flex", justifyContent: "space-between", color: "var(--color-muted)" }}>
        <span>{number}</span>
        <span>{venture.category}</span>
      </div>
      <VentureMotif motif={venture.motif} />
      <h3 style={{ margin: 0, fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.03em" }}>{venture.name}</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", flex: 1 }}>
        <p style={{ margin: 0, fontSize: "1rem", lineHeight: 1.65, color: "var(--color-subhead)" }}>
          {venture.description}
        </p>
        {venture.detail && (
          <p style={{ margin: 0, fontSize: "0.875rem", lineHeight: 1.6, color: "var(--color-muted)" }}>
            {venture.detail}
          </p>
        )}
      </div>
      <div
        style={{
          ...MONO_LABEL_STYLE,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "1.25rem",
          borderTop: "1px solid var(--color-hairline)",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: statusColor }}>
          <StatusDot color={statusColor} delay={index * 0.4} />
          {venture.status}
        </span>
        <span style={{ color: "var(--color-ink)" }}>
          {VISIT_LABEL} {external ? "↗" : "→"}
        </span>
      </div>
    </Link>
  );
}
