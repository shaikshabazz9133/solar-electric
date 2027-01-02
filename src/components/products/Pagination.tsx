import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const step =
  "inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border px-3 text-[0.9375rem] font-semibold transition-all duration-300 sm:px-5";

/**
 * Numbered pages under a long range. Plain links, so every page can be shared
 * and the back button returns to it.
 */
export function Pagination({
  page,
  pages,
  first,
  last,
  total,
  hrefFor,
}: {
  page: number;
  pages: number;
  /** Position of the first and last product on this page. */
  first: number;
  last: number;
  total: number;
  hrefFor: (page: number) => string;
}) {
  const steps = {
    previous: (
      <>
        <ChevronLeft aria-hidden className="size-4" />
        <span className="max-sm:sr-only">Previous</span>
      </>
    ),
    next: (
      <>
        <span className="max-sm:sr-only">Next</span>
        <ChevronRight aria-hidden className="size-4" />
      </>
    ),
  };

  const renderStep = (kind: keyof typeof steps, target: number) =>
    target >= 1 && target <= pages ? (
      <Link
        href={hrefFor(target)}
        rel={kind === "next" ? "next" : "prev"}
        className={cn(
          step,
          "border-ink-200 bg-white text-ink-800 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700",
        )}
      >
        {steps[kind]}
      </Link>
    ) : (
      <span
        aria-hidden
        className={cn(step, "border-ink-100 bg-white/60 text-ink-300")}
      >
        {steps[kind]}
      </span>
    );

  return (
    <nav
      aria-label="Product pages"
      className="mt-10 flex flex-col items-center gap-4 border-t border-ink-100 pt-8 lg:flex-row lg:justify-between"
    >
      <p className="text-[0.9375rem] text-ink-600">
        Showing{" "}
        <strong className="font-semibold text-ink-950">
          {first}–{last}
        </strong>{" "}
        of <strong className="font-semibold text-ink-950">{total}</strong>{" "}
        products
      </p>

      <div className="flex items-center gap-1.5 sm:gap-3">
        {renderStep("previous", page - 1)}
        <ul className="flex items-center gap-0.5 rounded-full border border-ink-100 bg-white p-1 shadow-soft sm:gap-1">
          {Array.from({ length: pages }, (_, index) => index + 1).map(
            (number) => (
              <li key={number}>
                <Link
                  href={hrefFor(number)}
                  aria-label={`Page ${number}`}
                  aria-current={number === page ? "page" : undefined}
                  className={cn(
                    "grid size-8 place-items-center rounded-full text-[0.9375rem] font-semibold tabular-nums transition-colors duration-300 sm:size-10",
                    number === page
                      ? "bg-brand-900 text-white"
                      : "text-ink-700 hover:bg-brand-50 hover:text-brand-700",
                  )}
                >
                  {number}
                </Link>
              </li>
            ),
          )}
        </ul>
        {renderStep("next", page + 1)}
      </div>
    </nav>
  );
}
