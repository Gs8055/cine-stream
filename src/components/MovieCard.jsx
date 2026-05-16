import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function MovieCard({ movie }) {
  const { toggleFavorite, isFavorite } =
    useContext(FavoritesContext);

  const favorite = isFavorite(movie.id);

  return (
    <div className="movie-card">
      <img
        loading="lazy"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>{movie.release_date?.split("-")[0]}</p>

        <p>⭐ {movie.vote_average.toFixed(1)}</p>

        <button
          className="favorite-btn"
          onClick={() => toggleFavorite(movie)}
        >
          {favorite ? "❤️ Remove" : "🤍 Favorite"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;