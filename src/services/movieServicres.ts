import axios from "axios";
import type { Movie } from "../types/movie";

interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_result: number;
}

const API_URL = "https://api.themoviedb.org/3/search/movie";
const API_TOKEN = import.meta.env.VITE_API_KEY;

export async function fetchMovies(
  query: string,
  page: number = 1,
): Promise<Movie[]> {
  const response = await axios.get<MovieResponse>(API_URL, {
    params: {
      query,
      page,
      include_adults: false,
      language: "en-US",
    },
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
    },
  });
  return response.data.results;
}
