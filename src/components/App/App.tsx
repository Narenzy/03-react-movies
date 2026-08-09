import { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieServices";
import toast, { Toaster } from "react-hot-toast";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearch = async (query: string): Promise<void> => {
    setError(false);
    setMovies([]);
    try {
      setLoading(true);
      const newMovies = await fetchMovies(query);
      if (newMovies.length === 0) {
        toast.error("No movies found for your request.");
        return;
      }
      setMovies(newMovies);
    } catch {
      toast.error("Something went wrong. Please try again.");
      setError(true);
    } finally {
      setLoading(false);
    }
  };
  const handleSelect = (movie: Movie): void => {
    setSelectedMovie(movie);
  };
  const handleCloceModal = (): void => {
    setSelectedMovie(null);
  };
  return (
    <>
      <SearchBar onSubmit={handleSearch} />
      <Toaster />
      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage />
      ) : (
        movies.length > 0 && (
          <MovieGrid movies={movies} onSelect={handleSelect} />
        )
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloceModal} />
      )}
    </>
  );
}
