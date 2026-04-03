import type {
  TMDBMovieListResponse,
  TMDBMovie,
  TMDBMovieDetail,
  TMDBCreditsResponse,
  TMDBGenreListResponse,
} from "@/types/tmdb";

const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";
const ACCESS_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN;

export const getImageUrl = (
  path: string | null,
  size = "w500",
): string | null => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string | number | undefined> = {},
  cacheOption: RequestInit["cache"] | { next: { revalidate: number } } = {
    next: { revalidate: 3600 },
  },
): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);

  // Append query params, skipping undefined values
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) url.searchParams.append(key, String(value));
  });

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    ...(typeof cacheOption === "string" ? { cache: cacheOption } : cacheOption),
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

// --- Listing & Discovery ---

export async function getMovies({
  page = 1,
  genre,
  year,
  sort = "popularity.desc",
}: {
  page?: number;
  genre?: number;
  year?: number;
  sort?: string;
}): Promise<TMDBMovieListResponse> {
  return tmdbFetch<TMDBMovieListResponse>(
    "/discover/movie",
    {
      page,
      with_genres: genre,
      primary_release_year: year,
      sort_by: sort,
    },
    { next: { revalidate: 3600 } }, // cache for 1 hour — popularity changes but not constantly
  );
}

export async function searchMovies({
  query,
  page = 1,
}: {
  query: string;
  page?: number;
}): Promise<TMDBMovieListResponse> {
  return tmdbFetch<TMDBMovieListResponse>(
    "/search/movie",
    { query, page },
    "no-store", // user-specific search — always fresh
  );
}

// --- Detail Page ---

export async function getMovieById(id: number): Promise<TMDBMovieDetail> {
  return tmdbFetch<TMDBMovieDetail>(
    `/movie/${id}`,
    {},
    { next: { revalidate: 86400 } }, // cache for 24 hours — details rarely change
  );
}

export async function getMovieCredits(
  id: number,
): Promise<TMDBCreditsResponse> {
  return tmdbFetch<TMDBCreditsResponse>(
    `/movie/${id}/credits`,
    {},
    { next: { revalidate: 86400 } },
  );
}

// --- Filters ---

export async function getGenres(): Promise<TMDBGenreListResponse> {
  return tmdbFetch<TMDBGenreListResponse>(
    "/genre/movie/list",
    {},
    "force-cache", // genres never change — cache indefinitely
  );
}
