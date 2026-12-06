import type { SceneChapterId } from "../camera/chapterPresets";

export type AssemblyStage =
  "exterior" | "structure" | "foundation" | "ground" | "two-levels";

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
