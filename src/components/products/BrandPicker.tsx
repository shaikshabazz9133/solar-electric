import Image from "next/image";
import Link from "next/link";
import { BrandRail } from "@/components/products/BrandRail";
import { Icon } from "@/lib/icons";
import type { Product, ProductCategory } from "@/lib/data/products";
import { cn } from "@/lib/utils";

/** "All" plus four brands fill one row; any more and the row slides. */
const TILES_PER_ROW = 5;

/**
 * Manufacturer tiles above a category's range. Plain links rather than client
 * state, so every brand has its own shareable URL and the back button works.
 */
export function BrandPicker({
  category,
  products,
  activeBrand,
}: {
  category: ProductCategory;
  products: Product[];
  activeBrand?: string;
}) {
  if (!category.brands?.length) return null;

  const base = `/products?category=${category.slug}`;
  const tiles = [
    {
      key: "all",
      label: `All ${category.label.toLowerCase()}`,
      href: base,
      count: products.length,
      active: !activeBrand,
      face: (
        <span className="flex items-center gap-2 font-display text-lg font-bold text-ink-950">
          <Icon
            name={category.icon}
            aria-hidden
            className="size-5 text-brand-700"
          />
          All
        </span>
      ),
    },
    ...category.brands.map((brand) => ({
      key: brand.slug,
      label: brand.name,
      href: `${base}&brand=${brand.slug}`,
      count: products.filter((product) => product.brand === brand.name).length,
      active: brand.slug === activeBrand,
      face: brand.logo ? (
        <Image
          src={brand.logo.src}
          alt=""
          width={brand.logo.width}
          height={brand.logo.height}
          className="h-9 w-auto max-w-[8rem] object-contain"
        />
      ) : (
        <span className="font-display text-xl font-extrabold tracking-tight text-ink-950">
          {brand.name}
        </span>
      ),
    })),
  ];

  // A sliding row clips tall shadows, so its tiles use the shallower one.
  const slides = tiles.length > TILES_PER_ROW;
  const items = tiles.map((tile) => (
    <li key={tile.key}>
      <Link
        href={tile.href}
        scroll={false}
        aria-current={tile.active ? "page" : undefined}
        aria-label={`${tile.label}, ${tile.count} ${tile.count === 1 ? "product" : "products"}`}
        className={cn(
          "flex h-full flex-col items-center justify-center gap-3 rounded-3xl border bg-white px-4 py-5 transition-all duration-300",
          tile.active
            ? cn("border-brand-600 ring-1 ring-brand-600", slides ? "shadow-soft" : "shadow-lift")
            : cn("border-ink-100 hover:-translate-y-1 hover:border-brand-200", slides ? "hover:shadow-soft" : "hover:shadow-lift"),
        )}
      >
        <span className="flex h-10 items-center justify-center">
          {tile.face}
        </span>
        <span
          className={cn(
            "rounded-full px-3 py-1 text-[0.75rem] font-semibold transition-colors",
            tile.active
              ? "bg-brand-600 text-white"
              : "bg-ink-50 text-ink-600",
          )}
        >
          {tile.count} {tile.count === 1 ? "product" : "products"}
        </span>
      </Link>
    </li>
  ));

  return (
    <nav aria-label={`${category.label} by brand`}>
      {slides ? (
        <BrandRail active={activeBrand ?? "all"}>{items}</BrandRail>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {items}
        </ul>
      )}
    </nav>
  );
}
