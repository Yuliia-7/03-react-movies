import type { Movie } from '@/types/movie';

type MoviesResponse = {
  results: Movie[];
}

const TMDB_BASE_URL = 'https://api.themoviedb.org/3/search/movie';

export async function fetchMovies(query: string): Promise<Movie[]> {
  const params = new URLSearchParams({
    query,
  });

  const response = await fetch(`${TMDB_BASE_URL}?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.status}`);
  }

  const data: MoviesResponse = await response.json();
  return data.results;
}