import { useEffect, useState } from "react";

/** Locks page scroll while an overlay is open. */
export const useLockBodyScroll = (active: boolean) => {
  useEffect(() => {
    if (!active) return;
    document.body.classList.add("is-locked");
    return () => document.body.classList.remove("is-locked");
  }, [active]);
};

/** True once the page has scrolled past `offset`. */
export const useScrolled = (offset = 24) => {
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > offset,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return scrolled;
};

/** Escape-to-close for overlays. */
export const useEscapeKey = (handler: () => void, active = true) => {
  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handler();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handler, active]);
};
