"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import type { TMDBGenre } from "@/types/tmdb";

interface FilterBarProps {
  genres: TMDBGenre[];
}

const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "vote_average.desc", label: "Highest Rated" },
  { value: "release_date.desc", label: "Newest First" },
  { value: "release_date.asc", label: "Oldest First" },
];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 40 }, (_, i) => CURRENT_YEAR - i);

export default function FilterBar({ genres }: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Local state mirrors URL params
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [genre, setGenre] = useState(searchParams.get("genre") ?? "");
  const [year, setYear] = useState(searchParams.get("year") ?? "");
  const [sort, setSort] = useState(
    searchParams.get("sort") ?? "popularity.desc",
  );

  const debouncedSearch = useDebounce(search, 300);

  // Push updated params to URL whenever any filter changes
  useEffect(() => {
    const params = new URLSearchParams();

    if (debouncedSearch) params.set("search", debouncedSearch);
    if (genre) params.set("genre", genre);
    if (year) params.set("year", year);
    if (sort && sort !== "popularity.desc") params.set("sort", sort);
    // Reset to page 1 on filter change
    params.set("page", "1");

    router.push(`${pathname}?${params.toString()}`);
  }, [debouncedSearch, genre, year, sort, pathname, router]);

  const clearFilters = () => {
    setSearch("");
    setGenre("");
    setYear("");
    setSort("popularity.desc");
  };

  const hasActiveFilters =
    search || genre || year || sort !== "popularity.desc";

  return (
    <div className="w-full bg-[#1a1a2e]/60 backdrop-blur-sm border border-white/5 rounded-2xl p-4 mb-8">
      <div className="flex flex-col gap-3">
        {/* Search input */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a0a0b0] text-sm">
            🔍
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movies..."
            aria-label="Search movies"
            className="w-full bg-[#0f0f1a] text-white placeholder-[#a0a0b0] text-sm rounded-xl pl-9 pr-4 py-3 border border-white/10 focus:outline-none focus:border-[#e94560] transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a0a0b0] hover:text-white transition-colors"
            >
              ✕
            </button>
          )}
        </div>

        {/* Dropdowns row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Genre */}
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            aria-label="Filter by genre"
            className="bg-[#0f0f1a] text-white text-sm rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-[#e94560] transition-colors appearance-none cursor-pointer"
          >
            <option value="">All Genres</option>
            {genres.map((g) => (
              <option key={g.id} value={String(g.id)}>
                {g.name}
              </option>
            ))}
          </select>

          {/* Year */}
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            aria-label="Filter by year"
            className="bg-[#0f0f1a] text-white text-sm rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-[#e94560] transition-colors appearance-none cursor-pointer"
          >
            <option value="">All Years</option>
            {YEARS.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort movies"
            className="bg-[#0f0f1a] text-white text-sm rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-[#e94560] transition-colors appearance-none cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Active filter tags + clear */}
        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-1">
            <div className="flex flex-wrap gap-2">
              {search && (
                <FilterTag
                  label={`"${search}"`}
                  onRemove={() => setSearch("")}
                />
              )}
              {genre && (
                <FilterTag
                  label={
                    genres.find((g) => String(g.id) === genre)?.name ?? genre
                  }
                  onRemove={() => setGenre("")}
                />
              )}
              {year && <FilterTag label={year} onRemove={() => setYear("")} />}
              {sort !== "popularity.desc" && (
                <FilterTag
                  label={
                    SORT_OPTIONS.find((o) => o.value === sort)?.label ?? sort
                  }
                  onRemove={() => setSort("popularity.desc")}
                />
              )}
            </div>

            <button
              onClick={clearFilters}
              className="text-xs text-[#e94560] hover:underline ml-4 shrink-0"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Small inline subcomponent — not reused elsewhere so co-located here
function FilterTag({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="flex items-center gap-1 bg-[#e94560]/20 text-[#e94560] text-xs font-medium px-3 py-1 rounded-full">
      {label}
      <button
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="hover:text-white transition-colors"
      >
        ✕
      </button>
    </span>
  );
}
