import {
  getMovies,
  getGenres,
  getMovieById,
  getMovieCredits,
} from "@/lib/tmdb";

export async function GET() {
  try {
    const [movies, genres, movie, credits] = await Promise.all([
      getMovies({ page: 1 }),
      getGenres(),
      getMovieById(27205), // Inception — reliable test case
      getMovieCredits(27205),
    ]);

    return Response.json({
      movies: {
        total_results: movies.total_results,
        total_pages: movies.total_pages,
        first_result: movies.results[0], // just the first so it's readable
      },
      genres: genres.genres,
      movie_detail: movie,
      top_cast: credits.cast.slice(0, 3), // first 3 cast members
    });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    );
  }
}
