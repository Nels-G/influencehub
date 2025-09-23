import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CallToActionSection.css';

const CallToActionSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.querySelector('.CallToActionSection-container');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleButtonClick = () => {
    navigate('/soumettre-profil');
  };

  return (
    <section className="CallToActionSection-section">
      <div className={`CallToActionSection-container ${isVisible ? 'CallToActionSection-visible' : ''}`}>
        
        {/* Icône d'alerte/réveil */}
        <div className="CallToActionSection-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6.9L3.44 8.21a2 2 0 0 0-.88 2.67l2.48 5.73a2 2 0 0 0 2.67.88L8 16.9"/>
            <path d="M16 6.9l2.56 1.31a2 2 0 0 1 .88 2.67l-2.48 5.73a2 2 0 0 1-2.67.88L14 16.9"/>
            <circle cx="12" cy="12" r="6"/>
            <path d="M12 8v4l3 3"/>
          </svg>
        </div>

        {/* Message principal */}
        <div className="CallToActionSection-content">
          <h2 className="CallToActionSection-title">
            Ne laissez pas vos 10 000 abonnés dormir,
            <span className="CallToActionSection-highlight"> commencez à en vivre dès aujourd'hui !</span>
          </h2>
          
          {/* Bouton CTA */}
          <button className="CallToActionSection-button" onClick={handleButtonClick}>
            <span className="CallToActionSection-button-text">Soumettre mon profil maintenant</span>
            <div className="CallToActionSection-button-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14"/>
                <path d="m12 5 7 7-7 7"/>
              </svg>
            </div>
          </button>
        </div>

        {/* Éléments décoratifs */}
        <div className="CallToActionSection-decorative">
          <div className="CallToActionSection-circle CallToActionSection-circle-1"></div>
          <div className="CallToActionSection-circle CallToActionSection-circle-2"></div>
          <div className="CallToActionSection-circle CallToActionSection-circle-3"></div>
        </div>

      </div>
    </section>
  );
};

export default CallToActionSection;