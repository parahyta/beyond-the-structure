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

const categoryFolders = [
  {
    folder: "professional-work",
    category: "Professional work",
  },
  {
    folder: "laboratory",
    category: "Laboratory",
  },
  {
    folder: "university",
    category: "University",
  },
  {
    folder: "presentations",
    category: "Presentations",
  },
] as const;

const photoUrls = import.meta.glob<string>(
  "/src/assets/gallery/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const photos: GalleryItem[] = categoryFolders.flatMap(({ folder, category }) =>
  Object.entries(photoUrls)
    .filter(([path]) => path.startsWith(`/src/assets/gallery/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, imageUrl], index) => ({
      id: path,
      category,
      caption: `${category} ${String(index + 1).padStart(2, "0")}`,
      alt: `${category} photograph ${index + 1}`,
      imageUrl,
      approved: true,
    })),
);

const gallerySlots: readonly GalleryItem[] = [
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

export const galleryItems: readonly GalleryItem[] =
  photos.length > 0 ? photos : gallerySlots;

export function publicGallery(
  items: readonly GalleryItem[],
  showSlots: boolean,
) {
  return items.filter(
    (item) => showSlots || (item.approved && Boolean(item.imageUrl)),
  );
}
