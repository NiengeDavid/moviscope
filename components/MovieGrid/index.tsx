import MovieCard from "@/components/MovieCard";
import type { TMDBMovie } from "@/types/tmdb";

interface MovieGridProps {
  movies: TMDBMovie[];
}

export default function MovieGrid({ movies }: MovieGridProps) {
  if (movies.length === 0) return null;

  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 list-none m-0 p-0">
      {movies.map((movie, index) => (
        <li key={movie.id}>
          <MovieCard movie={movie} priority={index < 4} />
        </li>
      ))}
    </ul>
  );
}
