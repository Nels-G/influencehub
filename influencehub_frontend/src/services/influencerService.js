// src/services/influencerService.js
import api from './api';

export const influencerService = {
  // Créer un nouvel influenceur - URL modifiée
  createInfluencer: async (influencerData) => {
    try {
      const response = await api.post('/influencers/create/', influencerData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Récupérer tous les influenceurs
  getAllInfluencers: async (params = {}) => {
    try {
      const response = await api.get('/influencers/', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Récupérer un influenceur par ID
  getInfluencerById: async (id) => {
    try {
      const response = await api.get(`/influencers/${id}/`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Mettre à jour un influenceur (nécessiterait une vue UPDATE)
  updateInfluencer: async (id, influencerData) => {
    try {
      const response = await api.put(`/influencers/${id}/`, influencerData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Supprimer un influenceur (nécessiterait une vue DELETE)
  deleteInfluencer: async (id) => {
    try {
      const response = await api.delete(`/influencers/${id}/`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Récupérer les statistiques
  getStats: async () => {
    try {
      const response = await api.get('/stats/');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Méthodes utilitaires pour les filtres
  getInfluencersByCountry: async (country) => {
    return await influencerService.getAllInfluencers({ country });
  },

  getApprovedInfluencers: async () => {
    return await influencerService.getAllInfluencers({ is_approved: 'true' });
  }
};

export default influencerService;