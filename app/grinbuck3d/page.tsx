import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { CtaButton } from "@/components/CtaButton";
import { Eyebrow } from "@/components/Eyebrow";
import { ToolpathPreview } from "@/components/motion/ToolpathPreview";
import { subBrands } from "@/lib/subBrands";
import { ETSY_SHOP_URL } from "@/lib/constants";
import {
  CAPABILITIES,
  CAPABILITIES_COPY,
  CAPABILITIES_HEADING,
  COMMERCIAL_COPY,
  COMMERCIAL_HEADING,
  FEATURED_LINE_EYEBROW,
  GRINBUCK3D_HERO,
  MAKE_COPY,
  MAKE_HEADING,
  PIPELINE_STEPS,
  TOOLPATH_META,
} from "@/lib/content/grinbuck3d";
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
  title: "Grinbuck3D: 3D-print production, Victoria BC",
  description:
    "3D-print production for clients who need parts made to spec and delivered on time. From prototype to production run, in-house in Victoria, BC.",
};

const QUOTE_HREF = "/grinbuck3d/quote";

/** `/grinbuck3d` route: the manufacturing venture's landing page. */
export default function Grinbuck3dPage() {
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
              <Eyebrow>{GRINBUCK3D_HERO.eyebrow}</Eyebrow>
            </div>
            <h1 data-hero-enter="" style={DISPLAY_HEADING_STYLE}>
              Grinbuck<span style={{ color: "var(--color-brand-on-dark)" }}>3D</span>
            </h1>
            <p data-hero-enter="" style={{ ...LEAD_STYLE, maxWidth: "52ch" }}>
              {GRINBUCK3D_HERO.subhead}
            </p>
            <div data-hero-enter="" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <CtaButton href={QUOTE_HREF}>{GRINBUCK3D_HERO.primaryCta} →</CtaButton>
              <CtaButton href={ETSY_SHOP_URL} variant="outline">
                {GRINBUCK3D_HERO.secondaryCta} ↗
              </CtaButton>
            </div>
          </div>
          <div data-hero-exit="" style={{ flex: "0 1 460px", display: "flex", justifyContent: "center" }}>
            <ToolpathPreview {...TOOLPATH_META} />
          </div>
        </div>
      </section>

      <section style={SECTION_STYLE}>
        <div style={{ ...CONTAINER_STYLE, display: "flex", flexDirection: "column", gap: "3rem" }}>
          <div data-reveal="" style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "720px" }}>
            <h2 style={SECTION_HEADING_STYLE}>{CAPABILITIES_HEADING}</h2>
            <p style={BODY_STYLE}>{CAPABILITIES_COPY}</p>
          </div>
          <div style={{ ...HAIRLINE_GRID_STYLE, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {CAPABILITIES.map((capability, index) => (
              <div
                key={capability.name}
                data-reveal=""
                data-reveal-delay={index * 0.08}
                style={{
                  background: "var(--color-paper)",
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-brand-on-dark)" }}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 700 }}>{capability.name}</h3>
                <p style={{ margin: 0, fontSize: "0.9375rem", lineHeight: 1.6, color: "var(--color-muted)" }}>
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
          <div
            data-reveal=""
            style={{
              ...MONO_LABEL_STYLE,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.75rem 1rem",
              color: "var(--color-muted)",
            }}
          >
            {PIPELINE_STEPS.map((step, index) => (
              <span key={step} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                {index > 0 && <span style={{ color: "var(--color-faint)" }}>→</span>}
                <span style={{ color: "var(--color-ink)" }}>{step}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section style={{ ...SECTION_STYLE, borderTop: "1px solid var(--color-hairline)" }}>
        <div style={{ ...CONTAINER_STYLE, display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          <div data-reveal="" style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "720px" }}>
            <h2 style={SECTION_HEADING_STYLE}>{MAKE_HEADING}</h2>
            <p style={BODY_STYLE}>{MAKE_COPY}</p>
          </div>
          {subBrands.map((subBrand) => (
            <Link
              key={subBrand.name}
              href={subBrand.url}
              className="panel-link"
              data-reveal=""
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1.5rem",
                padding: "clamp(1.75rem, 4vw, 2.75rem)",
                border: "1px solid var(--color-hairline-strong)",
                background: "var(--color-surface)",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", maxWidth: "60ch" }}>
                <Eyebrow>{FEATURED_LINE_EYEBROW}</Eyebrow>
                <span style={{ ...SUBSECTION_HEADING_STYLE, display: "block" }}>{subBrand.name}</span>
                <span style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--color-subhead)" }}>
                  {subBrand.description}
                </span>
              </div>
              <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-ink)" }}>Explore →</span>
            </Link>
          ))}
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
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", maxWidth: "56ch" }}>
            <h2 style={SUBSECTION_HEADING_STYLE}>{COMMERCIAL_HEADING}</h2>
            <p style={BODY_STYLE}>{COMMERCIAL_COPY}</p>
          </div>
          <CtaButton href={QUOTE_HREF}>{GRINBUCK3D_HERO.primaryCta} →</CtaButton>
        </div>
      </section>
    </PageShell>
  );
}
