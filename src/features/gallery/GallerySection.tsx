import {
  galleryItems,
  publicGallery,
  type GalleryItem,
} from "@/content/gallery";

import { SectionLabel } from "@/features/professional/SectionLabel";

import "./gallery.css";

function GalleryPhoto({ item }: { item: GalleryItem }) {
  if (item.approved && item.imageUrl) {
    return (
      <img src={item.imageUrl} alt={item.alt} loading="lazy" decoding="async" />
    );
  }

  return (
    <div className="placeholder-image" role="img" aria-label={item.alt}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>

      <span>Authentic image pending</span>
    </div>
  );
}

type GallerySectionProps = {
  showSlots?: boolean;
};

export function GallerySection({
  showSlots = import.meta.env.DEV,
}: GallerySectionProps) {
  const items = publicGallery(galleryItems, showSlots);

  return (
    <section
      id="gallery"
      className="wide-section"
      aria-labelledby="gallery-title"
      tabIndex={-1}
    >
      <SectionLabel index="08">Gallery</SectionLabel>

      <div className="wide-heading">
        <h2 id="gallery-title">
          Field notes.
          <br />
          In frames.
        </h2>

        <p>
          {showSlots
            ? "Documentation gallery. Neutral image slots indicate photographs pending approval."
            : "Approved professional and academic documentation."}
        </p>
      </div>

      {showSlots && (
        <div className="gallery-toolbar">
          <span className="prototype-label">PROTOTYPE / IMAGE SLOTS</span>
        </div>
      )}

      {items.length > 0 ? (
        <div
          className="gallery-grid"
          data-layout={items.length === 4 ? "editorial" : "standard"}
        >
          {items.map((item, index) => (
            <figure className="gallery-item" key={item.id}>
              <div className="gallery-image">
                <GalleryPhoto item={item} />

                <span className="slot-index">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {item.approved && item.imageUrl
                    ? "DOCUMENTATION"
                    : "PHOTO SLOT"}
                </span>
              </div>

              <figcaption className="gallery-caption">
                <h3>{item.caption}</h3>

                <span>
                  {item.approved && item.imageUrl
                    ? item.category
                    : "IMAGE PENDING"}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="gallery-empty">No approved photographs available.</div>
      )}
    </section>
  );
}
