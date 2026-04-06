import { useState, useEffect, useCallback } from "react";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";
import "./App.css";

const API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || import.meta.env.VITE_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const USE_PROXY = import.meta.env.PROD || import.meta.env.VITE_USE_PROXY === "true";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchJson = useCallback(async (endpoint, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    const directUrl = `${BASE_URL}${endpoint}${qs ? `?${qs}` : ""}`;
    const proxyUrl = `/api/tmdb?endpoint=${encodeURIComponent(endpoint)}${qs ? `&${qs}` : ""}`;

    const requestUrl = USE_PROXY ? proxyUrl : `${directUrl}${qs ? "&" : "?"}api_key=${API_KEY}`;
    const res = await fetch(requestUrl);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data.status_message || res.statusText || "Request failed";
      throw new Error(msg);
    }
    return data;
  }, []);

  const fetchTrending = useCallback(async () => {
    if (!USE_PROXY && !API_KEY) {
      setError(
        "Missing API key. Set VITE_TMDB_API_KEY (or VITE_API_KEY) in project env."
      );
      setMovies([]);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const data = await fetchJson("/trending/movie/day");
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
    if (!USE_PROXY && !API_KEY) {
      setError(
        "Missing API key. Set VITE_TMDB_API_KEY (or VITE_API_KEY) in project env."
      );
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const data = await fetchJson("/search/movie", { query: search.trim() });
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
