import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { BeatStack } from "@/components/BeatStack";
import { CtaButton } from "@/components/CtaButton";
import { Eyebrow } from "@/components/Eyebrow";
import { VentureCard } from "@/components/VentureCard";
import { WireCube } from "@/components/motion/WireCube";
import { Ticker } from "@/components/motion/Ticker";
import { ventures } from "@/lib/ventures";
import { VENTURES_SECTION_ID } from "@/lib/navigation";
import { NAV_HEIGHT, NAV_SCROLL_OFFSET, SITE_DESCRIPTION, SITE_LEGAL_NAME } from "@/lib/constants";
import {
  ABOUT_TEASER,
  CAPABILITIES,
  HERO_ORBIT_LABELS,
  HOME_HERO,
  TICKER_ITEMS,
  VENTURES_HEADING,
} from "@/lib/content/home";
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
} from "@/lib/typography";

export const metadata: Metadata = {
  title: SITE_LEGAL_NAME,
  description: SITE_DESCRIPTION,
};

const ACCENT = "var(--color-brand-on-dark)";

/**
 * `/` route. The hero and the capabilities ticker together fill exactly the
 * first viewport below the nav, so the ventures section always starts
 * below the fold; everything after that reveals on scroll.
 */
export default function HomePage() {
  return (
    <PageShell>
      <div
        data-hero-section=""
        style={{
          minHeight: `calc(100svh - ${NAV_HEIGHT}px)`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <section
          style={{
            ...BLUEPRINT_GRID_STYLE,
            flex: "1 0 auto",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              ...CONTAINER_STYLE,
              paddingBlock: "clamp(3rem, 7vh, 5rem)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "3rem",
            }}
          >
            <div data-hero-exit="" style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: "1.75rem" }}>
              <div data-hero-enter="">
                <Eyebrow>{HOME_HERO.eyebrow}</Eyebrow>
              </div>
              <h1 data-hero-enter="" style={DISPLAY_HEADING_STYLE}>
                {HOME_HERO.headingLead}
                <br />
                <span style={{ color: ACCENT }}>{HOME_HERO.headingAccent}</span>
                <span
                  aria-hidden="true"
                  style={{
                    display: "inline-block",
                    width: "0.08em",
                    height: "0.8em",
                    marginLeft: "0.08em",
                    background: ACCENT,
                    animation: "gb-blink 1.1s steps(1) infinite",
                  }}
                />
              </h1>
              <p data-hero-enter="" style={{ ...LEAD_STYLE, maxWidth: "56ch" }}>
                {HOME_HERO.subhead}
              </p>
              <div data-hero-enter="" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <CtaButton href={`#${VENTURES_SECTION_ID}`}>{HOME_HERO.primaryCta} ↓</CtaButton>
                <CtaButton href="/contact" variant="outline">
                  {HOME_HERO.secondaryCta}
                </CtaButton>
              </div>
            </div>
            <div data-hero-exit="" style={{ flex: "0 1 400px", display: "flex", justifyContent: "center" }}>
              <WireCube labels={HERO_ORBIT_LABELS} />
            </div>
          </div>
        </section>
        <Ticker items={TICKER_ITEMS} />
      </div>

      <section
        id={VENTURES_SECTION_ID}
        style={{ ...SECTION_STYLE, scrollMarginTop: `${NAV_SCROLL_OFFSET}px` }}
      >
        <div style={{ ...CONTAINER_STYLE, display: "flex", flexDirection: "column", gap: "3rem" }}>
          <div data-reveal="" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Eyebrow>{`// Ventures · ${String(ventures.length).padStart(2, "0")}`}</Eyebrow>
            <h2 style={SECTION_HEADING_STYLE}>
              {VENTURES_HEADING.lead}
              <br />
              <span style={{ color: "var(--color-muted)" }}>{VENTURES_HEADING.accent}</span>
            </h2>
          </div>
          <div style={{ ...HAIRLINE_GRID_STYLE, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            {ventures.map((venture, index) => (
              <VentureCard key={venture.name} venture={venture} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section style={BAND_STYLE}>
        <div
          style={{
            ...CONTAINER_STYLE,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          }}
        >
          {CAPABILITIES.map((capability, index) => (
            <div
              key={capability.label}
              data-reveal=""
              data-reveal-delay={index * 0.1}
              style={{
                padding: "2rem 1.5rem",
                borderLeft: index === 0 ? "none" : "1px solid var(--color-hairline)",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-muted)" }}>{capability.label}</span>
              <span style={{ fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.01em" }}>
                {capability.title}
              </span>
              <span style={{ fontSize: "0.9375rem", color: "var(--color-muted)" }}>{capability.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={SECTION_STYLE}>
        <div
          style={{
            ...CONTAINER_STYLE,
            display: "flex",
            flexWrap: "wrap",
            gap: "2.5rem 5rem",
            alignItems: "flex-start",
          }}
        >
          <div data-reveal="" style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Eyebrow>{ABOUT_TEASER.eyebrow}</Eyebrow>
            <h2 style={SECTION_HEADING_STYLE}>{ABOUT_TEASER.heading}</h2>
          </div>
          <div
            data-reveal=""
            data-reveal-delay={0.1}
            style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "1.25rem" }}
          >
            <BeatStack beats={ABOUT_TEASER.beats} paragraphStyle={BODY_STYLE} gap="1.25rem" />
            <div>
              <CtaButton href="/about" variant="outline">
                {ABOUT_TEASER.cta} →
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
