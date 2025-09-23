// services/api.js
import axios from 'axios';

// Configuration de base d'Axios
const api = axios.create({
  baseURL: 'http://localhost:8000/api', // URL de votre backend Django
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour logger les requêtes (optionnel)
api.interceptors.request.use(
  (config) => {
    console.log('Envoi de la requête:', config);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour les réponses
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('Erreur API:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Service pour les influenceurs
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

  // Récupérer les statistiques (optionnel)
  getStats: async () => {
    try {
      const response = await api.get('/stats/');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default api;