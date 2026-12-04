"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";

interface LightboxProps {
  items: readonly GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const total = items.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft" && total > 1) {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + total) % total);
        return;
      }

      if (event.key === "ArrowRight" && total > 1) {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % total);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, total, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null || !activeItem) {
    return null;
  }

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % total);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29231F]/88 p-4 sm:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        aria-describedby="lightbox-caption"
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-[#FFFDF8]/20 bg-ivory text-ink shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[rgba(56,41,31,0.14)] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta-ink">
              {activeItem.category} · {activeIndex + 1} of {total}
            </p>
            <h3
              id="lightbox-title"
              className="truncate font-serif text-xl font-semibold text-espresso sm:text-2xl"
            >
              {activeItem.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="ml-4 inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-sm border border-[rgba(56,41,31,0.18)] bg-cream text-espresso transition-colors hover:bg-oatmeal cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-[#29231F] p-2 sm:min-h-[420px] sm:p-4">
          <div className="relative h-[52vh] max-h-[540px] w-full">
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="(max-width: 1024px) 95vw, 860px"
              className="object-contain"
            />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#FFFDF8]/25 bg-[#29231F]/80 text-ivory transition-colors hover:bg-espresso cursor-pointer sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#FFFDF8]/25 bg-[#29231F]/80 text-ivory transition-colors hover:bg-espresso cursor-pointer sm:right-4"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-[rgba(56,41,31,0.14)] bg-ivory px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p id="lightbox-caption" className="text-xs leading-relaxed text-subtle">
            {activeItem.caption}
          </p>
          <p className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-muted">
            Use Arrow Keys or Esc
          </p>
        </div>
      </div>
    </div>
  );
}
