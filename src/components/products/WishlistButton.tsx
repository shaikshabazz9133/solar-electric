"use client";

import { Heart } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "eagle-wishlist";
const CHANGE_EVENT = "eagle-wishlist-change";

function subscribe(onChange: () => void) {
  // `storage` covers other tabs; the custom event covers this one.
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** Saved product ids. Blocked or corrupt storage reads as an empty list. */
function readWishlist(): string[] {
  try {
    const saved: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    return Array.isArray(saved)
      ? saved.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

function toggleWishlist(id: string) {
  const saved = readWishlist();
  const next = saved.includes(id)
    ? saved.filter((item) => item !== id)
    : [...saved, id];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Heart toggle. Saved in this browser, so it survives a reload. */
export function WishlistButton({
  id,
  name,
  className,
}: {
  id: string;
  name: string;
  className?: string;
}) {
  const saved = useSyncExternalStore(
    subscribe,
    () => readWishlist().includes(id),
    () => false,
  );

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${name} to wishlist`}
      title={saved ? "Remove from wishlist" : "Add to wishlist"}
      onClick={() => toggleWishlist(id)}
      className={cn(
        "grid size-11 place-items-center rounded-full shadow-soft ring-1 transition-all duration-300 hover:scale-105 active:scale-95",
        saved
          ? "bg-flag-700 text-white ring-flag-700"
          : "bg-white text-flag-700 ring-ink-200 hover:bg-flag-50 hover:ring-flag-300",
        className,
      )}
    >
      <Heart aria-hidden className={cn("size-5", saved && "fill-current")} />
    </button>
  );
}
