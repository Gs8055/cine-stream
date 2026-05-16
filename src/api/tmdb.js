import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

export const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const fetchPopularMovies = async (page = 1) => {
  const response = await tmdb.get("/movie/popular", {
    params: { page },
  });

  return response.data;
};

export const searchMovies = async (query, page = 1) => {
  const response = await tmdb.get("/search/movie", {
    params: {
      query,
      page,
    },
  });

  return response.data;
};