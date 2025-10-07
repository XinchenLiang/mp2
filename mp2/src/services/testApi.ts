import { tmdbApi } from './tmdbApi';

export const testApiConnection = async () => {
  try {
    console.log('Testing TMDB API connection...');
    const response = await tmdbApi.getPopularMovies(1);
    console.log('API Connection Successful!');
    console.log('First movie:', response.data.results[0]);
    return true;
  } catch (error) {
    console.error('API Connection Failed:', error);
    return false;
  }
};