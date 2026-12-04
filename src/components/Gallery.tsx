"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_COPY,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/gallery";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

type GalleryFilter = "All" | GalleryCategory;

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const filters: GalleryFilter[] = useMemo(
    () => ["All", ...GALLERY_CATEGORIES],
    []
  );

  const visibleItems = useMemo(() => {
    if (selectedCategory === "All") {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleOpenLightbox = (
    index: number,
    buttonEl: HTMLButtonElement | null
  ) => {
    triggerRef.current = buttonEl;
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const handleCategoryChange = (category: GalleryFilter) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-[rgba(56,41,31,0.12)] bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-[rgba(56,41,31,0.14)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-terracotta" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-ink">
                {GALLERY_COPY.eyebrow}
              </p>
            </div>
            <h2
              id="gallery-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]"
            >
              {GALLERY_COPY.heading}
            </h2>
          </div>

          <p className="rounded-sm border border-[rgba(56,41,31,0.14)] bg-ivory p-4 text-xs leading-relaxed text-subtle lg:col-span-6">
            {GALLERY_COPY.disclaimer}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {filters.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isSelected}
                className={cn(
                  "inline-flex min-h-[42px] items-center rounded-sm border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer sm:text-sm",
                  isSelected
                    ? "border-espresso bg-espresso text-ivory"
                    : "border-[rgba(56,41,31,0.2)] bg-ivory text-espresso hover:border-terracotta hover:bg-oatmeal/50"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Image Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[rgba(56,41,31,0.16)] bg-ivory p-2.5"
            >
              <button
                type="button"
                onClick={(e) => handleOpenLightbox(idx, e.currentTarget)}
                aria-label={`Open ${item.title} (${item.category}) in lightbox`}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-oatmeal text-left cursor-pointer"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-sm bg-[#29231F]/75 text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-3 pb-1">
                <div>
                  <p className="font-serif text-lg font-semibold text-espresso">
                    {item.title}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-terracotta-ink">
                    {item.category}
                  </p>
                </div>
                {item.isIllustrative && (
                  <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                    Illustrative
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
