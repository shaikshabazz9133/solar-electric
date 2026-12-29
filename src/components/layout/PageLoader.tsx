"use client";

import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import { LogoMark } from "@/components/ui/Logo";
import css from "./PageLoader.module.css";

/** How long the loader covers each page, including its exit. */
const LOADER_SECONDS = 2;

/**
 * Logo over the softly blurred page, shown on first load and on every page change. Keyed by path so
 * it replays per page, but not when only a filter in the URL changes. CSS only:
 * it always clears itself, even if scripts are slow or fail.
 */
export function PageLoader() {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      aria-hidden
      data-page-loader
      style={{ "--loader-time": `${LOADER_SECONDS}s` } as CSSProperties}
      className={`${css.loader} fixed inset-0 z-90 grid place-items-center bg-white/65 backdrop-blur-xl print:hidden`}
    >
      <div className={`${css.brand} flex flex-col items-center`}>
        <div className="relative grid size-32 place-items-center">
          <svg
            viewBox="0 0 128 128"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            className={`${css.ring} absolute inset-0`}
          >
            <circle cx="64" cy="64" r="60" className="stroke-brand-200" />
            <path d="M64 4a60 60 0 0 1 60 60" className="stroke-brand-600" />
            <path d="M64 124a60 60 0 0 1-42.4-17.6" className="stroke-flag-700" />
          </svg>
          <LogoMark className={`${css.mark} size-18`} />
        </div>

        <div className={`${css.name} mt-6 text-center`}>
          <p className="font-display text-2xl font-extrabold tracking-tight text-ink-950">
            Eagle
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-ink-800">
            Electric &amp; Solar
          </p>
        </div>

        <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-brand-200">
          <div className={`${css.bar} size-full rounded-full bg-brand-600`} />
        </div>
      </div>
    </div>
  );
}
