"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Clamp totalPages to TMDB's max (they cap at 500)
  const clampedTotal = Math.min(totalPages, 500);

  const createPageUrl = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", String(page));
      return `${pathname}?${params.toString()}`;
    },
    [searchParams, pathname],
  );

  const goToPage = (page: number) => {
    router.push(createPageUrl(page));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (clampedTotal <= 1) return null;

  // Build page number range to display
  const getPageNumbers = (): (number | "...")[] => {
    const delta = 2; // pages on each side of current
    const range: (number | "...")[] = [];

    const left = Math.max(2, currentPage - delta);
    const right = Math.min(clampedTotal - 1, currentPage + delta);

    range.push(1);
    if (left > 2) range.push("...");
    for (let i = left; i <= right; i++) range.push(i);
    if (right < clampedTotal - 1) range.push("...");
    range.push(clampedTotal);

    return range;
  };

  const pages = getPageNumbers();

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-1 py-10 flex-wrap"
    >
      {/* Prev */}
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="px-3 py-2 rounded-lg text-sm font-medium text-white bg-[#1a1a2e] hover:bg-[#e94560] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        ← Prev
      </button>

      {/* Page numbers */}
      {pages.map((page, i) =>
        page === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="px-3 py-2 text-sm text-[#a0a0b0]"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => goToPage(page)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              page === currentPage
                ? "bg-[#e94560] text-white cursor-default"
                : "bg-[#1a1a2e] text-white hover:bg-[#e94560]"
            }`}
          >
            {page}
          </button>
        ),
      )}

      {/* Next */}
      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === clampedTotal}
        aria-label="Next page"
        className="px-3 py-2 rounded-lg text-sm font-medium text-white bg-[#1a1a2e] hover:bg-[#e94560] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        Next →
      </button>
    </nav>
  );
}
