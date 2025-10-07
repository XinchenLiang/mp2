import axios from 'axios';
import { MovieListResponse, MovieDetails, Genre } from '../types/tmdb';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

// 使用最简单的配置
const api = axios.create({
  baseURL: API_BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const tmdbApi = {
  getPopularMovies: (page: number = 1) => 
    api.get<MovieListResponse>(`/movie/popular?page=${page}`),
  
  searchMovies: (query: string, page: number = 1) => 
    api.get<MovieListResponse>(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`),
  
  getMovieDetails: (id: number) => 
    api.get<MovieDetails>(`/movie/${id}`),
  
  getGenres: () => 
    api.get<{ genres: Genre[] }>('/genre/movie/list'),
};

// 图片URL辅助函数
export const getImageUrl = (path: string | null, size: string = 'w500'): string => {
  if (!path) return '/placeholder-movie.png';
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
// 占位图片函数
export const getPlaceholderImage = (title: string): string => {
  return `https://via.placeholder.com/300x450/007bff/ffffff?text=${encodeURIComponent(title.substring(0, 15))}`;
};