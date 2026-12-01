import { PageShell } from "@/components/PageShell";
import { Eyebrow } from "@/components/Eyebrow";
import { LEGAL_DRAFT_NOTICE, LEGAL_LAST_UPDATED } from "@/lib/content/legal";
import type { LegalDocument } from "@/lib/content/legal";
import { BLUEPRINT_GRID_STYLE, CONTAINER_STYLE, SECTION_STYLE } from "@/lib/styles";
import { BODY_STYLE, MONO_LABEL_STYLE, SECTION_HEADING_STYLE } from "@/lib/typography";

const LEGAL_EYEBROW = "// Legal";
const CONTENTS_LABEL = "Contents";
const STICKY_TOP = "100px";

const sectionId = (index: number) => `section-${index + 1}`;

type LegalPageProps = { document: LegalDocument };

/**
 * Shared layout for `/terms` and `/privacy`: title block with the draft
 * notice, a sticky contents column, and numbered sections.
 *
 * @param document - The legal document to render, from `lib/content/legal`.
 */
export function LegalPage({ document }: LegalPageProps) {
  return (
    <PageShell>
      <section style={{ ...BLUEPRINT_GRID_STYLE, borderBottom: "1px solid var(--color-hairline)" }}>
        <div
          style={{
            ...CONTAINER_STYLE,
            paddingBlock: "clamp(3.5rem, 8vw, 5.5rem)",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}
        >
          <div data-hero-enter="">
            <Eyebrow>{LEGAL_EYEBROW}</Eyebrow>
          </div>
          <h1 data-hero-enter="" style={SECTION_HEADING_STYLE}>
            {document.title}
          </h1>
          <div data-hero-enter="" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem 1.5rem", alignItems: "center" }}>
            <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-muted)" }}>Last updated {LEGAL_LAST_UPDATED}</span>
            <span
              style={{
                ...MONO_LABEL_STYLE,
                padding: "0.375rem 0.75rem",
                border: "1px solid var(--color-status-pending)",
                color: "var(--color-status-pending)",
              }}
            >
              {LEGAL_DRAFT_NOTICE}
            </span>
          </div>
        </div>
      </section>

      <section style={SECTION_STYLE}>
        <div
          style={{
            ...CONTAINER_STYLE,
            display: "flex",
            flexWrap: "wrap",
            gap: "3rem 5rem",
            alignItems: "flex-start",
          }}
        >
          <nav
            aria-label={CONTENTS_LABEL}
            style={{ flex: "0 1 240px", position: "sticky", top: STICKY_TOP, display: "flex", flexDirection: "column", gap: "0.625rem" }}
          >
            <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-muted)", marginBottom: "0.25rem" }}>{CONTENTS_LABEL}</span>
            {document.sections.map((section, index) => (
              <a
                key={section.title}
                href={`#${sectionId(index)}`}
                className="footer-link"
                style={{ fontSize: "0.9375rem", color: "var(--color-subhead)", textDecoration: "none" }}
              >
                {String(index + 1).padStart(2, "0")} {section.title}
              </a>
            ))}
          </nav>
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column" }}>
            {document.sections.map((section, index) => (
              <article
                key={section.title}
                id={sectionId(index)}
                data-reveal=""
                style={{
                  scrollMarginTop: STICKY_TOP,
                  padding: "2rem 0",
                  borderTop: index === 0 ? "none" : "1px solid var(--color-hairline)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.875rem",
                }}
              >
                <h2 style={{ margin: 0, fontSize: "1.375rem", fontWeight: 700, letterSpacing: "-0.01em" }}>
                  <span style={{ ...MONO_LABEL_STYLE, color: "var(--color-brand-on-dark)", marginRight: "0.75rem" }}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} style={{ ...BODY_STYLE, maxWidth: "68ch" }}>
                    {paragraph}
                  </p>
                ))}
                {section.dataRows && (
                  <ul
                    style={{
                      ...MONO_LABEL_STYLE,
                      textTransform: "none",
                      letterSpacing: "0.02em",
                      listStyle: "none",
                      margin: 0,
                      padding: "1rem 1.25rem",
                      background: "var(--color-surface)",
                      border: "1px solid var(--color-hairline)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                      color: "var(--color-subhead)",
                    }}
                  >
                    {section.dataRows.map((row) => (
                      <li key={row}>{row}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
