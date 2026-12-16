import { useCallback, useEffect, useRef, useState } from "react";
import type { Property } from "../../data/properties";
import { PropertyCard } from "./PropertyCard";
import { ChevronLeft, ChevronRight } from "../ui/Icons";
import "./property.css";

interface PropertyCarouselProps {
  properties: Property[];
  label?: string;
}

export const PropertyCarousel = ({ properties, label = "Properties" }: PropertyCarouselProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });
  const [edges, setEdges] = useState({ start: true, end: false });
  const [dragging, setDragging] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setEdges({
      start: track.scrollLeft <= 4,
      end: track.scrollLeft >= max - 4,
    });
  }, []);

  useEffect(() => {
    measure();
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      track.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const cardStride = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const card = track.firstElementChild as HTMLElement | null;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    return card ? card.offsetWidth + gap : track.clientWidth * 0.8;
  };

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * cardStride(), behavior: "smooth" });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return; // native touch scrolling
    const track = trackRef.current;
    if (!track) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      moved: 0,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !drag.current.active) return;
    const delta = event.clientX - drag.current.startX;
    if (Math.abs(delta) > 5 && !dragging) setDragging(true);
    drag.current.moved = Math.abs(delta);
    track.scrollLeft = drag.current.startScroll - delta;
  };

  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setDragging(false);
    const track = trackRef.current;
    if (!track) return;
    const stride = cardStride();
    if (stride) {
      const target = Math.round(track.scrollLeft / stride) * stride;
      track.scrollTo({ left: target, behavior: "smooth" });
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  return (
    <div className="carousel">
      <div
        ref={trackRef}
        className={`carousel__track ${dragging ? "is-dragging" : ""}`}
        role="region"
        aria-label={`${label} carousel`}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        onClickCapture={(event) => {
          if (drag.current.moved > 6) {
            event.preventDefault();
            event.stopPropagation();
            drag.current.moved = 0;
          }
        }}
      >
        {properties.map((property, index) => (
          <div key={property.id} aria-roledescription="slide" aria-label={`${index + 1} of ${properties.length}`}>
            <PropertyCard property={property} eager={index < 2} />
          </div>
        ))}
      </div>

      <div className="carousel__controls">
        <button
          type="button"
          className="carousel__arrow carousel__arrow--prev"
          onClick={() => step(-1)}
          disabled={edges.start}
          aria-label="Previous properties"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className="carousel__arrow carousel__arrow--next"
          onClick={() => step(1)}
          disabled={edges.end}
          aria-label="Next properties"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};
