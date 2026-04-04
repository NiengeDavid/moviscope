import { getMovies, searchMovies, getGenres } from "@/lib/tmdb";
import MovieGrid from "@/components/MovieGrid";
import EmptyState from "@/components/EmptyState";
import PaginationWrapper from "@/components/pagination/PaginationWrapper";
import FilterBarWrapper from "@/components/FilterBar/FilterBarWrapper";

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;

  const query = params.search as string | undefined;
  const genre = params.genre ? Number(params.genre) : undefined;
  const year = params.year ? Number(params.year) : undefined;
  const sort = params.sort as string | undefined;
  const page = params.page ? Number(params.page) : 1;

  // Fetch genres and movies in parallel
  const [data, { genres }] = await Promise.all([
    query
      ? searchMovies({ query, page })
      : getMovies({ page, genre, year, sort }),
    getGenres(),
  ]);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <FilterBarWrapper genres={genres} />

      <section aria-label="Movie listings">
        {data.results.length === 0 ? (
          <EmptyState query={query} />
        ) : (
          <>
            <MovieGrid movies={data.results} />
            <PaginationWrapper
              currentPage={page}
              totalPages={data.total_pages}
            />
          </>
        )}
      </section>
    </main>
  );
}
