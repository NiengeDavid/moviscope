import { Suspense } from "react";
import FilterBar from ".";
import type { TMDBGenre } from "@/types/tmdb";

interface FilterBarWrapperProps {
  genres: TMDBGenre[];
}

export default function FilterBarWrapper({ genres }: FilterBarWrapperProps) {
  return (
    <Suspense
      fallback={
        <div className="h-35 rounded-2xl bg-[#1a1a2e]/60 animate-pulse mb-8" />
      }
    >
      <FilterBar genres={genres} />
    </Suspense>
  );
}
