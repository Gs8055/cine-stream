import { createContext, useEffect, useState } from "react";

export const FavoritesContext = createContext();

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");

    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add / Remove favorite
  const toggleFavorite = (movie) => {
    const exists = favorites.find((item) => item.id === movie.id);

    if (exists) {
      setFavorites((prev) =>
        prev.filter((item) => item.id !== movie.id)
      );
    } else {
      setFavorites((prev) => [...prev, movie]);
    }
  };

  // Check if favorite
  const isFavorite = (id) => {
    return favorites.some((movie) => movie.id === id);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesProvider;