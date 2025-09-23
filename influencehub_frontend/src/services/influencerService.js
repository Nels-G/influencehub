// src/services/influencerService.js
import api from './api';

export const influencerService = {
  // Créer un nouvel influenceur
  createInfluencer: async (influencerData) => {
    try {
      const response = await api.post('/influencers/', influencerData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Récupérer tous les influenceurs
  getAllInfluencers: async () => {
    try {
      const response = await api.get('/influencers/');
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

  // Mettre à jour un influenceur
  updateInfluencer: async (id, influencerData) => {
    try {
      const response = await api.put(`/influencers/${id}/`, influencerData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Supprimer un influenceur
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
  }
};

export default influencerService;