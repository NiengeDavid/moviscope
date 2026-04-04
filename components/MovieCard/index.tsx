import Image from "next/image";
import Link from "next/link";
import { getImageUrl } from "@/lib/tmdb";
import type { TMDBMovie } from "@/types/tmdb";

interface MovieCardProps {
  movie: TMDBMovie;
  priority?: boolean;
}

export default function MovieCard({ movie, priority = false }: MovieCardProps) {
  const posterUrl = getImageUrl(movie.poster_path, "w500");
  const releaseYear = movie.release_date
    ? movie.release_date.split("-")[0]
    : "N/A";
  const rating = movie.vote_average.toFixed(1);

  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group flex flex-col rounded-xl overflow-hidden bg-[#1a1a2e] hover:-translate-y-1 hover:shadow-2xl transition-all duration-200 h-full"
    >
      <div className="relative aspect-2/3 w-full bg-[#0f0f1a] shrink-0">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={`${movie.title} poster`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
            priority={priority}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-[#1a1a2e] to-[#16213e] text-6xl font-bold text-[#e94560]">
            {movie.title[0]}
          </div>
        )}
        <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-2 py-1 rounded-md">
          ⭐ {rating}
        </div>
      </div>

      <div className="flex flex-col gap-1 p-3 flex-1">
        <h2 className="text-sm font-semibold text-white line-clamp-2 m-0">
          {movie.title}
        </h2>
        <p className="text-xs text-[#a0a0b0]">{releaseYear}</p>
        <p className="text-xs text-[#6b6b80] line-clamp-3 leading-relaxed">
          {movie.overview}
        </p>
      </div>
    </Link>
  );
}
