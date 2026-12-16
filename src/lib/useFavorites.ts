import { useSyncExternalStore } from "react";

const STORAGE_KEY = "horizon.favorites";
const listeners = new Set<() => void>();
let cache: string[] | null = null;

const read = (): string[] => {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
};

const write = (next: string[]) => {
  cache = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — keep the in-memory list */
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useFavorites = () => {
  const favorites = useSyncExternalStore(subscribe, read, () => []);
  const toggle = (id: string) =>
    write(favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id]);
  return { favorites, toggle, isFavorite: (id: string) => favorites.includes(id) };
};
