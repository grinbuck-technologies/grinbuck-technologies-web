import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageShell } from "@/components/PageShell";
import { BeatStack } from "@/components/BeatStack";
import { CtaButton } from "@/components/CtaButton";
import { Eyebrow } from "@/components/Eyebrow";
import { ClickPulse } from "@/components/motion/ClickPulse";
import { clicker } from "@/lib/clickitProducts";
import {
  AUDIENCE_GROUPS,
  AUDIENCE_HEADING,
  AUDIENCE_PILOT_COPY,
  AUDIENCE_SHOP_COPY,
  BREADTH_BEATS,
  CLICKIT_HERO,
  FOCUS_ARGUMENTS,
  FOCUS_CONTEXT,
  FOCUS_EYEBROW,
  FOCUS_HEADING,
  FOCUS_LEAD,
  HONESTY_LEAD,
  PILOT_COPY,
  PILOT_CTA,
  PILOT_HEADING,
  POSITIONING_BEATS,
  PREVALENCE,
  PREVALENCE_NOTE,
  PREVALENCE_SCALE_MAX,
  PREVALENCE_TITLE,
  PRODUCT_FACTS,
  RESEARCH_BEATS,
  RESEARCH_CLOSER,
  RESEARCH_EYEBROW,
  RESEARCH_HEADING,
  SOURCES,
  SOURCES_HEADING,
  TIMELINE,
  TRAINING_BEATS,
  TRAINING_CTA,
  TRAINING_HEADING,
  TRAINING_HONESTY_BEATS,
  VARIANT_BEATS,
} from "@/lib/content/clickit";
import {
  BAND_STYLE,
  BLUEPRINT_GRID_STYLE,
  CONTAINER_STYLE,
  HAIRLINE_GRID_STYLE,
  SECTION_STYLE,
} from "@/lib/styles";
import {
  BODY_STYLE,
  DISPLAY_HEADING_STYLE,
  LEAD_STYLE,
  MONO_LABEL_STYLE,
  SECTION_HEADING_STYLE,
  SUBSECTION_HEADING_STYLE,
} from "@/lib/typography";

export const metadata: Metadata = {
  title: "ClickIT: A pocket clicker for focus and training",
  description:
    "A tactile, pocket-sized clicker for focus. It works by touch, not by sight, so there's nothing to watch and nothing to distract anyone nearby.",
};

const SHOP_HREF = "/grinbuck3d/clickit/quote";
const PILOT_HREF = "/grinbuck3d/clickit/pilot-kit";
const ACCENT = "var(--color-brand-on-dark)";

const SPLIT_STYLE: CSSProperties = {
  ...CONTAINER_STYLE,
  display: "flex",
  flexWrap: "wrap",
  gap: "2.5rem 5rem",
  alignItems: "flex-start",
};
const SPLIT_LEFT: CSSProperties = { flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "1rem" };
const SPLIT_RIGHT: CSSProperties = { flex: "1 1 440px", display: "flex", flexDirection: "column", gap: "2rem" };
const RULED_SECTION: CSSProperties = { ...SECTION_STYLE, borderTop: "1px solid var(--color-hairline)" };

