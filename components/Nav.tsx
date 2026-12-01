"use client";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { Wordmark } from "@/components/Wordmark";
import { StatusDot } from "@/components/StatusDot";
import { NAV_ITEMS, isNavItemActive } from "@/lib/navigation";
import { MONO_LABEL_STYLE } from "@/lib/typography";
import {
  NAV_HEIGHT,
  NAV_SCROLL_OFFSET,
  NAV_SHADOW_THRESHOLD,
  SCROLL_DURATION,
  SECTION_MAX_WIDTH,
  SECTION_PADDING_X,
  SITE_LOCATION_SHORT,
  Z_NAV,
} from "@/lib/constants";

const HOME_PATH = "/";

/**
 * Sticky site header shared by every page: wordmark, the three primary
 * links from `lib/navigation`, and a location tag. On the homepage the
 * Ventures link scrolls in place via Lenis; everywhere else it is a normal
 * route link to `/#ventures`. The bottom border brightens once the page
 * scrolls past `NAV_SHADOW_THRESHOLD`.
 */
export function Nav() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);

  // Lenis dispatches native scroll events, so a window listener is enough.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > NAV_SHADOW_THRESHOLD);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onHome = pathname === HOME_PATH;

  const handleHashLink = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    const hashIndex = href.indexOf("#");
    if (!onHome || hashIndex === -1 || !lenis) return;
    event.preventDefault();
    lenis.scrollTo(href.slice(hashIndex), {
      duration: SCROLL_DURATION,
      offset: -NAV_SCROLL_OFFSET,
    });
  };

  const handleWordmark = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onHome || !lenis) return;
    event.preventDefault();
    lenis.scrollTo(0, { duration: SCROLL_DURATION });
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: Z_NAV,
        background: "rgba(7, 9, 10, 0.86)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: `1px solid ${scrolled ? "var(--color-hairline-strong)" : "var(--color-hairline)"}`,
        transition: "border-color 0.25s ease",
      }}
    >
      <div
        style={{
          maxWidth: SECTION_MAX_WIDTH,
          minHeight: `${NAV_HEIGHT}px`,
          margin: "0 auto",
          paddingInline: SECTION_PADDING_X,
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.5rem 2rem",
        }}
      >
        <Link
          href={HOME_PATH}
          onClick={handleWordmark}
          aria-label="Grinbuck Technologies home"
          style={{
            fontSize: "1.5rem",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            textDecoration: "none",
            padding: "0.5rem 0",
          }}
        >
          <Wordmark accentColor="var(--color-brand-on-dark)" />
        </Link>

        <nav aria-label="Primary" style={{ display: "flex", flexWrap: "wrap", gap: "0 1.75rem" }}>
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleHashLink(item.href)}
                className="nav-link"
                aria-current={active ? "page" : undefined}
                style={{
                  ...MONO_LABEL_STYLE,
                  fontSize: "0.8125rem",
                  color: active ? "var(--color-brand-on-dark)" : "var(--color-subhead)",
                  textDecoration: "none",
                  padding: "0.75rem 0",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <span
          className="nav-status"
          style={{
            ...MONO_LABEL_STYLE,
            display: "flex",
            alignItems: "center",
            gap: "0.625rem",
            color: "var(--color-muted)",
          }}
        >
          <StatusDot />
          {SITE_LOCATION_SHORT}
        </span>
      </div>
    </header>
  );
}
