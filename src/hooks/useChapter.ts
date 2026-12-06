import { useEffect, useState } from "react";

import { sections, type SectionId } from "@/content/sections";
import { experiences, type ExperienceId } from "@/content/experience";

export function useChapter() {
  const [chapter, setChapter] = useState<SectionId>("hero");

  const [activeExperienceId, setActiveExperienceId] =
    useState<ExperienceId | null>(null);

  useEffect(() => {
    let frameId: number | undefined;

    const studio = document.querySelector(".model-column");
    const header = document.querySelector(".site-header");

    function update() {
      let threshold = window.innerHeight * 0.36;

      if (window.innerWidth <= 760 && studio && header) {
        const studioRect = studio.getBoundingClientRect();
        const headerRect = header.getBoundingClientRect();

        const studioIsPinned =
          studioRect.top <= headerRect.bottom + 12 &&
          studioRect.bottom > headerRect.bottom;

        if (studioIsPinned) {
          threshold = Math.max(
            threshold,
            Math.min(window.innerHeight - 1, studioRect.bottom + 16),
          );
        }
      }

      let current: SectionId = "hero";

      for (const section of sections) {
        const element = document.getElementById(section.id);

        if (element && element.getBoundingClientRect().top <= threshold) {
          current = section.id;
        }
      }

      const scrollEnd =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollEnd > 0 && window.scrollY >= scrollEnd - 2) {
        current = "contact";
      }

      setChapter(current);

      let currentExperience: ExperienceId | null = null;

      if (current === "experience") {
        currentExperience = experiences[0]?.id ?? null;

        for (const experience of experiences) {
          const element = document.getElementById(experience.id);

          if (element && element.getBoundingClientRect().top <= threshold) {
            currentExperience = experience.id;
          }
        }
      }

      setActiveExperienceId(currentExperience);
    }

    function scheduleUpdate() {
      if (frameId !== undefined) return;

      frameId = window.requestAnimationFrame(() => {
        update();
        frameId = undefined;
      });
    }

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : undefined;

    if (studio) {
      observer?.observe(studio);
    }

    update();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);

      observer?.disconnect();

      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return { chapter, activeExperienceId };
}
