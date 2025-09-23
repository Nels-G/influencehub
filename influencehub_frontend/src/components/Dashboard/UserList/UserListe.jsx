import React, { useState, useEffect } from "react";
import "./UserListe.css";
import { 
  FaFilter, FaSearch, FaEye, FaChevronLeft, FaChevronRight, 
  FaCheckCircle, FaClock, FaInstagram, FaYoutube, FaTiktok, 
  FaTwitter, FaLinkedin, FaTwitch, FaPinterest, FaFacebook 
} from "react-icons/fa";
import influencerService from "../../../services/influencerService";

const UserListe = ({ style = {} }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [influencers, setInfluencers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // États pour les filtres spécifiques aux influenceurs
  const [filters, setFilters] = useState({
    niches: [],
    platforms: [],
    followersMin: '',
    followersMax: '',
    engagementMin: '',
    engagementMax: '',
    languages: [],
    ageRanges: [],
    countries: [],
    cities: []
  });

  // Chargement des influenceurs depuis l'API
  useEffect(() => {
    loadInfluencers();
  }, []);

  const loadInfluencers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // ESSAYER D'ABORD L'API RÉELLE
      try {
        const data = await influencerService.getAllInfluencers();
        setInfluencers(data);
      } catch (apiError) {
        console.warn('API non disponible, utilisation des données mockées:', apiError);
        // Fallback sur les données mockées si l'API n'est pas disponible
        const mockData = await getMockInfluencers();
        setInfluencers(mockData);
      }
      
    } catch (error) {
      console.error('Erreur lors du chargement des influenceurs:', error);
      setError('Erreur lors du chargement des influenceurs');
    } finally {
      setLoading(false);
    }
  };

  // Données mockées pour la démonstration (fallback)
  const getMockInfluencers = async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return [
      {
        id: 1,
        first_name: "Marie",
        last_name: "Dupont",
        email: "marie.dupont@email.com",
        phone: "+228 12 34 56 78",
        country: "Togo",
        city: "Lomé",
        age_range: "26-30",
        main_language: ["fr", "en"],
        description: "Créatrice de contenu mode et lifestyle",
        website: "https://mariedupont.com",
        niches: ["Mode", "Lifestyle", "Beauté"],
        social_networks: [
          { platform: "Instagram", handle: "@marie_mode", followers: 15000, engagement: 4.2 },
          { platform: "TikTok", handle: "@marie_tiktok", followers: 8000, engagement: 3.8 }
        ]
      },
      {
        id: 2,
        first_name: "Jean",
        last_name: "Martin",
        email: "jean.martin@email.com",
        phone: "+228 23 45 67 89",
        country: "Togo",
        city: "Kara",
        age_range: "31-35",
        main_language: ["fr", "ewe"],
        description: "Expert en tech et gaming",
        website: null,
        niches: ["Tech", "Gaming"],
        social_networks: [
          { platform: "YouTube", handle: "JeanTech", followers: 25000, engagement: 5.1 },
          { platform: "Twitter/X", handle: "@jeangaming", followers: 12000, engagement: 2.4 }
        ]
      },
      {
        id: 3,
        first_name: "Sophie",
        last_name: "Bernard",
        email: "sophie.bernard@email.com",
        phone: "+228 34 56 78 90",
        country: "Bénin",
        city: "Cotonou",
        age_range: "18-25",
        main_language: ["fr", "yo"],
        description: "Voyageuse et photographe",
        website: "https://sophievoyages.com",
        niches: ["Voyage", "Art", "Photographie"],
        social_networks: [
          { platform: "Instagram", handle: "@sophie_voyage", followers: 32000, engagement: 6.7 },
          { platform: "Pinterest", handle: "SophiePhotos", followers: 15000, engagement: 3.2 }
        ]
      },
      {
        id: 4,
        first_name: "Pierre",
        last_name: "Leroy",
        email: "pierre.leroy@email.com",
        phone: "+228 45 67 89 01",
        country: "Togo",
        city: "Sokodé",
        age_range: "26-30",
        main_language: ["fr", "fon"],
        description: "Coach fitness et nutrition",
        website: null,
        niches: ["Fitness", "Santé"],
        social_networks: [
          { platform: "Instagram", handle: "@pierre_fitness", followers: 18000, engagement: 4.8 },
          { platform: "YouTube", handle: "PierreCoach", followers: 9500, engagement: 5.3 }
        ]
      },
      {
        id: 5,
        first_name: "Camille",
        last_name: "Moreau",
        email: "camille.moreau@email.com",
        phone: "+228 56 78 90 12",
        country: "Ghana",
        city: "Accra",
        age_range: "31-35",
        main_language: ["en", "fr"],
        description: "Spécialiste en business et finance",
        website: "https://camillebusiness.com",
        niches: ["Business", "Finance"],
        social_networks: [
          { platform: "LinkedIn", handle: "Camille Moreau", followers: 28000, engagement: 2.1 },
          { platform: "Twitter/X", handle: "@camillefinance", followers: 14000, engagement: 3.6 }
        ]
      },
      {
        id: 6,
        first_name: "Lucas",
        last_name: "Petit",
        email: "lucas.petit@email.com",
        phone: "+228 67 89 01 23",
        country: "Togo",
        city: "Lomé",
        age_range: "18-25",
        main_language: ["fr"],
        description: "Food blogger et chef amateur",
        website: null,
        niches: ["Food", "Lifestyle"],
        social_networks: [
          { platform: "Instagram", handle: "@lucas_food", followers: 22000, engagement: 7.2 },
          { platform: "TikTok", handle: "@lucascuisine", followers: 35000, engagement: 8.1 }
        ]
      },
      {
        id: 7,
        first_name: "Emma",
        last_name: "Robert",
        email: "emma.robert@email.com",
        phone: "+228 78 90 12 34",
        country: "Togo",
        city: "Aného",
        age_range: "26-30",
        main_language: ["fr", "ewe"],
        description: "Artiste et créatrice de contenu",
        website: "https://emmaart.com",
        niches: ["Art", "Musique", "Lifestyle"],
        social_networks: [
          { platform: "Instagram", handle: "@emma_art", followers: 19000, engagement: 5.5 },
          { platform: "Twitch", handle: "EmmaLive", followers: 8000, engagement: 4.9 }
        ]
      },
      {
        id: 8,
        first_name: "Thomas",
        last_name: "Dubois",
        email: "thomas.dubois@email.com",
        phone: "+228 89 01 23 45",
        country: "Bénin",
        city: "Porto-Novo",
        age_range: "31-35",
        main_language: ["fr", "yo"],
        description: "Expert automobile et mécanique",
        website: null,
        niches: ["Automobile", "Tech"],
        social_networks: [
          { platform: "YouTube", handle: "ThomasAuto", followers: 42000, engagement: 6.3 },
          { platform: "Instagram", handle: "@thomas_car", followers: 25000, engagement: 4.7 }
        ]
      },
      {
        id: 9,
        first_name: "Julie",
        last_name: "Garcia",
        email: "julie.garcia@email.com",
        phone: "+228 90 12 34 56",
        country: "Togo",
        city: "Lomé",
        age_range: "18-25",
        main_language: ["fr", "en"],
        description: "Influenceuse beauté et maquillage",
        website: "https://juliebeaute.com",
        niches: ["Beauté", "Mode"],
        social_networks: [
          { platform: "Instagram", handle: "@julie_beaute", followers: 28000, engagement: 5.8 },
          { platform: "TikTok", handle: "@juliemakeup", followers: 45000, engagement: 7.4 }
        ]
      },
      {
        id: 10,
        first_name: "Antoine",
        last_name: "Roux",
        email: "antoine.roux@email.com",
        phone: "+228 01 23 45 67",
        country: "Togo",
        city: "Kpalimé",
        age_range: "26-30",
        main_language: ["fr"],
        description: "Sportif et coach personnel",
        website: null,
        niches: ["Sport", "Fitness"],
        social_networks: [
          { platform: "Instagram", handle: "@antoine_sport", followers: 15000, engagement: 4.1 },
          { platform: "YouTube", handle: "AntoineFitness", followers: 12000, engagement: 5.2 }
        ]
      }
    ];
  };

  // Options de filtrage basées sur les données réelles
  const getFilterOptions = () => {
    const niches = [...new Set(influencers.flatMap(influencer => influencer.niches || []))].filter(Boolean);
    const platforms = [...new Set(influencers.flatMap(influencer => 
      influencer.social_networks?.map(network => network.platform) || []
    ))].filter(Boolean);
    const languages = [...new Set(influencers.flatMap(influencer => influencer.main_language || []))].filter(Boolean);
    const countries = [...new Set(influencers.map(influencer => influencer.country))].filter(Boolean);
    const cities = [...new Set(influencers.map(influencer => influencer.city))].filter(Boolean);
    const ageRanges = [...new Set(influencers.map(influencer => influencer.age_range))].filter(Boolean);

    // Mapper les codes de langue vers les noms complets
    const languageNames = {
      'fr': 'Français',
      'en': 'Anglais',
      'es': 'Espagnol',
      'de': 'Allemand',
      'it': 'Italien',
      'ewe': 'Ewe',
      'yo': 'Yoruba',
      'fon': 'Fon'
    };

    const languageOptions = languages.map(lang => languageNames[lang] || lang);

    return {
      "Thématiques": niches,
      "Plateformes": platforms,
      "Langues": languageOptions,
      "Pays": countries,
      "Villes": cities,
      "Tranches d'âge": ageRanges
    };
  };

  // Fonction pour obtenir l'icône de la plateforme
  const getPlatformIcon = (platform) => {
    const platformIcons = {
      'Instagram': FaInstagram,
      'YouTube': FaYoutube,
      'TikTok': FaTiktok,
      'Twitter/X': FaTwitter,
      'LinkedIn': FaLinkedin,
      'Twitch': FaTwitch,
      'Pinterest': FaPinterest,
      'Facebook': FaFacebook
    };
    
    const IconComponent = platformIcons[platform] || FaInstagram;
    return <IconComponent />;
  };

  // Formater le nombre d'abonnés
  const formatFollowers = (followers) => {
    if (!followers) return '0';
    if (followers >= 1000000) {
      return (followers / 1000000).toFixed(1) + 'M';
    } else if (followers >= 1000) {
      return (followers / 1000).toFixed(1) + 'K';
    }
    return followers.toString();
  };

  // Filtrer les influenceurs
  const filteredInfluencers = influencers.filter(influencer => {
    // Filtre de recherche
    const matchesSearch = searchTerm === '' || 
      `${influencer.first_name} ${influencer.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      influencer.niches?.some(niche => niche.toLowerCase().includes(searchTerm.toLowerCase())) ||
      influencer.description?.toLowerCase().includes(searchTerm.toLowerCase());

    // Filtres par catégorie
    const matchesCategoryFilters = selectedFilters.length === 0 || 
      selectedFilters.some(filter => 
        influencer.niches?.includes(filter) ||
        influencer.social_networks?.some(network => network.platform === filter) ||
        influencer.main_language?.some(lang => {
          const languageNames = {
            'fr': 'Français', 'en': 'Anglais', 'es': 'Espagnol', 'de': 'Allemand',
            'it': 'Italien', 'ewe': 'Ewe', 'yo': 'Yoruba', 'fon': 'Fon'
          };
          return languageNames[lang] === filter;
        }) ||
        influencer.country === filter ||
        influencer.city === filter ||
        influencer.age_range === filter
      );

    // Filtres avancés
    const matchesAdvancedFilters = 
      (filters.niches.length === 0 || filters.niches.some(niche => influencer.niches?.includes(niche))) &&
      (filters.platforms.length === 0 || filters.platforms.some(platform => 
        influencer.social_networks?.some(network => network.platform === platform))) &&
      (filters.languages.length === 0 || filters.languages.some(lang => 
        influencer.main_language?.includes(lang))) &&
      (filters.ageRanges.length === 0 || filters.ageRanges.includes(influencer.age_range)) &&
      (filters.countries.length === 0 || filters.countries.includes(influencer.country)) &&
      (filters.cities.length === 0 || filters.cities.includes(influencer.city)) &&
      (filters.followersMin === '' || influencer.social_networks?.some(network => 
        network.followers >= parseInt(filters.followersMin))) &&
      (filters.followersMax === '' || influencer.social_networks?.some(network => 
        network.followers <= parseInt(filters.followersMax))) &&
      (filters.engagementMin === '' || influencer.social_networks?.some(network => 
        network.engagement >= parseFloat(filters.engagementMin))) &&
      (filters.engagementMax === '' || influencer.social_networks?.some(network => 
        network.engagement <= parseFloat(filters.engagementMax)));

    return matchesSearch && matchesCategoryFilters && matchesAdvancedFilters;
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredInfluencers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentInfluencers = filteredInfluencers.slice(startIndex, endIndex);

  // Gérer les filtres simples
  const toggleFilter = (filterValue) => {
    setSelectedFilters(prev => 
      prev.includes(filterValue) 
        ? prev.filter(f => f !== filterValue)
        : [...prev, filterValue]
    );
    setCurrentPage(1); // Reset à la première page lors du filtrage
  };

  // Gérer les filtres avancés
  const handleAdvancedFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    setCurrentPage(1); // Reset à la première page lors du filtrage
  };

  // Réinitialiser tous les filtres
  const resetFilters = () => {
    setSelectedFilters([]);
    setFilters({
      niches: [],
      platforms: [],
      followersMin: '',
      followersMax: '',
      engagementMin: '',
      engagementMax: '',
      languages: [],
      ageRanges: [],
      countries: [],
      cities: []
    });
    setSearchTerm('');
    setCurrentPage(1);
  };

  // Navigation pagination
  const goToPage = (page) => setCurrentPage(page);
  const goToPrevious = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const goToNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);

  const getVisiblePages = () => {
    const maxVisiblePages = 5;
    const pages = [];
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= maxVisiblePages; i++) pages.push(i);
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - maxVisiblePages + 1; i <= totalPages; i++) pages.push(i);
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
      }
    }
    return pages;
  };

  // Obtenir le total d'abonnés pour un influenceur
  const getTotalFollowers = (influencer) => {
    return influencer.social_networks?.reduce((total, network) => total + (network.followers || 0), 0) || 0;
  };

  // Obtenir la plateforme principale
  const getMainPlatform = (influencer) => {
    const networks = influencer.social_networks || [];
    if (networks.length === 0) return null;
    
    return networks.reduce((main, network) => 
      (network.followers || 0) > (main?.followers || 0) ? network : main
    );
  };

  // Obtenir le nom de la langue
  const getLanguageName = (langCode) => {
    const languageNames = {
      'fr': 'Français',
      'en': 'Anglais',
      'es': 'Espagnol',
      'de': 'Allemand',
      'it': 'Italien',
      'ewe': 'Ewe',
      'yo': 'Yoruba',
      'fon': 'Fon'
    };
    return languageNames[langCode] || langCode;
  };

  if (loading) {
    return <div className="UserListe-loading">Chargement des influenceurs...</div>;
  }

  if (error) {
    return (
      <div className="UserListe-error">
        <p>{error}</p>
        <button onClick={loadInfluencers} className="UserListe-retry-button">
          Réessayer
        </button>
      </div>
    );
  }

  const filterOptions = getFilterOptions();
  const hasActiveFilters = selectedFilters.length > 0 || 
    Object.values(filters).some(value => 
      Array.isArray(value) ? value.length > 0 : value !== ''
    ) || searchTerm !== '';

  return (
    <div className="UserListe-container" style={style}>
      <div className="UserListe-card">
        {/* Header */}
        <div className="UserListe-header">
          <h1 className="UserListe-title">Liste des Influenceurs</h1>
          
          <div className="UserListe-controls">
            {/* Bouton Filtre */}
            <div className="UserListe-filter-container">
              <button 
                className={`UserListe-filter-button ${filterOpen ? 'active' : ''}`}
                onClick={() => setFilterOpen(!filterOpen)}
              >
                <FaFilter className="UserListe-filter-icon" />
                <span className="UserListe-filter-text">Filtrer</span>
                {hasActiveFilters && <span className="UserListe-filter-badge"></span>}
              </button>
              
              {/* Dropdown des filtres */}
              {filterOpen && (
                <div className="UserListe-filter-dropdown">
                  {/* En-tête avec reset */}
                  <div className="UserListe-filter-header">
                    <h3>Filtres</h3>
                    {hasActiveFilters && (
                      <button onClick={resetFilters} className="UserListe-reset-filters">
                        Réinitialiser
                      </button>
                    )}
                  </div>

                  {/* Filtres simples par catégorie */}
                  {Object.entries(filterOptions).map(([category, options]) => (
                    <div key={category} className="UserListe-filter-category">
                      <h4 className="UserListe-filter-category-title">{category}</h4>
                      {options.map(option => (
                        <label key={option} className="UserListe-filter-option">
                          <input
                            type="checkbox"
                            checked={selectedFilters.includes(option)}
                            onChange={() => toggleFilter(option)}
                          />
                          <span className="UserListe-filter-label">{option}</span>
                        </label>
                      ))}
                    </div>
                  ))}

                  {/* Filtres avancés */}
                  <div className="UserListe-filter-category">
                    <h4 className="UserListe-filter-category-title">Filtres Avancés</h4>
                    
                    {/* Filtre par nombre d'abonnés */}
                    <div className="UserListe-range-filter">
                      <label>Abonnés</label>
                      <div className="UserListe-range-inputs">
                        <input
                          type="number"
                          placeholder="Min"
                          value={filters.followersMin}
                          onChange={(e) => handleAdvancedFilterChange('followersMin', e.target.value)}
                        />
                        <span>à</span>
                        <input
                          type="number"
                          placeholder="Max"
                          value={filters.followersMax}
                          onChange={(e) => handleAdvancedFilterChange('followersMax', e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Filtre par engagement */}
                    <div className="UserListe-range-filter">
                      <label>Engagement (%)</label>
                      <div className="UserListe-range-inputs">
                        <input
                          type="number"
                          placeholder="Min"
                          step="0.1"
                          value={filters.engagementMin}
                          onChange={(e) => handleAdvancedFilterChange('engagementMin', e.target.value)}
                        />
                        <span>à</span>
                        <input
                          type="number"
                          placeholder="Max"
                          step="0.1"
                          value={filters.engagementMax}
                          onChange={(e) => handleAdvancedFilterChange('engagementMax', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Barre de recherche */}
            <div className="UserListe-search-container">
              <FaSearch className="UserListe-search-icon" />
              <input
                type="text"
                placeholder="Rechercher un influenceur, une thématique..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="UserListe-search-input"
              />
            </div>
          </div>
        </div>

        {/* Indicateur de filtres actifs */}
        {hasActiveFilters && (
          <div className="UserListe-active-filters">
            <span>Filtres actifs: </span>
            {selectedFilters.map(filter => (
              <span key={filter} className="UserListe-active-filter-tag">
                {filter}
                <button onClick={() => toggleFilter(filter)}>×</button>
              </span>
            ))}
            <button onClick={resetFilters} className="UserListe-clear-all">
              Tout effacer
            </button>
          </div>
        )}

        {/* Table */}
        <div className="UserListe-table-container">
          <table className="UserListe-table">
            <thead className="UserListe-table-header">
              <tr>
                <th className="UserListe-table-th">Influenceur</th>
                <th className="UserListe-table-th">Plateforme principale</th>
                <th className="UserListe-table-th">Abonnés</th>
                <th className="UserListe-table-th UserListe-table-th-mobile-hidden">Thématiques</th>
                <th className="UserListe-table-th UserListe-table-th-mobile-hidden">Localisation</th>
                <th className="UserListe-table-th">Actions</th>
              </tr>
            </thead>
            <tbody className="UserListe-table-body">
              {currentInfluencers.map(influencer => {
                const mainPlatform = getMainPlatform(influencer);
                const totalFollowers = getTotalFollowers(influencer);
                
                return (
                  <tr key={influencer.id} className="UserListe-table-row">
                    <td className="UserListe-table-td">
                      <div className="UserListe-influencer-info">
                        <div className="UserListe-influencer-name">
                          {influencer.first_name} {influencer.last_name}
                        </div>
                        <div className="UserListe-influencer-details">
                          <span className="UserListe-influencer-age">
                            {influencer.age_range}
                          </span>
                          <span className="UserListe-influencer-languages">
                            {influencer.main_language?.map(lang => getLanguageName(lang)).join(', ')}
                          </span>
                        </div>
                      </div>
                    </td>
                    
                    <td className="UserListe-table-td">
                      {mainPlatform ? (
                        <div className="UserListe-platform-cell">
                          <span className="UserListe-platform-icon">
                            {getPlatformIcon(mainPlatform.platform)}
                          </span>
                          <span className="UserListe-platform-name">
                            {mainPlatform.platform}
                          </span>
                          <span className="UserListe-platform-handle">
                            {mainPlatform.handle}
                          </span>
                        </div>
                      ) : (
                        <span className="UserListe-no-data">Aucune plateforme</span>
                      )}
                    </td>
                    
                    <td className="UserListe-table-td">
                      <div className="UserListe-followers-cell">
                        <span className="UserListe-followers-count">
                          {formatFollowers(totalFollowers)}
                        </span>
                        {mainPlatform?.engagement && (
                          <span className="UserListe-engagement">
                            {mainPlatform.engagement}% engagement
                          </span>
                        )}
                      </div>
                    </td>
                    
                    <td className="UserListe-table-td UserListe-table-td-mobile-hidden">
                      <div className="UserListe-niches">
                        {influencer.niches?.slice(0, 3).map((niche, index) => (
                          <span key={index} className="UserListe-niche-tag">
                            {niche}
                          </span>
                        ))}
                        {influencer.niches?.length > 3 && (
                          <span className="UserListe-niche-more">
                            +{influencer.niches.length - 3}
                          </span>
                        )}
                      </div>
                    </td>
                    
                    <td className="UserListe-table-td UserListe-table-td-mobile-hidden">
                      <div className="UserListe-location">
                        <div className="UserListe-country">{influencer.country}</div>
                        <div className="UserListe-city">{influencer.city}</div>
                      </div>
                    </td>
                    
                    <td className="UserListe-table-td">
                      <button 
                        className="UserListe-action-button" 
                        title="Voir le profil"
                        onClick={() => {
                          // Navigation vers la page de détail de l'influenceur
                          console.log('Voir le profil de:', influencer.id);
                        }}
                      >
                        <FaEye className="UserListe-action-icon" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {currentInfluencers.length === 0 && (
            <div className="UserListe-empty">
              {hasActiveFilters ? (
                <>
                  <p>Aucun influenceur trouvé avec les critères sélectionnés</p>
                  <button onClick={resetFilters} className="UserListe-reset-filters">
                    Réinitialiser les filtres
                  </button>
                </>
              ) : (
                <p>Aucun influenceur disponible pour le moment</p>
              )}
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredInfluencers.length > 0 && (
          <div className="UserListe-pagination">
            <div className="UserListe-pagination-info">
              Affichage {startIndex + 1}-{Math.min(endIndex, filteredInfluencers.length)} sur {filteredInfluencers.length} influenceurs
            </div>
            
            <div className="UserListe-pagination-controls">
              <button
                className={`UserListe-pagination-nav-button ${currentPage === 1 ? 'disabled' : ''}`}
                onClick={goToPrevious}
                disabled={currentPage === 1}
              >
                <FaChevronLeft className="UserListe-pagination-nav-icon" />
              </button>

              {getVisiblePages().map(page => (
                <button
                  key={page}
                  className={`UserListe-pagination-button ${currentPage === page ? 'active' : ''}`}
                  onClick={() => goToPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                className={`UserListe-pagination-nav-button ${currentPage === totalPages ? 'disabled' : ''}`}
                onClick={goToNext}
                disabled={currentPage === totalPages}
              >
                <FaChevronRight className="UserListe-pagination-nav-icon" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserListe;