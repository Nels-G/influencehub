import React, { useState, useEffect } from 'react';
import './StatAdminComponent.css';
import influencerService from '../../../services/influencerService';

const StatAdminComponent = () => {
  // État pour les statistiques
  const [stats, setStats] = useState({
    totalInfluenceurs: 0,
    totalUtilisateurs: 0,
    totalContrats: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger les statistiques au montage du composant
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await influencerService.getStats();
        
        setStats({
          totalInfluenceurs: data.total_influencers || 0,
          totalUtilisateurs: data.total_users || 0,
          totalContrats: data.total_contracts || 0
        });
        
      } catch (err) {
        console.error('Erreur lors du chargement des stats:', err);
        setError('Impossible de charger les statistiques');
        
        // Garder les valeurs par défaut en cas d'erreur
        setStats({
          totalInfluenceurs: 0,
          totalUtilisateurs: 0,
          totalContrats: 0
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Fonction pour actualiser les stats
  const refreshStats = async () => {
    try {
      setLoading(true);
      const data = await influencerService.getStats();
      
      setStats({
        totalInfluenceurs: data.total_influencers || 0,
        totalUtilisateurs: data.total_users || 0,
        totalContrats: data.total_contracts || 0
      });
      
      setError(null);
    } catch (err) {
      console.error('Erreur lors du rafraîchissement:', err);
      setError('Erreur lors du rafraîchissement');
    } finally {
      setLoading(false);
    }
  };

  // Formater les nombres avec séparateurs
  const formatNumber = (num) => {
    return num.toLocaleString('fr-FR');
  };

  return (
    <div className="StatAdminComponent-container">
      <div className="StatAdminComponent-stats-section">
        <div className="StatAdminComponent-header">
          <h2>Statistiques</h2>
          <button 
            onClick={refreshStats} 
            disabled={loading}
            className="StatAdminComponent-refresh-btn"
          >
            {loading ? 'Chargement...' : 'Actualiser'}
          </button>
        </div>

        {/* Affichage d'erreur */}
        {error && (
          <div className="StatAdminComponent-error">
            {error}
          </div>
        )}

        <div className="StatAdminComponent-stats-grid">
          <div className="StatAdminComponent-stat-card primary">
            <div className="StatAdminComponent-stat-content">
              <div className="StatAdminComponent-stat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 7C16 8.66 14.66 10 13 10C11.34 10 10 8.66 10 7C10 5.34 11.34 4 13 4C14.66 4 16 5.34 16 7ZM8 7C8 8.66 6.66 10 5 10C3.34 10 2 8.66 2 7C2 5.34 3.34 4 5 4C6.66 4 8 5.34 8 7ZM16 17C16 18.66 14.66 20 13 20C11.34 20 10 18.66 10 17C10 15.34 11.34 14 13 14C14.66 14 16 15.34 16 17ZM8 17C8 18.66 6.66 20 5 20C3.34 20 2 18.66 2 17C2 15.34 3.34 14 5 14C6.66 14 8 15.34 8 17ZM22 17C22 18.66 20.66 20 19 20C17.34 20 16 18.66 16 17C16 15.34 17.34 14 19 14C20.66 14 22 15.34 22 17ZM22 7C22 8.66 20.66 10 19 10C17.34 10 16 8.66 16 7C16 5.34 17.34 4 19 4C20.66 4 22 5.34 22 7Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="StatAdminComponent-stat-info">
                <div className="StatAdminComponent-stat-number">
                  {loading ? '...' : formatNumber(stats.totalInfluenceurs)}
                </div>
                <div className="StatAdminComponent-stat-label">Influenceurs Total</div>
              </div>
            </div>
          </div>

          <div className="StatAdminComponent-stat-card secondary">
            <div className="StatAdminComponent-stat-content">
              <div className="StatAdminComponent-stat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 6C13.1 6 14 6.9 14 8C14 9.1 13.1 10 12 10C10.9 10 10 9.1 10 8C10 6.9 10.9 6 12 6Z" fill="currentColor"/>
                  <path d="M12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14ZM18 18H6C6.22 16.81 9.31 16 12 16C14.69 16 17.78 16.81 18 18Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="StatAdminComponent-stat-info">
                <div className="StatAdminComponent-stat-number">
                  {loading ? '...' : formatNumber(stats.totalUtilisateurs)}
                </div>
                <div className="StatAdminComponent-stat-label">Utilisateurs Total</div>
              </div>
            </div>
          </div>

          <div className="StatAdminComponent-stat-card accent">
            <div className="StatAdminComponent-stat-content">
              <div className="StatAdminComponent-stat-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6H16V4C16 2.89 15.11 2 14 2H10C8.89 2 8 2.89 8 4V6H4C2.89 6 2.01 6.89 2.01 8L2 19C2 20.11 2.89 21 4 21H20C21.11 21 22 20.11 22 19V8C22 6.89 21.11 6 20 6ZM10 4H14V6H10V4ZM20 19H4V8H20V19Z" fill="currentColor"/>
                  <path d="M7 10H9V17H7V10ZM11 10H13V17H11V10ZM15 10H17V17H15V10Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="StatAdminComponent-stat-info">
                <div className="StatAdminComponent-stat-number">
                  {loading ? '...' : formatNumber(stats.totalContrats)}
                </div>
                <div className="StatAdminComponent-stat-label">Total Contrat</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatAdminComponent;