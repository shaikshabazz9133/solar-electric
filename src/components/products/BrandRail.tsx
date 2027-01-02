"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const arrow =
  "absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-800 shadow-lift ring-1 ring-ink-200 transition-colors hover:bg-brand-50 hover:text-brand-700 sm:grid";

/**
 * The single row of brand tiles, the same in every category. Tiles stretch to
 * fill it; when there are more than fit (six on a desktop) the row slides, by
 * swipe or by arrows, with its scrollbar hidden. Children are `<li>` elements.
 */
export function BrandRail({
  active,
  children,
}: {
  /** Key of the selected tile; it is brought into view when it changes. */
  active: string;
  children: ReactNode;
}) {
  const rail = useRef<HTMLUListElement>(null);
  const [more, setMore] = useState({ left: false, right: false });

  const measure = () => {
    const el = rail.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setMore((was) =>
      was.left === left && was.right === right ? was : { left, right },
    );
  };

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = rail.current;
    const tile = el
      ?.querySelector<HTMLElement>("[aria-current=page]")
      ?.closest("li");
    if (!el || !tile) return;
    // Scroll the row only; scrollIntoView would move the page as well.
    const row = el.getBoundingClientRect();
    const box = tile.getBoundingClientRect();
    if (box.left < row.left || box.right > row.right) {
      el.scrollBy({
        left: box.left + box.width / 2 - (row.left + row.width / 2),
        behavior: "instant",
      });
    }
  }, [active]);

  const slide = (direction: 1 | -1) => {
    const el = rail.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Padding, cancelled by the margin, leaves room for the tiles' shadow. */}
      <ul
        ref={rail}
        onScroll={measure}
        className="no-scrollbar -mx-4 -my-8 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 py-8 *:min-w-[40%] *:shrink-0 *:grow *:basis-0 *:snap-start sm:gap-4 sm:*:min-w-[calc((100%-3rem)/4)] lg:*:min-w-[calc((100%-5rem)/6)]"
      >
        {children}
      </ul>
      {more.left ? (
        <button
          type="button"
          onClick={() => slide(-1)}
          aria-label="Show previous brands"
          className={cn(arrow, "-left-5")}
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
      ) : null}
      {more.right ? (
        <button
          type="button"
          onClick={() => slide(1)}
          aria-label="Show more brands"
          className={cn(arrow, "-right-5")}
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      ) : null}
    </div>
  );
}
