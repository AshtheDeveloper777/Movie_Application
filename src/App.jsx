import { useState, useEffect, useCallback } from "react";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";
import "./App.css";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchJson = useCallback(async (url) => {
    const res = await fetch(url);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data.status_message || res.statusText || "Request failed";
      throw new Error(msg);
    }
    return data;
  }, []);

  const fetchTrending = useCallback(async () => {
    if (!API_KEY) {
      setError("Missing VITE_TMDB_API_KEY. Add it to a .env file in the project root.");
      setMovies([]);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const data = await fetchJson(
        `${BASE_URL}/trending/movie/day?api_key=${API_KEY}`
      );
      setMovies(data.results || []);
    } catch (e) {
      setError(e.message || "Could not load trending movies.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [fetchJson]);

  useEffect(() => {
    fetchTrending();
  }, [fetchTrending]);

  const closeModal = useCallback(() => setSelectedMovie(null), []);

  const searchMovies = async () => {
    if (!search.trim()) return;
    if (!API_KEY) {
      setError("Missing VITE_TMDB_API_KEY. Add it to a .env file in the project root.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const q = encodeURIComponent(search.trim());
      const data = await fetchJson(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${q}`
      );
      setMovies(data.results || []);
    } catch (e) {
      setError(e.message || "Search failed.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>🎬 Movie Explorer</h1>

      <div className="search">
        <input
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchMovies()}
          aria-label="Search movies"
        />
        <button type="button" onClick={searchMovies}>
          Search
        </button>
        <button type="button" className="btn-secondary" onClick={fetchTrending}>
          Trending
        </button>
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="grid">
          {movies.length === 0 && !error && API_KEY ? (
            <p className="empty">No movies to show.</p>
          ) : null}
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onClick={() => setSelectedMovie(movie)}
            />
          ))}
        </div>
      )}

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;
