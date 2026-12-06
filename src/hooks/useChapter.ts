import { useEffect, useState } from "react";
import { sections, type SectionId } from "@/content/sections";

export function useChapter() {
  const [chapter, setChapter] = useState<SectionId>("hero");

  useEffect(() => {
    let frameId: number | undefined;

    function update() {
      const threshold = window.innerHeight * 0.36;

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

    update();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);

      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return chapter;
}
