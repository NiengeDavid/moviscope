import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getMovieById, getMovieCredits, getImageUrl } from "@/lib/tmdb";
import Breadcrumb from "@/components/Breadcrumb";
import CastCard from "@/components/CastCard";

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

// Generate metadata for SEO and og:image
export async function generateMetadata({
  params,
}: DetailPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const movie = await getMovieById(Number(id));
    const imageUrl = getImageUrl(movie.backdrop_path, "w1280");

    return {
      title: `${movie.title} — FlickFind`,
      description: movie.overview,
      openGraph: {
        title: movie.title,
        description: movie.overview,
        images: imageUrl ? [{ url: imageUrl, width: 1280, height: 720 }] : [],
      },
    };
  } catch {
    return { title: "Movie Not Found — FlickFind" };
  }
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { id } = await params;

  // Fetch movie and credits in parallel — fail fast if movie not found
  const [movie, credits] = await Promise.all([
    getMovieById(Number(id)),
    getMovieCredits(Number(id)),
  ]).catch(() => notFound());

  const backdropUrl = getImageUrl(movie.backdrop_path, "w1280");
  const posterUrl = getImageUrl(movie.poster_path, "w500");
  const releaseYear = movie.release_date?.split("-")[0] ?? "N/A";
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "N/A";
  const topCast = credits.cast.slice(0, 8);

  return (
    <main>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 relative z-20 bg-black">
        <Breadcrumb movie={movie.title} />
      </div>
      {/* Backdrop hero */}
      <div className="relative w-full h-[50vh] min-h-80">
        {backdropUrl ? (
          <Image
            src={backdropUrl}
            alt={`${movie.title} backdrop`}
            fill
            priority // LCP image — always eager load
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <div className="w-full h-full bg-[#1a1a2e]" />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-[#0f0f1a] via-[#0f0f1a]/60 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Main content */}
        <div className="flex flex-col md:flex-row gap-8 -mt-24 relative z-10 pb-16">
          {/* Poster */}
          <div className="shrink-0 mx-auto md:mx-0">
            <div className="relative w-48 md:w-64 aspect-2/3 rounded-xl overflow-hidden shadow-2xl border border-white/10">
              {posterUrl ? (
                <Image
                  src={posterUrl}
                  alt={`${movie.title} poster`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 192px, 256px"
                />
              ) : (
                <div className="w-full h-full bg-[#1a1a2e] flex items-center justify-center text-5xl font-bold text-[#e94560]">
                  {movie.title[0]}
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5 flex-1">
            {/* Title & tagline */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-[#e94560] italic mt-1 text-sm">
                  "{movie.tagline}"
                </p>
              )}
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#a0a0b0]">
              <span className="bg-[#e94560] text-white font-semibold px-2 py-0.5 rounded text-xs">
                ⭐ {movie.vote_average.toFixed(1)}
              </span>
              <span>{releaseYear}</span>
              <span>•</span>
              <span>{runtime}</span>
              <span>•</span>
              <span>{movie.spoken_languages?.[0]?.english_name ?? "N/A"}</span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="text-xs font-medium px-3 py-1 rounded-full bg-[#1a1a2e] border border-white/10 text-[#a0a0b0]"
                >
                  {g.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            <div>
              <h2 className="text-sm font-semibold text-white uppercase tracking-widest mb-2">
                Overview
              </h2>
              <p className="text-[#a0a0b0] leading-relaxed text-sm">
                {movie.overview || "No overview available."}
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              <Stat label="Status" value={movie.status} />
              <Stat
                label="Budget"
                value={
                  movie.budget
                    ? `$${(movie.budget / 1_000_000).toFixed(1)}M`
                    : "N/A"
                }
              />
              <Stat
                label="Revenue"
                value={
                  movie.revenue
                    ? `$${(movie.revenue / 1_000_000).toFixed(1)}M`
                    : "N/A"
                }
              />
              <Stat label="Votes" value={movie.vote_count.toLocaleString()} />
            </div>
          </div>
        </div>

        {/* Cast */}
        {topCast.length > 0 && (
          <section aria-label="Top cast" className="pb-16">
            <h2 className="text-lg font-semibold text-white mb-4">Top Cast</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {topCast.map((member) => (
                <CastCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

// Co-located small subcomponent — only used here
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[#1a1a2e] rounded-xl p-3 border border-white/5">
      <p className="text-xs text-[#6b6b80] uppercase tracking-wide mb-1">
        {label}
      </p>
      <p className="text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
