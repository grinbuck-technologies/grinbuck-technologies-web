import { ventures } from "@/lib/ventures";

export const VENTURES_SECTION_ID = "ventures";

export type NavItem = {
  label: string;
  href: string;
  /** Path prefixes that mark this item active, beyond its own href. */
  activePrefixes: string[];
};

// Grinbuck3D and ClickIT sit under Ventures, so they light up Ventures
// rather than earning their own nav slots.
export const NAV_ITEMS: NavItem[] = [
  { label: "Ventures", href: `/#${VENTURES_SECTION_ID}`, activePrefixes: ["/grinbuck3d"] },
  { label: "About", href: "/about", activePrefixes: ["/about"] },
  { label: "Contact", href: "/contact", activePrefixes: ["/contact"] },
];

export type FooterLink = { label: string; href: string };
export type FooterGroup = { heading: string; links: FooterLink[] };

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    heading: "Ventures",
    links: ventures.map((venture) => ({ label: venture.name, href: venture.url })),
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

/**
 * Whether a nav item should render as active for the current pathname.
 *
 * @param item - The nav item to test.
 * @param pathname - The current route's pathname.
 */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  return item.activePrefixes.some((prefix) => pathname.startsWith(prefix));
}

/**
 * Whether a link points off-site, so it should open in a new tab.
 *
 * @param href - The link target.
 */
export function isExternalHref(href: string): boolean {
  return href.startsWith("http");
}
