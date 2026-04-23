/*
  lib/gallery.ts
  --------------
  Your gallery images live here.

  HOW TO ADD YOUR OWN PHOTOS / GAMING MOMENTS:
  1. Put images in /public/gallery/photography/ or /public/gallery/gaming/
  2. Update the arrays below with the actual filenames
  3. The gallery page will pick them up automatically

  RECOMMENDED IMAGE SIZES:
  - Photography: 1200×800px minimum, JPG at 85% quality
  - Gaming: 1920×1080 (native screenshot), crop to 1200×675 for consistency
  - Keep individual files under 400KB — use squoosh.app to compress
*/

export type GalleryImage = {
  src: string;         // Path relative to /public — e.g. "/gallery/photography/toronto-1.jpg"
  alt: string;         // Describe the image for accessibility + SEO
  category: "photography" | "gaming";
  caption?: string;    // Optional caption shown in the lightbox
  aspect?: "landscape" | "portrait" | "square"; // Controls grid sizing
};

export const galleryImages: GalleryImage[] = [
  // ── PHOTOGRAPHY ───────────────────────────────────────────────────────────
  // Replace these placeholder entries with your real photos.
  // The src values below are placeholders — they'll show a styled empty state.
  {
    src: "/gallery/photography/placeholder-1.jpg",
    alt: "Toronto skyline at dusk",
    category: "photography",
    caption: "Toronto skyline — my city.",
    aspect: "landscape",
  },
  {
    src: "/gallery/photography/placeholder-2.jpg",
    alt: "Street photography",
    category: "photography",
    caption: "Street shot, downtown Toronto.",
    aspect: "portrait",
  },
  {
    src: "/gallery/photography/placeholder-3.jpg",
    alt: "Architecture detail",
    category: "photography",
    aspect: "square",
  },
  {
    src: "/gallery/photography/placeholder-4.jpg",
    alt: "Golden hour",
    category: "photography",
    caption: "Chasing golden hour.",
    aspect: "landscape",
  },
  {
    src: "/gallery/photography/placeholder-5.jpg",
    alt: "Urban texture",
    category: "photography",
    aspect: "portrait",
  },
  {
    src: "/gallery/photography/placeholder-6.jpg",
    alt: "City at night",
    category: "photography",
    caption: "Toronto after dark.",
    aspect: "landscape",
  },

  // ── GAMING ────────────────────────────────────────────────────────────────
  {
    src: "/gallery/gaming/placeholder-1.jpg",
    alt: "Gaming moment 1",
    category: "gaming",
    caption: "That one clutch moment.",
    aspect: "landscape",
  },
  {
    src: "/gallery/gaming/placeholder-2.jpg",
    alt: "Gaming moment 2",
    category: "gaming",
    aspect: "landscape",
  },
  {
    src: "/gallery/gaming/placeholder-3.jpg",
    alt: "Gaming moment 3",
    category: "gaming",
    caption: "Took too long to get here.",
    aspect: "landscape",
  },
  {
    src: "/gallery/gaming/placeholder-4.jpg",
    alt: "Gaming moment 4",
    category: "gaming",
    aspect: "landscape",
  },
];

export const photographyImages = galleryImages.filter((i) => i.category === "photography");
export const gamingImages = galleryImages.filter((i) => i.category === "gaming");
