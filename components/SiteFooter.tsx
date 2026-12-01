import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { FOOTER_GROUPS, isExternalHref } from "@/lib/navigation";
import { CONTAINER_STYLE } from "@/lib/styles";
import { EYEBROW_STYLE, MONO_LABEL_STYLE } from "@/lib/typography";
import { CONTACT_EMAIL, SITE_LEGAL_NAME, SITE_LOCATION } from "@/lib/constants";

const TAGLINE = "Serious Tech. Serious Fun.";
const LINK_STYLE = { color: "var(--color-subhead)", textDecoration: "none" } as const;

/**
 * Site-wide footer: wordmark and contact line, link groups from
 * `lib/navigation` (ventures, company, legal), and the copyright row.
 */
export function SiteFooter() {
  return (
    <footer
      style={{
        background: "var(--color-footer)",
        borderTop: "1px solid var(--color-hairline)",
        color: "var(--color-muted)",
        fontSize: "0.875rem",
      }}
    >
      <div
        style={{
          ...CONTAINER_STYLE,
          paddingBlock: "3.5rem 2rem",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "2.5rem 4rem",
        }}
      >
        <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <Link
            href="/"
            aria-label="Grinbuck Technologies home"
            style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.04em", textDecoration: "none" }}
          >
            <Wordmark accentColor="var(--color-brand-on-dark)" />
          </Link>
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            {SITE_LOCATION}
            <br />
            <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link" style={LINK_STYLE}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "2.5rem 4.5rem" }}>
          {FOOTER_GROUPS.map((group) => (
            <div key={group.heading} style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <span style={{ ...EYEBROW_STYLE, fontSize: "0.6875rem", color: "var(--color-brand-on-dark)" }}>
                {group.heading}
              </span>
              {group.links.map((link) =>
                isExternalHref(link.href) ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                    style={LINK_STYLE}
                  >
                    {link.label} ↗
                  </a>
                ) : (
                  <Link key={link.href} href={link.href} className="footer-link" style={LINK_STYLE}>
                    {link.label}
                  </Link>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--color-hairline)" }}>
        <div
          style={{
            ...CONTAINER_STYLE,
            ...MONO_LABEL_STYLE,
            textTransform: "none",
            letterSpacing: "0.04em",
            paddingBlock: "1.25rem 2rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "0.5rem",
          }}
        >
          <span>
            © {new Date().getFullYear()} {SITE_LEGAL_NAME}
          </span>
          <span>{TAGLINE}</span>
        </div>
      </div>
    </footer>
  );
}
