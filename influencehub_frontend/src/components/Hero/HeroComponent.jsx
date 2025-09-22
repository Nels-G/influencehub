import React, { useEffect, useState } from 'react';
import './HeroComponent.css';

const HeroComponent = ({ onDiscoverClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleDiscoverClick = () => {
    if (onDiscoverClick) {
      onDiscoverClick();
    }
  };

  return (
    <section className="HeroComponent-hero">
      {/* Animated Background Elements */}
      <div className="HeroComponent-background">
        <div className="HeroComponent-gradient-orb HeroComponent-orb-1"></div>
        <div className="HeroComponent-gradient-orb HeroComponent-orb-2"></div>
        <div className="HeroComponent-gradient-orb HeroComponent-orb-3"></div>
        
        {/* Floating Icons */}
        <div className="HeroComponent-floating-icons">
          <svg className="HeroComponent-icon HeroComponent-icon-1" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
          </svg>
          <svg className="HeroComponent-icon HeroComponent-icon-2" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L15.09 8.26L22 9L15.09 9.74L12 16L8.91 9.74L2 9L8.91 8.26L12 2Z" fill="currentColor"/>
          </svg>
          <svg className="HeroComponent-icon HeroComponent-icon-3" viewBox="0 0 24 24" fill="none">
            <path d="M9 11H15L13 16H11L9 11ZM12 2C13.1 2 14 2.9 14 4S13.1 6 12 6 10 5.1 10 4 10.9 2 12 2Z" fill="currentColor"/>
          </svg>
          <svg className="HeroComponent-icon HeroComponent-icon-4" viewBox="0 0 24 24" fill="none">
            <path d="M16 6L18.29 8.29L22.5 4.08L21.08 2.66L18.29 5.45L17.71 4.87L16 6ZM12 8C8.69 8 6 10.69 6 14S8.69 20 12 20 18 17.31 18 14 15.31 8 12 8Z" fill="currentColor"/>
          </svg>
          <svg className="HeroComponent-icon HeroComponent-icon-5" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z" fill="currentColor"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="HeroComponent-container">
        <div className={`HeroComponent-content ${isVisible ? 'HeroComponent-visible' : ''}`}>
          <div className="HeroComponent-badge">
            <svg className="HeroComponent-badge-icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
            </svg>
            <span>Influenceurs Premium</span>
          </div>
          
          <h1 className="HeroComponent-title">
            Vous êtes influenceur avec
            <br /><span className="HeroComponent-highlight"> +10 000 abonnés</span> ?
          </h1>
          
          <p className="HeroComponent-subtitle">
            C'est le moment de transformer votre audience en revenus !
          </p>
          
          <div className="HeroComponent-cta-wrapper">
            <button className="HeroComponent-cta-button" onClick={handleDiscoverClick}>
              <span className="HeroComponent-button-content">
                <svg className="HeroComponent-button-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M13 3C13 2.45 12.55 2 12 2S11 2.45 11 3V11H3C2.45 11 2 11.45 2 12S2.45 13 3 13H11V21C11 21.55 11.45 22 12 22S13 21.55 13 21V13H21C21.55 13 22 12.55 22 12S21.55 11 21 11H13V3Z" fill="currentColor"/>
                </svg>
                Découvrir
              </span>
              <div className="HeroComponent-button-bg"></div>
            </button>
          </div>
          
          {/* Stats Cards */}
          <div className="HeroComponent-stats">
            <div className="HeroComponent-stat-card">
              <div className="HeroComponent-stat-number">1000+</div>
              <div className="HeroComponent-stat-label">Influenceurs actifs</div>
            </div>
            <div className="HeroComponent-stat-card">
              <div className="HeroComponent-stat-number">2.5M+</div>
              <div className="HeroComponent-stat-label">Revenus générés (FCFA)</div>
            </div>
            <div className="HeroComponent-stat-card">
              <div className="HeroComponent-stat-number">50+</div>
              <div className="HeroComponent-stat-label">Marques partenaires</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="HeroComponent-decoration">
        <div className="HeroComponent-grid-pattern"></div>
      </div>
    </section>
  );
};

export default HeroComponent;