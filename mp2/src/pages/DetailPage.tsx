import React from 'react';
import { mockMovies } from '../data/mockMovies';
import { getPlaceholderImage } from '../services/tmdbApi';

interface DetailPageProps {
  movieId: number;
  onBack: () => void;
}

const DetailPage: React.FC<DetailPageProps> = ({ movieId, onBack }) => {
  const movie = mockMovies.find(m => m.id === movieId);

  if (!movie) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Movie Not Found</h1>
        <button onClick={onBack}>Back to List</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '30px', marginBottom: '30px' }}>
        <div style={{ flex: '0 0 300px' }}>
          <div
            style={{
              width: '100%',
              height: '450px',
              background: `url(${getPlaceholderImage(movie.title)}) center/cover no-repeat`,
              borderRadius: '8px'
            }}
          />
        </div>
        
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: '0 0 10px 0' }}>{movie.title}</h1>
          <p style={{ color: '#666', fontSize: '18px', margin: '0 0 20px 0' }}>
            {movie.release_date} • ⭐ {movie.vote_average}/10 ({movie.vote_count.toLocaleString()} votes)
          </p>
          
          <div style={{ marginBottom: '20px' }}>
            <h3>Overview</h3>
            <p style={{ lineHeight: '1.6' }}>{movie.overview}</p>
          </div>
          
          <div style={{ display: 'flex', gap: '20px' }}>
            <div>
              <h4>Language</h4>
              <p>{movie.original_language.toUpperCase()}</p>
            </div>
            <div>
              <h4>Popularity</h4>
              <p>{movie.popularity}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 导航按钮 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
        <button
          onClick={onBack}
          style={{
            padding: '10px 20px',
            border: 'none',
            backgroundColor: '#6c757d',
            color: 'white',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          ← Back to List
        </button>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => {
              const currentIndex = mockMovies.findIndex(m => m.id === movieId);
              const prevMovie = mockMovies[currentIndex - 1];
              if (prevMovie) {
                // 这里需要更新选中的电影ID
                // 在实际应用中，这里会调用 onMovieSelect(prevMovie.id)
              }
            }}
            style={{
              padding: '10px 20px',
              border: '1px solid #007bff',
              backgroundColor: 'transparent',
              color: '#007bff',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            ← Previous
          </button>
          <button
            onClick={() => {
              const currentIndex = mockMovies.findIndex(m => m.id === movieId);
              const nextMovie = mockMovies[currentIndex + 1];
              if (nextMovie) {
                // 这里需要更新选中的电影ID
              }
            }}
            style={{
              padding: '10px 20px',
              border: '1px solid #007bff',
              backgroundColor: 'transparent',
              color: '#007bff',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;