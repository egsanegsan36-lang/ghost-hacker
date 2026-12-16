import { useCallback, useEffect, useState } from "react";
import { photoSrcSet, photoUrl } from "../../lib/images";
import { ChevronLeft, ChevronRight, Close, Expand } from "../ui/Icons";
import { useEscapeKey, useLockBodyScroll } from "../../lib/hooks";
import "./gallery.css";

interface PropertyGalleryProps {
  images: string[];
  name: string;
}

export const PropertyGallery = ({ images, name }: PropertyGalleryProps) => {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  useLockBodyScroll(open);

  const go = useCallback(
    (direction: 1 | -1) =>
      setActive((current) => (current + direction + images.length) % images.length),
    [images.length],
  );

  const close = useCallback(() => setOpen(false), []);
  useEscapeKey(close, open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  return (
    <>
      <div className="gallery">
        <div className="gallery__main">
          <img
            src={photoUrl(images[active], 1400)}
            srcSet={photoSrcSet(images[active], [800, 1200, 1800])}
            sizes="(max-width: 1024px) 100vw, 760px"
            alt={`${name} — photograph ${active + 1} of ${images.length}`}
            width={1400}
            height={900}
          />
          <button
            type="button"
            className="gallery__expand"
            onClick={() => setOpen(true)}
            aria-label="Open fullscreen image viewer"
          >
            <Expand size={16} />
          </button>
          <span className="gallery__count">
            {active + 1} / {images.length}
          </span>
        </div>

        <div className="gallery__thumbs">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              className={`gallery__thumb ${index === active ? "is-active" : ""}`}
              onClick={() => setActive(index)}
              aria-label={`Show photograph ${index + 1}`}
              aria-current={index === active}
            >
              <img
                src={photoUrl(image, 320)}
                alt=""
                loading="lazy"
                decoding="async"
                width={320}
                height={240}
              />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} image viewer`}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button type="button" className="lightbox__close" onClick={close} aria-label="Close viewer">
            <Close size={20} />
          </button>
          <img
            className="lightbox__img"
            src={photoUrl(images[active], 1800)}
            alt={`${name} — photograph ${active + 1} of ${images.length}`}
          />
          <div className="lightbox__bar">
            <button
              type="button"
              className="icon-btn icon-btn--lg"
              onClick={() => go(-1)}
              aria-label="Previous photograph"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="lightbox__count">
              {active + 1} / {images.length}
            </span>
            <button
              type="button"
              className="icon-btn icon-btn--lg"
              onClick={() => go(1)}
              aria-label="Next photograph"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
