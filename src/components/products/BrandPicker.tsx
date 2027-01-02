import Image from "next/image";
import Link from "next/link";
import { BrandRail } from "@/components/products/BrandRail";
import { Icon } from "@/lib/icons";
import {
  isListedUnder,
  type Product,
  type ProductCategory,
} from "@/lib/data/products";
import { cn } from "@/lib/utils";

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
      count: products.filter((product) => isListedUnder(product, brand.name))
        .length,
      active: brand.slug === activeBrand,
      face: brand.logo ? (
        <Image
          src={brand.logo.src}
          alt=""
          width={brand.logo.width}
          height={brand.logo.height}
          className="h-9 w-auto max-w-[min(100%,8rem)] object-contain"
        />
      ) : (
        <span
          className={cn(
            "line-clamp-2 text-center font-display leading-5 font-extrabold tracking-tight wrap-anywhere text-ink-950",
            brand.name.length > 9 ? "text-base" : "text-xl leading-7",
          )}
        >
          {brand.name}
        </span>
      ),
    })),
  ];

  const items = tiles.map((tile) => (
    <li key={tile.key}>
      <Link
        href={tile.href}
        scroll={false}
        aria-current={tile.active ? "page" : undefined}
        aria-label={`${tile.label}, ${tile.count} ${tile.count === 1 ? "product" : "products"}`}
        className={cn(
          "flex h-full flex-col items-center justify-center gap-3 rounded-3xl border bg-white px-3 py-5 transition-all duration-300",
          tile.active
            ? "border-brand-600 shadow-soft ring-1 ring-brand-600"
            : "border-ink-100 hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft",
        )}
      >
        <span className="flex h-10 w-full items-center justify-center">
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
      <BrandRail active={activeBrand ?? "all"}>{items}</BrandRail>
    </nav>
  );
}
