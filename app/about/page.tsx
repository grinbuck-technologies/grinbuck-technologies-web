import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { CtaButton } from "@/components/CtaButton";
import { Eyebrow } from "@/components/Eyebrow";
import { ScanLine } from "@/components/motion/ScanLine";
import { ABOUT_CTA_HEADING, ABOUT_CTA_LABEL, ABOUT_EYEBROW, ABOUT_HEADING, TEAM } from "@/lib/content/about";
import { BAND_STYLE, BLUEPRINT_GRID_STYLE, CONTAINER_STYLE, SECTION_STYLE } from "@/lib/styles";
import {
  BODY_STYLE,
  DISPLAY_HEADING_STYLE,
  MONO_LABEL_STYLE,
  SUBSECTION_HEADING_STYLE,
} from "@/lib/typography";

export const metadata: Metadata = {
  title: "About our team: Grinbuck Technologies Inc.",
  description: "Meet the founders of Grinbuck Technologies, Sarshad Abubaker and Kavita Uttam.",
};

const PORTRAIT_SIZES = "(max-width: 768px) 100vw, 380px";

/** `/about` route: the founding team, one profile row per entry in `TEAM`. */
export default function AboutPage() {
  return (
    <PageShell>
      <section style={{ ...BLUEPRINT_GRID_STYLE, borderBottom: "1px solid var(--color-hairline)" }}>
        <div
          style={{
            ...CONTAINER_STYLE,
            paddingBlock: "clamp(4rem, 10vw, 7rem)",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}
        >
          <div data-hero-enter="">
            <Eyebrow>{ABOUT_EYEBROW}</Eyebrow>
          </div>
          <h1 data-hero-enter="" style={DISPLAY_HEADING_STYLE}>
            {ABOUT_HEADING}
          </h1>
        </div>
      </section>

      {TEAM.map((member, index) => (
        <section
          key={member.name}
          style={{ ...SECTION_STYLE, borderBottom: "1px solid var(--color-hairline)" }}
        >
          <div
            style={{
              ...CONTAINER_STYLE,
              display: "flex",
              flexWrap: "wrap",
              flexDirection: index % 2 === 0 ? "row" : "row-reverse",
              gap: "3rem 5rem",
              alignItems: "flex-start",
            }}
          >
            <div data-reveal="" style={{ flex: "0 1 380px", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4 / 5",
                  overflow: "hidden",
                  border: "1px solid var(--color-hairline-strong)",
                  background: "var(--color-surface)",
                }}
              >
                <Image
                  src={member.portrait}
                  alt={member.portraitAlt}
                  fill
                  sizes={PORTRAIT_SIZES}
                  placeholder="blur"
                  style={{ objectFit: "cover", filter: "grayscale(0.35) contrast(1.05)" }}
                />
                <ScanLine />
              </div>
              <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-faint)" }}>
                {String(index + 1).padStart(2, "0")} / {member.name}
              </span>
            </div>
            <div
              data-reveal=""
              data-reveal-delay={0.1}
              style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "1.25rem" }}
            >
              <Eyebrow>{member.title}</Eyebrow>
              <h2 style={SUBSECTION_HEADING_STYLE}>{member.name}</h2>
              <p style={{ ...BODY_STYLE, maxWidth: "64ch" }}>{member.bio}</p>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                {member.credentials.map((credential) => (
                  <li
                    key={credential}
                    style={{
                      ...MONO_LABEL_STYLE,
                      padding: "0.5rem 0.75rem",
                      border: "1px solid var(--color-hairline-strong)",
                      color: "var(--color-subhead)",
                    }}
                  >
                    {credential}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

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
            gap: "1.5rem",
          }}
        >
          <h2 style={SUBSECTION_HEADING_STYLE}>{ABOUT_CTA_HEADING}</h2>
          <CtaButton href="/contact">{ABOUT_CTA_LABEL} →</CtaButton>
        </div>
      </section>
    </PageShell>
  );
}
