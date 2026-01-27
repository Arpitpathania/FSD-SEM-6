import React, { useState } from 'react';
import './App.css';

function App() {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <div className="app-container">
      <div className="image-wrapper">
        <h1 className="image-title">Mountain Landscape</h1>
        
        <div className="image-container">
          {!imageLoaded && (
            <div className="loading-message">
              <div className="spinner"></div>
              <p>Please wait its loading...</p>
            </div>
          )}
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
            alt="Mountain landscape"
            loading="lazy"
            onLoad={handleImageLoad}
            className={`lazy-image ${imageLoaded ? 'loaded' : ''}`}
          />
        </div>
      </div>
    </div>
  );
}

export default App;