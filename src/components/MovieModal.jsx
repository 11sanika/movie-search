import { useState, useEffect } from "react";
import { getMovieDetails } from "../api/omdb.js";
import Spinner from "./Spinner.jsx";

export default function MovieModal({ imdbID, onClose }) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch full details whenever a different movie is selected
  useEffect(() => {
    let ignore = false; // avoids updating state if the modal was closed meanwhile
    setLoading(true);
    setError("");

    getMovieDetails(imdbID)
      .then((data) => {
        if (!ignore) setMovie(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [imdbID]);

  // Close the modal when Escape is pressed
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const hasPoster = movie && movie.Poster && movie.Poster !== "N/A";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        {loading && <Spinner />}
        {error && <p className="message error">{error}</p>}

        {movie && !loading && (
          <div className="modal-content">
            {hasPoster ? (
              <img src={movie.Poster} alt={`${movie.Title} poster`} />
            ) : (
              <div className="no-poster">No poster</div>
            )}
            <div className="modal-details">
              <h2>{movie.Title}</h2>
              <p className="meta">
                {movie.Year} • {movie.Runtime} • {movie.Genre}
              </p>
              <p className="rating">⭐ {movie.imdbRating} / 10 (IMDb)</p>
              <p>{movie.Plot}</p>
              <p>
                <strong>Director:</strong> {movie.Director}
              </p>
              <p>
                <strong>Cast:</strong> {movie.Actors}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
