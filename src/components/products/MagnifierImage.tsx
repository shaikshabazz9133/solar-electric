"use client";

import Image from "next/image";
import { useEffect, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

const ZOOM = 2.4;

/**
 * An image with a round magnifying glass that follows the pointer. The parent
 * sets the size. The photo must share the box's 4:3 shape, because the glass
 * maps pointer position straight onto the picture.
 */
export function MagnifierImage({
  src,
  alt,
  lens: maxLens = 190,
  touch = false,
  sizes,
  priority,
  className,
}: {
  src: string;
  alt: string;
  /** Largest diameter of the glass in pixels; it shrinks on small photos. */
  lens?: number;
  /** Also magnify under a finger. Leave off where a drag should scroll. */
  touch?: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [glass, setGlass] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  // The glass uses the full-size file, so fetch it early and only show the
  // glass once it is ready. Otherwise the first hover is a blank circle.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const full = new window.Image();
    full.onload = () => setReady(true);
    full.src = src;
    return () => {
      full.onload = null;
    };
  }, [src]);

  const track = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse" && !touch) return;
    const box = event.currentTarget.getBoundingClientRect();
    setGlass({
      x: event.clientX - box.left,
      y: event.clientY - box.top,
      width: box.width,
      height: box.height,
    });
  };

  const lens = glass ? Math.min(maxLens, glass.height * 0.55) : maxLens;

  return (
    <span
      onPointerDown={track}
      onPointerMove={track}
      onPointerLeave={() => setGlass(null)}
      onPointerCancel={() => setGlass(null)}
      className={cn(
        "absolute inset-0 block overflow-hidden",
        touch && "touch-none",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        draggable={false}
        className="select-none object-contain"
      />
      {glass && ready ? (
        <span
          aria-hidden
          data-magnifier
          className="pointer-events-none absolute rounded-full border-4 border-white bg-white bg-no-repeat shadow-float ring-2 ring-brand-600"
          style={{
            width: lens,
            height: lens,
            left: glass.x - lens / 2,
            top: glass.y - lens / 2,
            backgroundImage: `url("${src}")`,
            backgroundOrigin: "border-box",
            backgroundSize: `${glass.width * ZOOM}px ${glass.height * ZOOM}px`,
            backgroundPosition: `${lens / 2 - glass.x * ZOOM}px ${lens / 2 - glass.y * ZOOM}px`,
          }}
        />
      ) : null}
    </span>
  );
}
