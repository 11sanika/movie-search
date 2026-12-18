import { useState, useEffect } from "react";
import { searchMovies } from "./api/omdb.js";
import useLocalStorage from "./hooks/useLocalStorage.js";
import SearchBar from "./components/SearchBar.jsx";
import MovieList from "./components/MovieList.jsx";
import MovieModal from "./components/MovieModal.jsx";
import Spinner from "./components/Spinner.jsx";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  // These two are saved in localStorage so they survive a page refresh
  const [history, setHistory] = useLocalStorage("search-history", []);
  const [theme, setTheme] = useLocalStorage("theme", "light");

  // Apply the theme to the whole page
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  async function handleSearch(title) {
    const text = title.trim();
    if (!text) return;

    setLoading(true);
    setError("");
    setQuery(text);

    try {
      const result = await searchMovies(text, 1);
      setMovies(result.movies);
      setTotal(result.total);
      setPage(1);

      // Keep the 5 most recent searches, newest first, no duplicates
      setHistory((prev) =>
        [text, ...prev.filter((h) => h.toLowerCase() !== text.toLowerCase())].slice(0, 5)
      );
    } catch (err) {
      setMovies([]);
      setTotal(0);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLoadMore() {
    const nextPage = page + 1;
    setLoading(true);
    setError("");

    try {
      const result = await searchMovies(query, nextPage);
      setMovies((prev) => [...prev, ...result.movies]);
      setPage(nextPage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const hasMore = movies.length > 0 && movies.length < total;

  return (
    <div className="app">
      <header className="header">
        <h1>🎬 Movie Search</h1>
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </header>

      <SearchBar onSearch={handleSearch} disabled={loading} />

      {history.length > 0 && (
        <div className="history">
          <span>Recent:</span>
          {history.map((item) => (
            <button key={item} className="chip" onClick={() => handleSearch(item)}>
              {item}
            </button>
          ))}
          <button className="chip clear" onClick={() => setHistory([])}>
            Clear
          </button>
        </div>
      )}

      {error && <p className="message error">{error}</p>}

      {!loading && !error && movies.length === 0 && (
        <p className="message">Search for a movie to get started.</p>
      )}

      {movies.length > 0 && (
        <p className="message">
          Showing {movies.length} of {total} results for “{query}”
        </p>
      )}

      <MovieList movies={movies} onSelect={setSelectedId} />

      {loading && <Spinner />}

      {hasMore && !loading && (
        <button className="load-more" onClick={handleLoadMore}>
          Load more
        </button>
      )}

      {selectedId && (
        <MovieModal imdbID={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}
