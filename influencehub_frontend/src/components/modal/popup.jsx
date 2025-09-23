import React, { useEffect } from 'react';
import './popup.css';

const Popup = ({ type, message, isVisible, onClose, duration = 4000 }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      default:
        return 'ℹ';
    }
  };

  return (
    <div className={`popup-overlay ${isVisible ? 'popup-visible' : ''}`}>
      <div className={`popup-container popup-${type}`}>
        <div className="popup-content">
          <div className="popup-icon">{getIcon()}</div>
          <div className="popup-message">{message}</div>
          <button className="popup-close" onClick={onClose}>×</button>
        </div>
        <div className="popup-progress">
          <div className="popup-progress-bar"></div>
        </div>
      </div>
    </div>
  );
};

export default Popup;