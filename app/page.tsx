import { getMovies, searchMovies } from "@/lib/tmdb";
import MovieGrid from "@/components/MovieGrid";
import EmptyState from "@/components/EmptyState";
import PaginationWrapper from "@/components/pagination/PaginationWrapper";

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

  const data = query
    ? await searchMovies({ query, page })
    : await getMovies({ page, genre, year, sort });

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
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
