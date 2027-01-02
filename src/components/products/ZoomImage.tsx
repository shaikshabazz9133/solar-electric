"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

const SCALE = 2;

/**
 * A photo that zooms inside its own frame and follows the pointer.
 * `hover` zooms while a mouse is over it. `tap` zooms on click or tap, then
 * pans with the mouse, or by dragging a finger.
 */
export function ZoomImage({
  src,
  alt,
  sizes,
  mode,
  priority,
}: {
  src: string;
  alt: string;
  sizes: string;
  mode: "hover" | "tap";
  priority?: boolean;
}) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const follow = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    });
  };

  const pan = (event: PointerEvent<HTMLElement>) => {
    const last = drag.current;
    if (!last || !zoomed) return;
    const box = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - last.x;
    const dy = event.clientY - last.y;
    if (!last.moved && Math.hypot(dx, dy) < 6) return;
    drag.current = { x: event.clientX, y: event.clientY, moved: true };
    const clamp = (value: number) => Math.min(100, Math.max(0, value));
    setOrigin((current) => ({
      x: clamp(current.x - (dx / box.width / (SCALE - 1)) * 100),
      y: clamp(current.y - (dy / box.height / (SCALE - 1)) * 100),
    }));
  };

  return (
    <span
      data-zoomed={zoomed}
      className={cn(
        "absolute inset-0 block select-none overflow-hidden",
        mode === "tap" && (zoomed ? "cursor-zoom-out" : "cursor-zoom-in"),
        mode === "tap" && zoomed && "touch-none",
      )}
      onPointerEnter={(event) => {
        if (mode !== "hover" || event.pointerType !== "mouse") return;
        follow(event);
        setZoomed(true);
      }}
      onPointerLeave={() => {
        drag.current = null;
        if (mode === "hover") setZoomed(false);
      }}
      onPointerDown={(event) => {
        if (mode === "tap" && event.pointerType !== "mouse") {
          drag.current = { x: event.clientX, y: event.clientY, moved: false };
        }
      }}
      onPointerMove={(event) => {
        if (!zoomed) return;
        if (event.pointerType === "mouse") follow(event);
        else pan(event);
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
      onPointerUp={(event) => {
        if (mode !== "tap" || event.button !== 0) return;
        const dragged = drag.current?.moved;
        drag.current = null;
        if (dragged) return;
        if (!zoomed) follow(event);
        setZoomed(!zoomed);
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        draggable={false}
        style={{
          transformOrigin: `${origin.x}% ${origin.y}%`,
          transform: zoomed ? `scale(${SCALE})` : undefined,
        }}
        className="object-contain transition-transform duration-300 ease-out motion-reduce:transition-none"
      />
    </span>
  );
}
