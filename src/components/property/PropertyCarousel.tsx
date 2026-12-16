import { useCallback, useEffect, useRef, useState } from "react";
import type { Property } from "../../data/properties";
import { useFavorites } from "../../hooks/useFavorites";
import PropertyCard from "./PropertyCard";
import { ChevronLeftIcon, ChevronRightIcon } from "../ui/Icon";

type DragState = { startX: number; startScroll: number; moved: number } | null;

/**
 * Horizontal, snap-scrolling property carousel.
 * Supports mouse drag, touch swipe, arrow buttons and left/right keys.
 */
export default function PropertyCarousel({ properties }: { properties: Property[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toggle, isFavorite } = useFavorites();

  const updateProgress = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? Math.min(1, track.scrollLeft / max) : 0);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateProgress();
    track.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      track.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [updateProgress]);

  const step = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const distance = (firstCard?.offsetWidth ?? track.clientWidth) + gap;
    const max = track.scrollWidth - track.clientWidth;

    if (direction === 1 && track.scrollLeft >= max - 8) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (direction === -1 && track.scrollLeft <= 8) {
      track.scrollTo({ left: max, behavior: "smooth" });
      return;
    }
    track.scrollBy({ left: distance * direction, behavior: "smooth" });
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = { startX: event.clientX, startScroll: track.scrollLeft, moved: 0 };
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track) return;
    const delta = event.clientX - drag.startX;
    drag.moved = Math.max(drag.moved, Math.abs(delta));
    track.scrollLeft = drag.startScroll - delta;
  };

  const endDrag = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setDragging(false);
    const track = trackRef.current;
    if (!track) return;
    // Settle on the nearest card after a drag.
    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const distance = firstCard.offsetWidth + gap;
    track.scrollTo({ left: Math.round(track.scrollLeft / distance) * distance, behavior: "smooth" });
  };

  const suppressClickAfterDrag = (event: React.MouseEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag && drag.moved > 6) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return (
    <div>
      <div
        ref={trackRef}
        role="region"
        aria-label="Featured properties carousel"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={suppressClickAfterDrag}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
        }}
        className={`no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-2 focus-visible:outline-offset-8 ${
          dragging ? "cursor-grabbing snap-none select-none" : "cursor-grab"
        }`}
      >
        {properties.map((property, index) => (
          <div
            key={property.id}
            className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <PropertyCard
              property={property}
              isFavorite={isFavorite(property.id)}
              onToggleFavorite={toggle}
              priority={index < 2}
            />
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="hidden items-center gap-3 sm:flex">
          <div className="h-px w-32 overflow-hidden bg-sand lg:w-48" aria-hidden="true">
            <div
              className="h-full bg-champagne transition-[width] duration-300 ease-out"
              style={{ width: `${Math.max(12, progress * 100)}%` }}
            />
          </div>
          <span className="text-[11px] tracking-[0.18em] text-ink/40 uppercase">Drag to explore</span>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous properties"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next properties"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
