import axios from 'axios';
import type { Movie } from '../types/movie';

interface MoviesHttpResponse {
  results: Movie[];
}

const BASE_URL = 'https://api.themoviedb.org/3/search/movie';

export const fetchMovies = async (
  query: string,
  signal?: AbortSignal,
): Promise<Movie[]> => {
  const response = await axios.get<MoviesHttpResponse>(BASE_URL, {
    params: {
      query,
    },
    signal,
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  });

  return response.data.results;
};
