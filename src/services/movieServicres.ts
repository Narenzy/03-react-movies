import axios from "axios";
import type { Movie } from "../types/movies";

interface MovieResponse {
  page: number;
  resalts: Movie[];
  total_pages: number;
  total_results: number;
}
