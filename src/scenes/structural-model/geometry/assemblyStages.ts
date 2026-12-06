import type { SceneChapterId } from "../camera/chapterPresets";

export type AssemblyStage =
  "exterior" | "structure" | "foundation" | "ground" | "two-levels";

export type AssemblyFocus = "none" | "frame" | "foundation" | "roof" | "core";

export const storyStages: Record<SceneChapterId, AssemblyStage> = {
  hero: "exterior",
  summary: "structure",
  education: "foundation",
  experience: "two-levels",
  achievements: "structure",
  certifications: "structure",
  skills: "exterior",
  gallery: "exterior",
  contact: "exterior",
};

export const storyFocuses: Record<SceneChapterId, AssemblyFocus> = {
  hero: "none",
  summary: "frame",
  education: "foundation",
  experience: "frame",
  achievements: "roof",
  certifications: "core",
  skills: "none",
  gallery: "none",
  contact: "none",
};
