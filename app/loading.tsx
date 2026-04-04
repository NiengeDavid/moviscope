import MovieGridSkeleton from "@/components/MovieGrid/MovieGridSkeleton";

export default function Loading() {
  return (
    <main>
      <MovieGridSkeleton count={20} />
    </main>
  );
}
