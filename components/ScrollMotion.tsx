"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targets = [
  "[data-reveal]", ".about-lead", ".about-actions", ".work-heading",
  ".portfolio-group-heading", ".portfolio-entry", ".principles-left",
  ".principles-right", ".contact-panel", ".footer-bottom",
  ".detail-cover", ".detail-story", ".detail-information article", ".detail-navigation",
].join(", ");

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

    // Keep content visible by default, including during hydration and deep links.
    const active = new Set<Animation>();
    let firstBatch = true;
    const observer = new IntersectionObserver((entries) => {
      let previousTop = -Infinity;
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        const { top, bottom } = entry.boundingClientRect;
        if (firstBatch || bottom <= 0 || element.matches(":focus-within")) continue;

        // Only stagger siblings arriving together in the same row.
        delay = Math.abs(top - previousTop) < 4 ? Math.min(delay + 45, 90) : 0;
        previousTop = top;
        const animation = element.animate(
          [{ opacity: 0.38, translate: "0 14px" }, { opacity: 1, translate: "0 0" }],
          { duration: 410, delay, fill: "backwards", easing: "cubic-bezier(.2,.7,.25,1)" }
        );
        active.add(animation);
        animation.onfinish = () => active.delete(animation);
      }
      firstBatch = false;
    });

    document.querySelectorAll(targets).forEach((item) => observer.observe(item));
    function stop() {
      observer.disconnect();
      active.forEach((animation) => animation.cancel());
      active.clear();
    }
    reduced.addEventListener("change", stop);
    return () => {
      reduced.removeEventListener("change", stop);
      stop();
    };
  }, [pathname]);

  return null;
}
