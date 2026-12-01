"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, EASE_ENTER } from "@/lib/gsap";
import {
  ANIM_DELAY_ENTER,
  ANIM_DURATION_BAR,
  ANIM_DURATION_ENTER,
  ANIM_DURATION_REVEAL,
  ANIM_STAGGER,
  ANIM_Y_HERO,
  ANIM_Y_HERO_EXIT,
  ANIM_Y_REVEAL,
  HERO_EXIT_SCALE,
  MOTION_OK_QUERY,
  REVEAL_TRIGGER_START,
} from "@/lib/constants";
import { REVEAL_ATTR } from "@/lib/reveal";

const selector = (attr: string) => `[${attr}]`;

type RevealScopeProps = { children: ReactNode };

/**
 * Runs every scroll-linked animation for the content inside it, driven by
 * the attributes in `REVEAL_ATTR`. All motion is registered through
 * `gsap.matchMedia`, so visitors with reduced motion get the static page
 * and nothing is hidden waiting for an animation that never runs.
 *
 * @param children - Page content carrying `REVEAL_ATTR` attributes.
 */
export function RevealScope({ children }: RevealScopeProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK_QUERY, () => {
        const scope = scopeRef.current;
        if (!scope) return;

        const heroEnter = gsap.utils.toArray<HTMLElement>(selector(REVEAL_ATTR.heroEnter), scope);
        if (heroEnter.length > 0) {
          gsap.from(heroEnter, {
            y: ANIM_Y_HERO,
            opacity: 0,
            duration: ANIM_DURATION_ENTER,
            delay: ANIM_DELAY_ENTER,
            stagger: ANIM_STAGGER,
            ease: EASE_ENTER,
          });
        }

        gsap.utils.toArray<HTMLElement>(selector(REVEAL_ATTR.heroExit), scope).forEach((el) => {
          const section = el.closest<HTMLElement>(selector(REVEAL_ATTR.heroSection)) ?? el;
          gsap.to(el, {
            y: -ANIM_Y_HERO_EXIT,
            opacity: 0,
            scale: HERO_EXIT_SCALE,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(selector(REVEAL_ATTR.reveal), scope).forEach((el) => {
          gsap.from(el, {
            y: ANIM_Y_REVEAL,
            opacity: 0,
            duration: ANIM_DURATION_REVEAL,
            delay: Number(el.getAttribute(REVEAL_ATTR.revealDelay) ?? 0),
            ease: EASE_ENTER,
            scrollTrigger: { trigger: el, start: REVEAL_TRIGGER_START, once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(selector(REVEAL_ATTR.bar), scope).forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: ANIM_DURATION_BAR,
            ease: EASE_ENTER,
            scrollTrigger: { trigger: el, start: REVEAL_TRIGGER_START, once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return <div ref={scopeRef}>{children}</div>;
}
