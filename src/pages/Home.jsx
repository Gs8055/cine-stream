import { useEffect, useState, useCallback } from "react";

import { fetchPopularMovies, searchMovies } from "../api/tmdb";

import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

import useDebounce from "../hooks/useDebounce";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

function Home() {
  // =========================
  // STATES
  // =========================

  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);

  const [hasMore, setHasMore] = useState(true);

  // Debounced search value
  const debouncedQuery = useDebounce(query, 500);

  // =========================
  // FETCH MOVIES
  // =========================

  const loadMovies = useCallback(async () => {
    try {
      setLoading(true);

      let data;

      // SEARCH MODE
      if (debouncedQuery.trim()) {
        data = await searchMovies(debouncedQuery, page);
      }

      // POPULAR MOVIES MODE
      else {
        data = await fetchPopularMovies(page);
      }

      // Append new movies
      setMovies((prev) => [...prev, ...data.results]);

      // Stop infinite scroll if no more pages
      if (page >= data.total_pages) {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQuery]);

  // =========================
  // INITIAL + PAGE FETCH
  // =========================

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  // =========================
  // RESET WHEN SEARCH CHANGES
  // =========================

  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
  }, [debouncedQuery]);

  // =========================
  // LOAD MORE
  // =========================

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  }, [loading, hasMore]);

  // Infinite Scroll Hook
  const lastElementRef = useInfiniteScroll(loadMore);

  // =========================
  // RENDER
  // =========================

  return (
    <div className="home">
      <h1 className="page-title">CineStream</h1>

      {/* SEARCH */}
      <SearchBar value={query} onChange={setQuery} />

      {/* MOVIES GRID */}
      <div className="movie-grid">
        {movies.map((movie, index) => {
          const isLastMovie = index === movies.length - 1;

          if (isLastMovie) {
            return (
              <div ref={lastElementRef} key={movie.id}>
                <MovieCard movie={movie} />
              </div>
            );
          }

          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>

      {/* LOADING */}
      {loading && <p className="status-text">Loading movies...</p>}

      {/* EMPTY STATE */}
      {!loading && movies.length === 0 && (
        <p className="status-text">No movies found.</p>
      )}
    </div>
  );
}

export default Home;