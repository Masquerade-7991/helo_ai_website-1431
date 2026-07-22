import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
export function ensureGsap() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

/**
 * Reveals any element with [data-reveal] inside the scope, offset + hard-shadow snap.
 * Groups with the same [data-reveal-group] stagger together.
 */
export function useReveal(scopeRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    ensureGsap();
    const scope = scopeRef.current;
    if (!scope) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      scope
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((el) => (el.style.opacity = "1"));
      return;
    }

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      items.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
            },
          },
        );
      });
    }, scope);

    return () => ctx.revert();
  }, [scopeRef]);
}