/** `/grinbuck3d/clickit` route: the ClickIT product page. */
export default function ClickitPage() {
  return (
    <PageShell>
      <section
        data-hero-section=""
        style={{ ...BLUEPRINT_GRID_STYLE, borderBottom: "1px solid var(--color-hairline)", overflow: "hidden" }}
      >
        <div
          style={{
            ...CONTAINER_STYLE,
            paddingBlock: "clamp(4rem, 9vw, 6.5rem)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "3rem",
          }}
        >
          <div data-hero-exit="" style={{ flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div data-hero-enter="">
              <Eyebrow>{CLICKIT_HERO.eyebrow}</Eyebrow>
            </div>
            <h1 data-hero-enter="" style={DISPLAY_HEADING_STYLE}>
              Click<span style={{ color: ACCENT }}>IT</span>
            </h1>
            <p data-hero-enter="" style={{ margin: 0, fontSize: "clamp(1.375rem, 2.4vw, 1.75rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>
              {CLICKIT_HERO.tagline}
            </p>
            <p data-hero-enter="" style={{ ...LEAD_STYLE, maxWidth: "54ch" }}>
              {CLICKIT_HERO.thesis}
            </p>
            <div data-hero-enter="">
              <CtaButton href={SHOP_HREF}>{CLICKIT_HERO.cta} →</CtaButton>
            </div>
          </div>
          <div data-hero-exit="" style={{ flex: "0 1 420px", display: "flex", justifyContent: "center" }}>
            <ClickPulse caption={CLICKIT_HERO.motionCaption} />
          </div>
        </div>
      </section>

      <section style={SECTION_STYLE}>
        <div style={SPLIT_STYLE}>
          <div data-reveal="" style={SPLIT_LEFT}>
            <Eyebrow>{"// The product"}</Eyebrow>
            <h2 style={SUBSECTION_HEADING_STYLE}>{clicker.name}</h2>
            <p style={BODY_STYLE}>{clicker.description}</p>
            <BeatStack beats={VARIANT_BEATS} paragraphStyle={{ ...BODY_STYLE, color: "var(--color-muted)" }} />
          </div>
          <dl data-reveal="" data-reveal-delay={0.1} style={{ ...HAIRLINE_GRID_STYLE, flex: "1 1 440px", margin: 0 }}>
            {PRODUCT_FACTS.map((fact) => (
              <div
                key={fact.label}
                style={{
                  background: "var(--color-paper)",
                  padding: "1.125rem 1.5rem",
                  display: "grid",
                  gridTemplateColumns: "120px 1fr",
                  gap: "1rem",
                }}
              >
                <dt style={{ ...MONO_LABEL_STYLE, color: "var(--color-muted)" }}>{fact.label}</dt>
                <dd style={{ margin: 0, fontSize: "0.9375rem" }}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section style={RULED_SECTION}>
        <div style={SPLIT_STYLE}>
          <div data-reveal="" style={SPLIT_LEFT}>
            <Eyebrow>{FOCUS_EYEBROW}</Eyebrow>
            <h2 style={SECTION_HEADING_STYLE}>{FOCUS_HEADING}</h2>
            <p style={{ ...LEAD_STYLE, color: "var(--color-ink)" }}>{FOCUS_LEAD}</p>
            <p style={BODY_STYLE}>{FOCUS_CONTEXT}</p>
          </div>
          <figure
            data-reveal=""
            data-reveal-delay={0.1}
            style={{
              flex: "1 1 440px",
              margin: 0,
              padding: "1.75rem",
              border: "1px solid var(--color-hairline-strong)",
              background: "var(--color-surface)",
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
            }}
          >
            <figcaption style={{ ...MONO_LABEL_STYLE, color: "var(--color-muted)" }}>{PREVALENCE_TITLE}</figcaption>
            {PREVALENCE.map((row) => (
              <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div style={{ ...MONO_LABEL_STYLE, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--color-subhead)" }}>{row.label}</span>
                  <span style={{ color: row.isLatest ? ACCENT : "var(--color-muted)" }}>{row.percent.toFixed(1)}%</span>
                </div>
                <div style={{ height: "10px", background: "var(--color-hairline)" }}>
                  <div
                    data-reveal-bar=""
                    style={{
                      height: "100%",
                      width: `${(row.percent / PREVALENCE_SCALE_MAX) * 100}%`,
                      background: row.isLatest ? ACCENT : "var(--color-brand)",
                    }}
                  />
                </div>
              </div>
            ))}
            <span style={{ fontSize: "0.8125rem", color: "var(--color-faint)" }}>{PREVALENCE_NOTE}</span>
          </figure>
        </div>
      </section>

      <section style={RULED_SECTION}>
        <div style={{ ...CONTAINER_STYLE }}>
          <div style={{ ...HAIRLINE_GRID_STYLE, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            {FOCUS_ARGUMENTS.map((argument, index) => (
              <div
                key={argument.label}
                data-reveal=""
                data-reveal-delay={index * 0.1}
                style={{ background: "var(--color-paper)", padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}
              >
                <span style={{ ...MONO_LABEL_STYLE, color: ACCENT }}>
                  {String(index + 1).padStart(2, "0")} / {argument.label}
                </span>
                <h3 style={{ margin: 0, fontSize: "1.25rem", lineHeight: 1.3, fontWeight: 700 }}>{argument.lead}</h3>
                <BeatStack beats={argument.beats} paragraphStyle={{ ...BODY_STYLE, fontSize: "0.9375rem" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={BAND_STYLE}>
        <div data-reveal="" style={{ ...CONTAINER_STYLE, paddingBlock: "clamp(3.5rem, 8vw, 5.5rem)" }}>
          <p style={{ ...SUBSECTION_HEADING_STYLE, maxWidth: "26ch" }}>
            {HONESTY_LEAD.plain} <span style={{ color: ACCENT }}>{HONESTY_LEAD.accent}</span>
          </p>
        </div>
      </section>

      <section style={SECTION_STYLE}>
        <div style={SPLIT_STYLE}>
          <div data-reveal="" style={SPLIT_LEFT}>
            <Eyebrow>{RESEARCH_EYEBROW}</Eyebrow>
            <h2 style={SUBSECTION_HEADING_STYLE}>{RESEARCH_HEADING}</h2>
          </div>
          <div data-reveal="" data-reveal-delay={0.1} style={SPLIT_RIGHT}>
            <BeatStack beats={RESEARCH_BEATS} paragraphStyle={BODY_STYLE} gap="1rem" />
            <div style={{ borderLeft: `2px solid ${ACCENT}`, paddingLeft: "1.25rem" }}>
              <BeatStack beats={POSITIONING_BEATS} paragraphStyle={{ ...BODY_STYLE, color: "var(--color-ink)" }} gap="1rem" />
            </div>
            <p style={{ ...BODY_STYLE, color: "var(--color-muted)" }}>{RESEARCH_CLOSER}</p>
          </div>
        </div>
      </section>

      <section style={BAND_STYLE}>
        <div
          data-reveal=""
          style={{
            ...CONTAINER_STYLE,
            paddingBlock: "clamp(3rem, 7vw, 4.5rem)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.5rem 3rem",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", maxWidth: "60ch" }}>
            <h2 style={SUBSECTION_HEADING_STYLE}>{PILOT_HEADING}</h2>
            <p style={BODY_STYLE}>{PILOT_COPY}</p>
          </div>
          <CtaButton href={PILOT_HREF}>{PILOT_CTA} →</CtaButton>
        </div>
      </section>

      <section style={SECTION_STYLE}>
        <div style={SPLIT_STYLE}>
          <div data-reveal="" style={SPLIT_LEFT}>
            <Eyebrow>{"// Training"}</Eyebrow>
            <h2 style={SECTION_HEADING_STYLE}>{TRAINING_HEADING}</h2>
            <BeatStack beats={TRAINING_BEATS} paragraphStyle={BODY_STYLE} gap="1rem" />
          </div>
          <ol
            data-reveal=""
            data-reveal-delay={0.1}
            style={{ flex: "1 1 440px", listStyle: "none", margin: 0, padding: 0, position: "relative" }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "1.1rem",
                top: 0,
                bottom: 0,
                width: "1px",
                background: `linear-gradient(${ACCENT}, var(--color-hairline))`,
              }}
            />
            {TIMELINE.map((entry) => (
              <li
                key={entry.step}
                style={{ position: "relative", display: "flex", gap: "1.5rem", padding: "0 0 1.75rem" }}
              >
                <span
                  style={{
                    ...MONO_LABEL_STYLE,
                    flexShrink: 0,
                    width: "2.25rem",
                    height: "2.25rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--color-paper)",
                    border: "1px solid var(--color-hairline-strong)",
                    color: ACCENT,
                  }}
                >
                  {entry.step}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", paddingTop: "0.375rem" }}>
                  {entry.year && <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-muted)" }}>{entry.year}</span>}
                  <span style={{ fontSize: "0.9375rem", lineHeight: 1.6, color: "var(--color-subhead)" }}>{entry.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section style={RULED_SECTION}>
        <div style={SPLIT_STYLE}>
          <div data-reveal="" style={{ ...SPLIT_RIGHT, flex: "1 1 520px" }}>
            <BeatStack beats={BREADTH_BEATS} paragraphStyle={BODY_STYLE} gap="1.25rem" />
          </div>
          <div data-reveal="" data-reveal-delay={0.1} style={{ ...SPLIT_LEFT, flex: "1 1 320px" }}>
            <BeatStack beats={TRAINING_HONESTY_BEATS} paragraphStyle={{ ...BODY_STYLE, color: "var(--color-muted)" }} gap="1rem" />
            <div>
              <CtaButton href={SHOP_HREF} variant="outline">
                {TRAINING_CTA} →
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      <section style={RULED_SECTION}>
        <div style={{ ...CONTAINER_STYLE, display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          <h2 data-reveal="" style={SECTION_HEADING_STYLE}>{AUDIENCE_HEADING}</h2>
          <div style={{ ...HAIRLINE_GRID_STYLE, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
            {AUDIENCE_GROUPS.map((group, index) => (
              <div
                key={group.label}
                data-reveal=""
                data-reveal-delay={index * 0.1}
                style={{ background: "var(--color-paper)", padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}
              >
                <span style={{ ...MONO_LABEL_STYLE, color: ACCENT }}>{group.label}</span>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {group.audience.map((audience) => (
                    <li
                      key={audience}
                      style={{ padding: "0.5rem 0.75rem", border: "1px solid var(--color-hairline-strong)", fontSize: "0.9375rem" }}
                    >
                      {audience}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div data-reveal="" style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem 3rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <p style={BODY_STYLE}>{AUDIENCE_SHOP_COPY}</p>
              <div>
                <CtaButton href={SHOP_HREF}>{CLICKIT_HERO.cta} →</CtaButton>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <p style={BODY_STYLE}>{AUDIENCE_PILOT_COPY}</p>
              <div>
                <CtaButton href={PILOT_HREF} variant="outline">
                  {PILOT_CTA} →
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ ...RULED_SECTION, paddingBlock: "clamp(3rem, 6vw, 4rem)" }}>
        <div style={{ ...CONTAINER_STYLE, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-muted)" }}>{SOURCES_HEADING}</span>
          <ol style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {SOURCES.map((source) => (
              <li key={source.url} style={{ fontSize: "0.875rem", color: "var(--color-muted)" }}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="accent-link" style={{ color: "var(--color-subhead)" }}>
                  {source.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </PageShell>
  );
}
