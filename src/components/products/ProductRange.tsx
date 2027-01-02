import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { ProductCard } from "./ProductCard";
import { Pagination } from "./Pagination";
import type { Product } from "@/lib/data/products";

/** Four rows of three. A longer range is split into numbered pages. */
const PAGE_SIZE = 12;
/** A last row this short joins the page before it instead of getting its own. */
const SHORT_TAIL = 3;

/**
 * The range grid for a single category page — the products themselves, with no
 * search or filter chrome around them. Category switching lives in the header
 * nav, so the page stays a landing page rather than a tool.
 */
export function ProductRange({
  products,
  page = 1,
  href,
}: {
  products: Product[];
  page?: number;
  /** Link to this range without a page number. */
  href: string;
}) {
  if (!products.length) {
    return (
      <p className="rounded-3xl border border-dashed border-ink-200 bg-ink-50/50 px-6 py-14 text-center text-[0.9375rem] text-ink-600">
        We stock more than we list. Tell us the make and model you are after and
        we will price it.
      </p>
    );
  }

  const pages = Math.max(
    1,
    Math.ceil((products.length - SHORT_TAIL) / PAGE_SIZE),
  );
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * PAGE_SIZE;
  const shown = products.slice(
    start,
    current === pages ? undefined : start + PAGE_SIZE,
  );

  const hrefFor = (target: number) => {
    const query = target > 1 ? `${href.includes("?") ? "&" : "?"}page=${target}` : "";
    return `${href}${query}#catalogue`;
  };

  return (
    <>
      {/* `amount` is tiny because a phone stacks these into one tall column,
          and a larger share of it could never be on screen at once. */}
      <StaggerGroup
        key={shown[0].id}
        amount={0.01}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {shown.map((product) => (
          <StaggerItem key={product.id} className="h-full">
            <ProductCard product={product} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      {pages > 1 ? (
        <Pagination
          page={current}
          pages={pages}
          first={start + 1}
          last={start + shown.length}
          total={products.length}
          hrefFor={hrefFor}
        />
      ) : null}
    </>
  );
}
