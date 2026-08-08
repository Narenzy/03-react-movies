import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieServices";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);

  const handleSearch = async (query: string): Promise<void> => {
    setMovies([]);
    try {
      const newMovies = await fetchMovies(query);
      if (newMovies.length === 0) {
        toast.error("No movies found for your request.");
        return;
      }
      setMovies(newMovies);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };
  const handleSelect = (movie: Movie): void => {
    console.log(movie);
  };
  return (
    <>
      <SearchBar onSubmit={handleSearch} />
      <Toaster />
      {movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={handleSelect} />
      )}
    </>
  );
}
