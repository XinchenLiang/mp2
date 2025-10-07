import React from 'react';
import { mockMovies } from '../data/mockMovies';

interface ListPageProps {
  onMovieSelect: (movieId: number) => void;
}

const ListPage: React.FC<ListPageProps> = ({ onMovieSelect }) => {
  // 直接使用模拟数据，简化版本
  const movies = mockMovies;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Popular Movies (Demo Mode)</h1>
      <p style={{ color: 'orange' }}>Using demo data - TMDB API unavailable</p>
      
      <p>Total movies: {movies.length}</p>
      
      <div>
        {movies.map(movie => (
          <div 
            key={movie.id} 
            style={{ 
              margin: '10px 0', 
              padding: '15px', 
              border: '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: 'white',
              cursor: 'pointer'
            }}
            onClick={() => onMovieSelect(movie.id)}
          >
            <h3>{movie.title}</h3>
            <p><strong>Release Date:</strong> {movie.release_date}</p>
            <p><strong>Rating:</strong> {movie.vote_average}/10</p>
            <p><strong>Votes:</strong> {movie.vote_count.toLocaleString()}</p>
            <p>{movie.overview}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListPage;