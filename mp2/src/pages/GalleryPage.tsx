import React from 'react';
import { mockMovies } from '../data/mockMovies';
import { getPlaceholderImage } from '../services/tmdbApi';

interface GalleryPageProps {
  onMovieSelect: (movieId: number) => void;
}

const GalleryPage: React.FC<GalleryPageProps> = ({ onMovieSelect }) => {
  // 直接使用模拟数据，简化版本
  const movies = mockMovies;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Movie Gallery</h1>
      <p>Total movies: {movies.length}</p>

      {/* 电影海报网格 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px'
      }}>
        {movies.map(movie => (
          <div
            key={movie.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: 'white',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onClick={() => onMovieSelect(movie.id)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <div
              style={{
                height: '300px',
                background: `url(${getPlaceholderImage(movie.title)}) center/cover no-repeat`,
                backgroundColor: '#f0f0f0'
              }}
            />
            <div style={{ padding: '10px' }}>
              <h4 style={{ margin: '0 0 5px 0' }}>{movie.title}</h4>
              <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
                {movie.release_date.split('-')[0]} • ⭐{movie.vote_average}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;