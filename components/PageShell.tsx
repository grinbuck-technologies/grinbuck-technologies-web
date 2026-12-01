import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { SiteFooter } from "@/components/SiteFooter";
import { RevealScope } from "@/components/RevealScope";

type PageShellProps = { children: ReactNode };

/**
 * Frame shared by every route: sticky Nav, the page's `<main>` wrapped in
 * a RevealScope (so any `data-reveal` element inside animates on scroll),
 * and the site footer.
 *
 * @param children - The page's sections.
 */
export function PageShell({ children }: PageShellProps) {
  return (
    <>
      <Nav />
      <RevealScope>
        <main>{children}</main>
      </RevealScope>
      <SiteFooter />
    </>
  );
}
