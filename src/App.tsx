import React, { useState } from 'react';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  const retry = () => {
    setHasError(false);
    setIsLoading(true);
    // Force reload the iframe
    const iframe = document.getElementById('appFrame') as HTMLIFrameElement;
    if (iframe) {
      iframe.src = iframe.src;
    }
  };

  return (
    <div className="App">
      <div className="content">
        {isLoading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading your app...</p>
          </div>
        )}
        
        {hasError && (
          <div className="error">
            <h3>Connection Error</h3>
            <p>Unable to connect to the app. Please check your internet connection.</p>
            <button className="retry-btn" onClick={retry}>Retry</button>
          </div>
        )}
        
        <iframe
          id="appFrame"
          src="http://192.168.0.108:3001"
          onLoad={handleLoad}
          onError={handleError}
          style={{ display: isLoading || hasError ? 'none' : 'block' }}
          title="Transplant Organiser App"
        />
      </div>
    </div>
  );
}

export default App;