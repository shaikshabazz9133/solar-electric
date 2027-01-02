"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ZoomImage } from "@/components/products/ZoomImage";
import { cn } from "@/lib/utils";

export type GalleryImage = { src: string; alt: string };

const arrow =
  "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-800 shadow-soft ring-1 ring-ink-200 transition-colors hover:bg-brand-50 hover:text-brand-700";

/**
 * Product photos: hover to zoom inside the frame, click for a large pop-up that
 * zooms on a click or tap. `children` overlay the main photo.
 */
export function ProductGallery({
  images,
  children,
}: {
  images: GalleryImage[];
  children?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const many = images.length > 1;
  const step = (by: number) =>
    setActive((current) => (current + by + images.length) % images.length);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  const handleKeys = (event: KeyboardEvent) => {
    if (!many) return;
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  const arrows = many ? (
    <>
      <button
        type="button"
        onClick={() => step(-1)}
        aria-label="Previous image"
        className={cn(arrow, "left-4")}
      >
        <ChevronLeft aria-hidden className="size-5" />
      </button>
      <button
        type="button"
        onClick={() => step(1)}
        aria-label="Next image"
        className={cn(arrow, "right-4")}
      >
        <ChevronRight aria-hidden className="size-5" />
      </button>
    </>
  ) : null;

  return (
    <div>
      <div className="group relative aspect-[4/3] overflow-hidden rounded-4xl border border-ink-100 bg-white shadow-soft">
        {/* All frames stay mounted so switching never flashes an empty box. */}
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={show}
            aria-label={`Enlarge image: ${image.alt}`}
            aria-hidden={index !== active}
            tabIndex={index === active ? 0 : -1}
            className={cn(
              "absolute inset-0 cursor-zoom-in transition-opacity duration-300",
              index === active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <ZoomImage
              src={image.src}
              alt=""
              mode="hover"
              priority={index === 0}
              sizes="100vw"
            />
          </button>
        ))}

        {children}
        {arrows}

        <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.8125rem] font-semibold text-ink-700 ring-1 ring-ink-200 transition-opacity duration-300 group-has-data-[zoomed=true]:opacity-0">
          <ZoomIn aria-hidden className="size-4 text-brand-700" />
          Click to enlarge
        </span>
        {many ? (
          <span
            aria-live="polite"
            className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-white px-3 py-1 text-[0.8125rem] font-semibold text-ink-700 ring-1 ring-ink-200 transition-opacity duration-300 group-has-data-[zoomed=true]:opacity-0"
          >
            {active + 1} / {images.length}
          </span>
        ) : null}
      </div>

      {many ? (
        <ul className="mt-4 flex gap-3">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1}: ${image.alt}`}
                aria-current={index === active}
                className={cn(
                  "relative block h-18 w-24 overflow-hidden rounded-2xl border bg-white transition-all duration-300",
                  index === active
                    ? "border-brand-600 ring-1 ring-brand-600"
                    : "border-ink-200 hover:border-brand-300",
                )}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-contain p-1.5"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <dialog
        ref={dialog}
        aria-label="Enlarged product image"
        onClose={() => setOpen(false)}
        onKeyDown={handleKeys}
        onClick={(event) => {
          // A click on the dialog itself is a click on the backdrop.
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto w-[min(94vw,calc((100dvh-4rem)*4/3),70rem)] max-w-none overflow-hidden rounded-4xl bg-white p-0 shadow-2xl backdrop:bg-ink-950/75 backdrop:backdrop-blur-sm open:animate-lightbox-in"
      >
        {open ? (
          <div className="relative aspect-[4/3]">
            <ZoomImage
              key={images[active].src}
              src={images[active].src}
              alt={images[active].alt}
              mode="tap"
              sizes="100vw"
            />
            {arrows}
            <button
              type="button"
              onClick={close}
              aria-label="Close enlarged image"
              className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-ink-950 text-white transition-colors hover:bg-flag-700"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
