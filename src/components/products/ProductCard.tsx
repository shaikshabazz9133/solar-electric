import { ArrowRight, Bell } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  getNotifyHref,
  getProductPrice,
  type Product,
} from "@/lib/data/products";
import { cn } from "@/lib/utils";
import { WishlistButton } from "./WishlistButton";

const badgeStyles: Record<NonNullable<Product["badge"]>, string> = {
  "Best seller": "bg-brand-600 text-white",
  New: "bg-emerald-600 text-white",
  Premium: "bg-ink-950 text-white",
  "Best value": "bg-flag-700 text-white",
};

/**
 * Range card. The photograph is the whole top of the card and the frame stays
 * light, so a wall of these reads as a product listing rather than as a wall of
 * dark tiles. Everything below the image is stacked on a single baseline grid
 * and the action pins to the bottom, so cards in a row stay aligned however
 * long the names run.
 */
export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.id}`;
  const price = getProductPrice(product);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-float">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        {product.cutout ? null : (
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent"
          />
        )}

        {/* Above the stretched link, so it saves instead of navigating. */}
        <WishlistButton
          id={product.id}
          name={product.name}
          className="absolute right-4 top-4 z-10"
        />

        {product.outOfStock ? (
          <span className="absolute left-4 top-4 rounded-full bg-ink-950 px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-white">
            Out of stock
          </span>
        ) : product.badge ? (
          <span
            className={cn(
              "absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] shadow-lg",
              badgeStyles[product.badge],
            )}
          >
            {product.badge}
          </span>
        ) : null}

        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-ink-800 ring-1 ring-black/5 backdrop-blur-sm">
          {product.brand}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Two title lines, or one plus the model number, take the same space,
            so the copy below starts level on every card in a row. */}
        <div className="min-h-[3.25rem] lg:max-xl:min-h-[4.7rem]">
          <h3 className="font-display text-[1.0625rem] font-bold leading-snug text-ink-950 sm:text-lg sm:leading-snug">
            {/* Stretched link: the whole card is the target, and the button
                below stays the visible affordance without nesting interactive
                elements. */}
            <Link
              href={href}
              className="line-clamp-2 after:absolute lg:max-xl:line-clamp-3 after:inset-0 after:content-['']"
            >
              {product.name}
            </Link>
          </h3>
          {product.model ? (
            <p className="mt-1 truncate text-[0.8125rem] font-semibold leading-snug text-ink-500">
              {product.model}
            </p>
          ) : null}
        </div>

        <p className="mt-3 line-clamp-2 min-h-[2.85rem] text-[0.875rem] leading-relaxed text-ink-600">
          {product.tagline}
        </p>

        <div className="mt-auto pt-4">
          {price ? (
            <p className="mb-3 flex flex-wrap items-baseline gap-x-2.5">
              <span className="font-display text-xl font-bold text-flag-700">
                {price.exGst}
              </span>
              <span className="text-[0.8125rem] font-medium text-ink-500">
                {price.incGst} with GST
              </span>
            </p>
          ) : null}
          {product.outOfStock ? (
            // Above the stretched link, so it opens the form, not the product.
            <Link
              href={getNotifyHref(product)}
              aria-label={`Notify me when ${product.name} is back in stock`}
              className="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-flag-700 px-5 py-3 text-[0.875rem] font-semibold text-white transition-colors duration-300 hover:bg-flag-800"
            >
              <Bell aria-hidden className="size-4" />
              Notify me
            </Link>
          ) : (
            <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-flag-700 px-5 py-3 text-[0.875rem] font-semibold text-white transition-all duration-300 group-hover:bg-flag-800 sm:w-auto">
              See Details
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
