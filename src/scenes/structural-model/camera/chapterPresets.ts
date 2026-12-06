import type { BuildingMode } from "../geometry/Building";

type CameraDirection = [number, number, number];

type ChapterPreset = {
  mode: BuildingMode;
  direction: CameraDirection;
  zoomFactor: number;
  followScroll: boolean;
};

export const chapterPresets = {
  hero: {
    mode: "exterior",
    direction: [8, 6, 9],
    zoomFactor: 1,
    followScroll: true,
  },

  summary: {
    mode: "exterior",
    direction: [6, 3.5, 9],
    zoomFactor: 1.1,
    followScroll: true,
  },

  education: {
    mode: "structure",
    direction: [8, 5, 9],
    zoomFactor: 1,
    followScroll: true,
  },

  experience: {
    mode: "structure",
    direction: [9, 3, 7],
    zoomFactor: 1.05,
    followScroll: true,
  },

  achievements: {
    mode: "exterior",
    direction: [-8, 5, 9],
    zoomFactor: 1,
    followScroll: true,
  },

  certifications: {
    mode: "structure",
    direction: [-7, 4, 9],
    zoomFactor: 1.05,
    followScroll: true,
  },

  skills: {
    mode: "structure",
    direction: [8, 7, 9],
    zoomFactor: 1,
    followScroll: true,
  },

  gallery: {
    mode: "exterior",
    direction: [8, 6, 9],
    zoomFactor: 1,
    followScroll: false,
  },

  contact: {
    mode: "exterior",
    direction: [8, 6, 9],
    zoomFactor: 1,
    followScroll: false,
  },
} satisfies Record<string, ChapterPreset>;

export type SceneChapterId = keyof typeof chapterPresets;

export type SceneChapter = string | { id: string } | null | undefined;

function isSceneChapterId(value: string): value is SceneChapterId {
  return Object.hasOwn(chapterPresets, value);
}

export function resolveChapterId(chapter: SceneChapter): SceneChapterId {
  const id = typeof chapter === "string" ? chapter : chapter?.id;

  return id && isSceneChapterId(id) ? id : "hero";
}
