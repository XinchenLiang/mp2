import { tmdbApi } from './tmdbApi';

export const testTMDBAuth = async () => {
  try {
    console.log('Testing TMDB Authentication...');
    console.log('API Key:', process.env.REACT_APP_TMDB_API_KEY);
    
    const response = await tmdbApi.getPopularMovies(1);
    console.log('✅ Authentication Successful!');
    console.log('First movie:', response.data.results[0]?.title);
    return true;
  } catch (error: any) {
    console.error('❌ Authentication Failed:');
    console.error('Status:', error.response?.status);
    console.error('Message:', error.response?.data?.status_message);
    console.error('Full error:', error);
    return false;
  }
};