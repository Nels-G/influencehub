import React from 'react';
import './HeaderComponent.css';

const HeaderComponent = () => {
  const handleDiscoverClick = () => {
    console.log('Bouton Découvrir cliqué');
    // Ajoutez ici votre logique de navigation
  };

  return (
    <header className="HeaderComponent-header">
      <div className="HeaderComponent-container">
        <div className="HeaderComponent-logo">
          <img 
            src="/InfluenceHub.png" 
            alt="InfluenceHub Logo" 
            className="HeaderComponent-logo-img"
          />
        </div>
        
        <nav className="HeaderComponent-nav">
          <button 
            className="HeaderComponent-discover-btn"
            onClick={handleDiscoverClick}
            type="button"
          >
            Découvrir
          </button>
        </nav>
      </div>
    </header>
  );
};

export default HeaderComponent;