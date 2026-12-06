import type { ExperienceId } from "@/content/experience";

export const galleryCategories = [
  "Professional work",
  "University",
  "Laboratory",
  "Presentations",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  caption: string;
  alt: string;
  imageUrl?: string;
  experienceId?: ExperienceId;
  approved: boolean;
};

export const galleryItems: readonly GalleryItem[] = [
  {
    id: "slot-1",
    category: "Professional work",
    caption: "Professional work",
    alt: "Neutral professional work photo slot",
    approved: false,
  },
  {
    id: "slot-2",
    category: "Laboratory",
    caption: "Laboratory activities",
    alt: "Neutral laboratory photo slot",
    approved: false,
  },
  {
    id: "slot-3",
    category: "University",
    caption: "University activities",
    alt: "Neutral university photo slot",
    approved: false,
  },
  {
    id: "slot-4",
    category: "Presentations",
    caption: "Presentations",
    alt: "Neutral presentation photo slot",
    approved: false,
  },
];

export function publicGallery(
  items: readonly GalleryItem[],
  showSlots: boolean,
) {
  return items.filter(
    (item) => showSlots || (item.approved && Boolean(item.imageUrl)),
  );
}
