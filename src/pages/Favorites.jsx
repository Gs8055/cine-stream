import { useContext } from "react";

import { FavoritesContext } from "../context/FavoritesContext";

import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="home">
      <h1 className="page-title">My Favorites</h1>

      {favorites.length === 0 ? (
        <p className="status-text">
          No favorite movies yet.
        </p>
      ) : (
        <div className="movie-grid">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;