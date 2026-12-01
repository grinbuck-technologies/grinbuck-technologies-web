import type { ReactNode } from "react";
import { PageShell } from "@/components/PageShell";
import { Eyebrow } from "@/components/Eyebrow";
import { BLUEPRINT_GRID_STYLE, CONTAINER_STYLE } from "@/lib/styles";
import { BODY_STYLE, SECTION_HEADING_STYLE } from "@/lib/typography";

type FormPageLayoutProps = {
  eyebrow: string;
  heading: string;
  intro: string[];
  children: ReactNode;
};

/**
 * Shared layout for the site's form pages (contact, quotes, pilot kit):
 * heading and intro on the left, the form in a bordered panel on the
 * right, stacking on narrow screens.
 *
 * @param eyebrow - Label above the heading.
 * @param heading - Page h1.
 * @param intro - Short intro paragraphs.
 * @param children - The form.
 */
export function FormPageLayout({ eyebrow, heading, intro, children }: FormPageLayoutProps) {
  return (
    <PageShell>
      <section style={{ ...BLUEPRINT_GRID_STYLE, borderBottom: "1px solid var(--color-hairline)" }}>
        <div
          style={{
            ...CONTAINER_STYLE,
            paddingBlock: "clamp(3.5rem, 8vw, 6rem)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
            gap: "3rem 5rem",
          }}
        >
          <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div data-hero-enter="">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1 data-hero-enter="" style={SECTION_HEADING_STYLE}>
              {heading}
            </h1>
            <div data-hero-enter="" style={{ display: "flex", flexDirection: "column", gap: "0.75rem", maxWidth: "46ch" }}>
              {intro.map((line) => (
                <p key={line} style={BODY_STYLE}>
                  {line}
                </p>
              ))}
            </div>
          </div>
          <div
            data-hero-enter=""
            style={{
              flex: "1 1 420px",
              maxWidth: "620px",
              background: "var(--color-surface)",
              border: "1px solid var(--color-hairline-strong)",
              padding: "clamp(1.5rem, 4vw, 2.5rem)",
              boxSizing: "border-box",
            }}
          >
            {children}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
