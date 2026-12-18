export default function MovieCard({ movie, onSelect }) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <button className="movie-card" onClick={() => onSelect(movie.imdbID)}>
      {hasPoster ? (
        <img src={movie.Poster} alt={`${movie.Title} poster`} loading="lazy" />
      ) : (
        <div className="no-poster">No poster</div>
      )}
      <div className="movie-card-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </button>
  );
}
