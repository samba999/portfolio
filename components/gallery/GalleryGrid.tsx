"use client";
/*
  components/gallery/GalleryGrid.tsx
  ------------------------------------
  The interactive gallery — tabs to switch category, masonry-style grid,
  and a fullscreen lightbox when you click an image.

  PLACEHOLDER MODE:
  When an image src doesn't exist (placeholder-*.jpg), the component
  renders a styled empty slot instead of a broken image. Once you add
  real photos, they'll replace the slots automatically.
*/

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { GalleryImage } from "@/lib/gallery";

type Tab = "photography" | "gaming" | "all";

type Props = {
  photography: GalleryImage[];
  gaming: GalleryImage[];
};

// ── Lightbox ───────────────────────────────────────────────────────────────
function Lightbox({
  image,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: {
  image: GalleryImage;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}) {
  const isPlaceholder = image.src.includes("placeholder");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center
                 bg-dark-primary/95 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Inner — stop propagation so clicking image doesn't close */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="relative max-w-5xl w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image or placeholder */}
        {isPlaceholder ? (
          <div className="w-full aspect-video bg-dark-secondary
                          border border-chalk-primary/10
                          flex items-center justify-center">
            <span className="text-[12px] tracking-wider uppercase text-chalk-tertiary">
              Photo coming soon
            </span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.src}
            alt={image.alt}
            className="w-full max-h-[80vh] object-contain"
          />
        )}

        {/* Caption */}
        {image.caption && (
          <p className="mt-3 text-[13px] text-chalk-secondary text-center">
            {image.caption}
          </p>
        )}

        {/* Controls */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-chalk-tertiary
                     hover:text-chalk-primary transition-colors text-[12px] tracking-wider uppercase"
        >
          Close ✕
        </button>

        {hasPrev && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12
                       text-chalk-tertiary hover:text-accent transition-colors text-xl"
          >
            ←
          </button>
        )}
        {hasNext && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12
                       text-chalk-tertiary hover:text-accent transition-colors text-xl"
          >
            →
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}

// ── Grid Item ──────────────────────────────────────────────────────────────
function GridItem({
  image,
  index,
  onClick,
}: {
  image: GalleryImage;
  index: number;
  onClick: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const isPlaceholder = image.src.includes("placeholder") || imgError;

  // Aspect ratio classes for the grid cell
  const aspectClass =
    image.aspect === "portrait" ? "aspect-[3/4]" :
    image.aspect === "square"   ? "aspect-square" :
                                  "aspect-video";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
      onClick={onClick}
      className={`group relative overflow-hidden cursor-pointer
                  border border-ink-primary/10 dark:border-chalk-primary/10
                  hover:border-accent transition-colors duration-200
                  ${aspectClass}`}
    >
      {isPlaceholder ? (
        /* Styled placeholder slot */
        <div className="absolute inset-0 bg-bg-secondary dark:bg-dark-secondary
                        flex flex-col items-center justify-center gap-2">
          <span className="text-accent text-lg">◈</span>
          <span className="text-[10px] tracking-wider uppercase
                           text-ink-tertiary dark:text-chalk-tertiary">
            {image.category === "photography" ? "Photo" : "Screenshot"} coming soon
          </span>
        </div>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover
                       group-hover:scale-105 transition-transform duration-500"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-dark-primary/0
                          group-hover:bg-dark-primary/40
                          transition-colors duration-200
                          flex items-end p-3">
            {image.caption && (
              <p className="text-[12px] text-chalk-primary opacity-0
                            group-hover:opacity-100 transition-opacity duration-200">
                {image.caption}
              </p>
            )}
          </div>
        </>
      )}
    </motion.div>
  );
}

// ── Main Gallery Grid ──────────────────────────────────────────────────────
export default function GalleryGrid({ photography, gaming }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("photography");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images =
    activeTab === "photography" ? photography :
    activeTab === "gaming"      ? gaming :
                                  [...photography, ...gaming];

  const openLightbox = useCallback((i: number) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() =>
    setLightboxIndex((i) => (i !== null && i > 0 ? i - 1 : i)), []);
  const nextImage = useCallback(() =>
    setLightboxIndex((i) => (i !== null && i < images.length - 1 ? i + 1 : i)), [images.length]);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "photography", label: "Photography", count: photography.length },
    { id: "gaming",      label: "Gaming",      count: gaming.length },
    { id: "all",         label: "All",          count: photography.length + gaming.length },
  ];

  return (
    <div>
      {/* Tab bar */}
      <div className="flex items-center gap-1 px-6 lg:px-10 py-4
                      border-b border-ink-primary/10 dark:border-chalk-primary/10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-[12px] font-medium
                        transition-colors duration-150
                        ${activeTab === tab.id
                          ? "bg-ink-primary dark:bg-chalk-primary text-bg-primary dark:text-dark-primary"
                          : "text-ink-secondary dark:text-chalk-secondary hover:text-ink-primary dark:hover:text-chalk-primary"
                        }`}
          >
            {tab.label}
            <span className={`text-[10px] tabular-nums
                              ${activeTab === tab.id
                                ? "opacity-60"
                                : "text-ink-tertiary dark:text-chalk-tertiary"}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="px-6 lg:px-10 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
          >
            {images.map((image, i) => (
              <GridItem
                key={`${image.src}-${i}`}
                image={image}
                index={i}
                onClick={() => openLightbox(i)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            image={images[lightboxIndex]}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
            hasPrev={lightboxIndex > 0}
            hasNext={lightboxIndex < images.length - 1}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
