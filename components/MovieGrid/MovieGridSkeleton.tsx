import MovieCardSkeleton from "@/components/MovieCard/MovieCardSkeleton";

export default function MovieGridSkeleton({ count = 20 }: { count?: number }) {
  return (
    <ul
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 list-none m-0 p-0"
      aria-busy="true"
      aria-label="Loading movies"
    >
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <MovieCardSkeleton />
        </li>
      ))}
    </ul>
  );
}
