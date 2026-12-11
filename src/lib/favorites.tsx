import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Track } from "./tracks";

const STORAGE_KEY = "naada:liked-songs";

type Favorites = {
  liked: Track[];
  isLiked: (id: string) => boolean;
  toggle: (track: Track) => void;
};

const FavoritesContext = createContext<Favorites | null>(null);

function read(): Track[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is Track =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Track).id === "string" &&
        typeof (item as Track).title === "string" &&
        typeof (item as Track).artist === "string",
    );
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [liked, setLiked] = useState<Track[]>([]);

  // Browser storage is read after hydration so the server and first client render match.
  useEffect(() => {
    setLiked(read());
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setLiked(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = useCallback((track: Track) => {
    setLiked((current) => {
      const next = current.some((item) => item.id === track.id)
        ? current.filter((item) => item.id !== track.id)
        : [track, ...current];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be full or blocked; the list still works for this visit.
      }
      return next;
    });
  }, []);

  const value = useMemo<Favorites>(() => {
    const ids = new Set(liked.map((track) => track.id));
    return { liked, isLiked: (id) => ids.has(id), toggle };
  }, [liked, toggle]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): Favorites {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error("useFavorites must be used inside FavoritesProvider");
  return value;
}
