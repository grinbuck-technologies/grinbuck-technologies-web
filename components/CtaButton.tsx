import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { isExternalHref } from "@/lib/navigation";

type CtaVariant = "brand" | "outline";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
};

const BASE_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",
  minHeight: "52px",
  padding: "0 1.625rem",
  fontFamily: "var(--font-sans)",
  fontSize: "0.9375rem",
  fontWeight: 700,
  letterSpacing: "-0.005em",
  textDecoration: "none",
  whiteSpace: "nowrap",
  boxSizing: "border-box",
};

const VARIANT_STYLES: Record<CtaVariant, CSSProperties> = {
  brand: {
    background: "var(--color-brand-on-dark)",
    color: "var(--color-paper)",
    border: "1px solid transparent",
  },
  outline: {
    background: "transparent",
    color: "var(--color-ink)",
    border: "1px solid var(--color-hairline-strong)",
  },
};

/**
 * Square-cornered CTA link used across every page. Internal routes render
 * through `next/link`; external URLs open in a new tab; anything else
 * (mailto, in-page anchors) renders as a plain anchor.
 *
 * @param href - Link target.
 * @param children - Button label.
 * @param variant - `"brand"` (solid green, default) or `"outline"`.
 */
export function CtaButton({ href, children, variant = "brand" }: CtaButtonProps) {
  const style = { ...BASE_STYLE, ...VARIANT_STYLES[variant] };
  const className = `btn-cta btn-cta-${variant}`;

  if (href.startsWith("/")) {
    return (
      <Link className={className} href={href} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <a
      className={className}
      href={href}
      style={style}
      {...(isExternalHref(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
