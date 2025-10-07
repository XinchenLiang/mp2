import React, { useState } from 'react';
import ListPage from './pages/ListPage';
import GalleryPage from './pages/GalleryPage';
import DetailPage from './pages/DetailPage';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState<'list' | 'gallery' | 'detail'>('list');
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  // 处理电影选择
  const handleMovieSelect = (movieId: number) => {
    setSelectedMovieId(movieId);
    setCurrentView('detail');
  };

  // 处理返回
  const handleBack = () => {
    setCurrentView('list');
  };

  return (
    <div>
      {/* 导航栏 - 只在列表和画廊页面显示 */}
      {(currentView === 'list' || currentView === 'gallery') && (
        <nav style={{
          padding: '10px 20px',
          backgroundColor: '#f8f9fa',
          borderBottom: '1px solid #dee2e6',
          display: 'flex',
          gap: '20px'
        }}>
          <button
            onClick={() => setCurrentView('list')}
            style={{
              padding: '10px 20px',
              border: 'none',
              backgroundColor: currentView === 'list' ? '#007bff' : 'transparent',
              color: currentView === 'list' ? 'white' : '#007bff',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            List View
          </button>
          <button
            onClick={() => setCurrentView('gallery')}
            style={{
              padding: '10px 20px',
              border: 'none',
              backgroundColor: currentView === 'gallery' ? '#007bff' : 'transparent',
              color: currentView === 'gallery' ? 'white' : '#007bff',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Gallery View
          </button>
        </nav>
      )}

      {/* 详情页面显示返回按钮 */}
      {currentView === 'detail' && (
        <nav style={{
          padding: '10px 20px',
          backgroundColor: '#f8f9fa',
          borderBottom: '1px solid #dee2e6'
        }}>
          <button
            onClick={handleBack}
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
        </nav>
      )}

      {/* 内容区域 */}
      <div>
        {currentView === 'list' && <ListPage onMovieSelect={handleMovieSelect} />}
        {currentView === 'gallery' && <GalleryPage onMovieSelect={handleMovieSelect} />}
        {currentView === 'detail' && selectedMovieId && (
          <DetailPage movieId={selectedMovieId} onBack={handleBack} />
        )}
      </div>
    </div>
  );
}

export default App;