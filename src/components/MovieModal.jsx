import { useEffect } from "react";

const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

function MovieModal({ movie, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose} role="presentation">
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button type="button" className="close" onClick={onClose} aria-label="Close">
          ✖
        </button>

        {movie.poster_path ? (
          <img src={IMAGE_URL + movie.poster_path} alt="" />
        ) : (
          <div className="no-img modal-no-img">No poster</div>
        )}

        <h2 id="modal-title">{movie.title}</h2>
        <p>
          <b>Rating:</b> ⭐ {movie.vote_average?.toFixed(1) ?? "—"}
        </p>
        <p>{movie.overview || "No overview available."}</p>
      </div>
    </div>
  );
}

export default MovieModal;
