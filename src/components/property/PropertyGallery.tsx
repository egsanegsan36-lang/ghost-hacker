import { useCallback, useEffect, useRef, useState } from "react";
import type { PropertyImage } from "../../data/properties";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ExpandIcon } from "../ui/Icon";

type PropertyGalleryProps = {
  images: PropertyImage[];
  title: string;
};

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const total = images.length;
  const go = useCallback(
    (direction: 1 | -1) => setIndex((current) => (current + direction + total) % total),
    [total],
  );

  const openLightbox = () => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    lastFocused.current?.focus();
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, closeLightbox, go]);

  const active = images[index];

  return (
    <div>
      {/* Main image */}
      <div className="group relative overflow-hidden rounded-[1.25rem] bg-ivory">
        <img
          key={active.src}
          src={active.src}
          alt={active.alt}
          width={1600}
          height={1000}
          decoding="async"
          className="animate-fade-in aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
        />

        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/45 to-transparent" />

        <button
          type="button"
          onClick={openLightbox}
          className="absolute right-4 bottom-4 inline-flex h-11 items-center gap-2 rounded-full bg-ivory/95 px-4 text-[12px] font-medium text-ink backdrop-blur-sm transition-colors duration-300 hover:bg-white sm:right-6 sm:bottom-6"
        >
          <ExpandIcon className="h-4 w-4" />
          View all photos
        </button>

        <div className="absolute top-4 right-4 rounded-full bg-ink/55 px-3 py-1.5 text-[11px] tracking-[0.14em] text-white/90 backdrop-blur-sm sm:top-6 sm:right-6">
          {index + 1} / {total}
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className="absolute top-1/2 left-4 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-ink opacity-0 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 focus-visible:opacity-100 hover:bg-white"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photo"
          className="absolute top-1/2 right-4 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-ink opacity-0 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 focus-visible:opacity-100 hover:bg-white"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-1">
        {images.map((image, imageIndex) => (
          <button
            key={`${image.src}-${imageIndex}`}
            type="button"
            onClick={() => setIndex(imageIndex)}
            aria-label={`Show photo ${imageIndex + 1} of ${total}`}
            aria-current={imageIndex === index}
            className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-[0.6rem] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-[72px] sm:w-28 ${
              imageIndex === index
                ? "ring-2 ring-champagne ring-offset-2 ring-offset-white"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            <img src={image.src} alt="" width={200} height={140} loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Fullscreen viewer */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — photo viewer`}
          className="animate-fade-in fixed inset-0 z-[80] flex flex-col bg-ink/96 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <p className="text-[11px] tracking-[0.18em] text-white/60 uppercase">
              {title} — {index + 1} / {total}
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center px-4 pb-4 sm:px-8" onClick={closeLightbox}>
            <img
              src={active.src}
              alt={active.alt}
              className="animate-fade-in max-h-[76vh] w-auto max-w-full rounded-[0.75rem] object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          </div>

          <div className="flex items-center justify-center gap-4 pb-8" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <p className="hidden max-w-md text-center text-[12.5px] leading-relaxed text-white/55 sm:block">
              {active.alt}
            </p>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
