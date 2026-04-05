const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie, onClick }) {
  return (
    <div
      className="card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick?.()}
    >
      {movie.poster_path ? (
        <img src={IMAGE_URL + movie.poster_path} alt={movie.title} />
      ) : (
        <div className="no-img">No Image</div>
      )}
      <div className="card-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.slice(0, 4) ?? "—"}</p>
      </div>
    </div>
  );
}

export default MovieCard;
