import type { ReactNode } from "react";
import { EYEBROW_STYLE } from "@/lib/typography";

type EyebrowProps = {
  children: ReactNode;
  color?: string;
};

/**
 * Mono uppercase label that sits above a heading.
 *
 * @param children - Label text.
 * @param color - Text color; defaults to the on-dark brand green.
 */
export function Eyebrow({ children, color = "var(--color-brand-on-dark)" }: EyebrowProps) {
  return <span style={{ ...EYEBROW_STYLE, color, display: "block" }}>{children}</span>;
}
