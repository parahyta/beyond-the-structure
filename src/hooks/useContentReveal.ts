import { useEffect } from "react";

const GROUPS = [
  ".education-details",
  ".experience-entry",
  ".award-entry",
  ".certificate",
  ".skill-group",
  ".wide-heading",
  ".gallery-item",
  ".contact-heading",
  ".contact-item",
  ".site-footer",
].join(", ");

const TARGETS = [
  ".content-section .section-kicker",
  ".content-section h2",
  ".summary-text",
  ".education-period",
  ".education-institution",
  ".education-degree",
  ".languages > p",
  "#gallery .section-kicker",
  "#contact .section-kicker",
  ".contact-download",
  GROUPS,
].join(", ");

export function useContentReveal() {
  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const revealed = new Set<HTMLElement>();
    const animations = new Map<HTMLElement, Animation[]>();

    let lastScrollY = window.scrollY;
    let direction: "up" | "down" = "down";

    function trackDirection() {
      const currentScrollY = window.scrollY;

      if (currentScrollY !== lastScrollY) {
        direction = currentScrollY > lastScrollY ? "down" : "up";
      }

      lastScrollY = currentScrollY;
    }

    function cancelReveal(target: HTMLElement) {
      animations.get(target)?.forEach((animation) => animation.cancel());

      animations.delete(target);
    }

    function cancelAll() {
      for (const target of animations.keys()) {
        cancelReveal(target);
      }
    }

    function reveal(target: HTMLElement) {
      if (revealed.has(target)) return;

      revealed.add(target);

      if (reducedMotion.matches || target.contains(document.activeElement)) {
        return;
      }

      cancelReveal(target);

      const offset = direction === "down" ? 32 : -32;

      const elements = target.matches(GROUPS)
        ? Array.from(target.children)
        : [target];

      const activeAnimations = elements.map((element, index) =>
        element.animate(
          [
            {
              opacity: 0.3,
              transform: `translateY(${offset}px)`,
            },
            {
              opacity: 1,
              transform: "translateY(0)",
            },
          ],
          {
            duration: 1200,
            delay: Math.min(index, 3) * 100,
            easing: "cubic-bezier(.25,.46,.45,.94)",
            fill: "backwards",
          },
        ),
      );

      animations.set(target, activeAnimations);
    }

    const exitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            const target = entry.target as HTMLElement;

            revealed.delete(target);
            cancelReveal(target);
          }
        }
      },
      {
        rootMargin: "64px 0px 64px 0px",
        threshold: 0,
      },
    );

    for (const target of targets) {
      exitObserver.observe(target);
    }

    const header = document.querySelector(".site-header");
    const studio = document.querySelector(".model-column");

    let entryObservers: IntersectionObserver[] = [];

    function refreshObservers() {
      entryObservers.forEach((observer) => observer.disconnect());

      const headerHeight = header?.getBoundingClientRect().height ?? 0;

      const studioHeight =
        window.innerWidth <= 760
          ? (studio?.getBoundingClientRect().height ?? 0)
          : 0;

      function observe(elements: HTMLElement[], topOffset: number) {
        const safeOffset = Math.min(
          Math.ceil(topOffset),
          Math.max(0, window.innerHeight - 64),
        );

        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                reveal(entry.target as HTMLElement);
              }
            }
          },
          {
            rootMargin: `-${safeOffset}px 0px -24px 0px`,
            threshold: 0,
          },
        );

        elements.forEach((element) => observer.observe(element));

        return observer;
      }

      const narrativeTargets = targets.filter((target) =>
        target.closest(".narrative"),
      );

      const wideTargets = targets.filter(
        (target) => !target.closest(".narrative"),
      );

      entryObservers = [
        observe(narrativeTargets, headerHeight + studioHeight),
        observe(wideTargets, headerHeight),
      ];
    }

    function handleFocus() {
      for (const target of animations.keys()) {
        if (target.contains(document.activeElement)) {
          cancelReveal(target);
        }
      }
    }

    window.addEventListener("scroll", trackDirection, {
      passive: true,
    });

    window.addEventListener("resize", refreshObservers);
    document.addEventListener("focusin", handleFocus);
    reducedMotion.addEventListener("change", cancelAll);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(refreshObservers)
        : undefined;

    if (header) resizeObserver?.observe(header);
    if (studio) resizeObserver?.observe(studio);

    refreshObservers();

    return () => {
      entryObservers.forEach((observer) => observer.disconnect());

      exitObserver.disconnect();
      resizeObserver?.disconnect();

      window.removeEventListener("scroll", trackDirection);
      window.removeEventListener("resize", refreshObservers);
      document.removeEventListener("focusin", handleFocus);

      reducedMotion.removeEventListener("change", cancelAll);

      cancelAll();
    };
  }, []);
}
