import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Hash, Globe, Users, Heart, Instagram, Youtube, Twitter, Linkedin, Camera, Video, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Import du hook de navigation
import './FormComponent.css';
import Popup from '../modal/popup';
import influencerService from '../../services/influencerService';

const FormComponent = () => {
  const navigate = useNavigate(); // Hook pour la navigation
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    ageRange: '',
    mainLanguage: [],
    description: '',
    website: '',
    socialNetworks: [
      { platform: 'Instagram', handle: '', followers: '', engagement: '' },
      { platform: 'TikTok', handle: '', followers: '', engagement: '' },
      { platform: 'YouTube', handle: '', followers: '', engagement: '' }
    ],
    niches: []
  });

  const [errors, setErrors] = useState({});
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [popup, setPopup] = useState({
    isVisible: false,
    type: 'success',
    message: ''
  });

  const totalSteps = 4;

  const nicheOptions = [
    'Mode', 'Tech', 'Voyage', 'Fitness', 'Business', 'Beauté', 
    'Gaming', 'Food', 'Lifestyle', 'Art', 'Musique', 'Sport',
    'Éducation', 'Finance', 'Santé', 'Automobile'
  ];

  const ageRanges = [
    '18-25',
    '26-30', 
    '31-35',
    '36-40',
    '41-45',
    '46-50',
    '50+'
  ];

  const languages = [
    { code: 'fr', name: 'Français' },
    { code: 'en', name: 'Anglais' },
    { code: 'es', name: 'Espagnol' },
    { code: 'de', name: 'Allemand' },
    { code: 'it', name: 'Italien' },
    { code: 'ewe', name: 'Ewe' },
    { code: 'yo', name: 'Yoruba' },
    { code: 'fon', name: 'Fon' }
  ];

  const socialPlatforms = [
    { name: 'Instagram', icon: Instagram },
    { name: 'TikTok', icon: Video },
    { name: 'YouTube', icon: Youtube },
    { name: 'Twitter/X', icon: Twitter },
    { name: 'LinkedIn', icon: Linkedin },
    { name: 'Twitch', icon: Video },
    { name: 'Pinterest', icon: Camera },
    { name: 'Facebook', icon: MessageCircle }
  ];

  const showPopup = (type, message) => {
    setPopup({
      isVisible: true,
      type,
      message
    });
  };

  const hidePopup = () => {
    setPopup(prev => ({ ...prev, isVisible: false }));
    
    // Si c'était un popup de succès et qu'il est fermé, rediriger vers l'accueil
    if (popup.type === 'success') {
      navigate('/');
    }
  };

  // Validation des champs texte (nom, prénom, pays, ville)
  const validateText = (text, fieldName) => {
    if (!text.trim()) {
      return `${fieldName} est obligatoire`;
    }
    
    if (fieldName.includes('prénom') || fieldName.includes('nom')) {
      const nameRegex = /^[a-zA-ZÀ-ÿ\s\'\-]{2,50}$/;
      if (!nameRegex.test(text.trim())) {
        return `${fieldName} doit contenir seulement des lettres (2-50 caractères)`;
      }
    }
    
    if (fieldName.includes('pays') || fieldName.includes('ville')) {
      const locationRegex = /^[a-zA-ZÀ-ÿ\s\'\-]{2,100}$/;
      if (!locationRegex.test(text.trim())) {
        return `${fieldName} doit contenir seulement des lettres (2-100 caractères)`;
      }
    }
    
    return null;
  };

  // Validation du numéro de téléphone (obligatoire)
  const validatePhone = (phone) => {
    if (!phone || !phone.trim()) {
      return 'Le numéro de téléphone est obligatoire';
    }
    
    const cleanedPhone = phone.replace(/\s/g, '');
    const phoneRegex = /^\+?\d{8,15}$/;
    if (!phoneRegex.test(cleanedPhone)) {
      return 'Le numéro doit contenir 8 à 15 chiffres (le + est optionnel)';
    }
    
    return null;
  };

  // Validation email
  const validateEmail = (email) => {
    if (!email.trim()) {
      return 'L\'email est obligatoire';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'Adresse email invalide';
    }
    return null;
  };

  // Validation description
  const validateDescription = (description) => {
    if (!description.trim()) {
      return 'La description est obligatoire';
    }
    if (description.trim().length < 10) {
      return 'La description doit contenir au moins 10 caractères';
    }
    if (description.trim().length > 500) {
      return 'La description ne doit pas dépasser 500 caractères';
    }
    return null;
  };

  // Validation langues (maintenant multiple et obligatoire)
  const validateLanguages = (languagesArray) => {
    if (!languagesArray || languagesArray.length === 0) {
      return 'Veuillez sélectionner au moins une langue';
    }
    return null;
  };

  // Validation nombre d'abonnés (obligatoire)
  const validateFollowers = (followers, networkIndex) => {
    if (!followers || followers.trim() === '') {
      return `Le nombre d'abonnés est obligatoire pour le réseau ${networkIndex + 1}`;
    }
    
    const followersNum = parseInt(followers);
    if (isNaN(followersNum) || followersNum < 0) {
      return `Le nombre d'abonnés doit être un nombre valide pour le réseau ${networkIndex + 1}`;
    }
    
    return null;
  };

  // Empêcher la saisie de caractères non autorisés
  const handleTextInput = (e, fieldType = 'general') => {
    let value = e.target.value;
    
    switch (fieldType) {
      case 'name':
        value = value.replace(/[^a-zA-ZÀ-ÿ\s\'\-]/g, '');
        break;
      case 'phone':
        value = value.replace(/[^\d+\s]/g, '');
        break;
      case 'location':
        value = value.replace(/[^a-zA-ZÀ-ÿ\s\'\-]/g, '');
        break;
      case 'numbers':
        value = value.replace(/\D/g, '');
        break;
      default:
        break;
    }
    
    e.target.value = value;
    handleInputChange(e);
  };

  // Validation d'une étape
  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        const firstNameError = validateText(formData.firstName, 'Le prénom');
        if (firstNameError) newErrors.firstName = firstNameError;

        const lastNameError = validateText(formData.lastName, 'Le nom');
        if (lastNameError) newErrors.lastName = lastNameError;

        const emailError = validateEmail(formData.email);
        if (emailError) newErrors.email = emailError;

        const phoneError = validatePhone(formData.phone);
        if (phoneError) newErrors.phone = phoneError;
        break;

      case 2:
        const countryError = validateText(formData.country, 'Le pays');
        if (countryError) newErrors.country = countryError;

        const cityError = validateText(formData.city, 'La ville');
        if (cityError) newErrors.city = cityError;

        if (!formData.ageRange) {
          newErrors.ageRange = 'La tranche d\'âge est obligatoire';
        }

        const languagesError = validateLanguages(formData.mainLanguage);
        if (languagesError) newErrors.mainLanguage = languagesError;

        const descriptionError = validateDescription(formData.description);
        if (descriptionError) newErrors.description = descriptionError;
        break;

      case 3:
        formData.socialNetworks.forEach((network, index) => {
          if (!network.platform.trim()) {
            newErrors[`socialPlatform_${index}`] = `La plateforme est obligatoire pour le réseau ${index + 1}`;
          }
          if (!network.handle.trim()) {
            newErrors[`socialHandle_${index}`] = `Le handle est obligatoire pour le réseau ${index + 1}`;
          }
          
          // Validation nombre d'abonnés (obligatoire)
          const followersError = validateFollowers(network.followers, index);
          if (followersError) newErrors[`socialFollowers_${index}`] = followersError;
        });
        break;

      case 4:
        if (formData.niches.length === 0) {
          newErrors.niches = 'Sélectionnez au moins une thématique (recommandé)';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSocialChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      socialNetworks: prev.socialNetworks.map((network, i) => 
        i === index ? { ...network, [field]: value } : network
      )
    }));

    const errorKey = `social${field.charAt(0).toUpperCase() + field.slice(1)}_${index}`;
    if (errors[errorKey]) {
      setErrors(prev => ({
        ...prev,
        [errorKey]: ''
      }));
    }
  };

  // Gestion de la sélection multiple des langues
  const handleLanguageToggle = (languageCode) => {
    setFormData(prev => ({
      ...prev,
      mainLanguage: prev.mainLanguage.includes(languageCode)
        ? prev.mainLanguage.filter(lang => lang !== languageCode)
        : [...prev.mainLanguage, languageCode]
    }));

    if (errors.mainLanguage) {
      setErrors(prev => ({
        ...prev,
        mainLanguage: ''
      }));
    }
  };

  const addSocialNetwork = () => {
    setFormData(prev => ({
      ...prev,
      socialNetworks: [...prev.socialNetworks, { platform: '', handle: '', followers: '', engagement: '' }]
    }));
  };

  const removeSocialNetwork = (index) => {
    setFormData(prev => ({
      ...prev,
      socialNetworks: prev.socialNetworks.filter((_, i) => i !== index)
    }));
  };

  const handleNicheToggle = (niche) => {
    setFormData(prev => ({
      ...prev,
      niches: prev.niches.includes(niche) 
        ? prev.niches.filter(n => n !== niche)
        : [...prev.niches, niche]
    }));

    if (errors.niches) {
      setErrors(prev => ({
        ...prev,
        niches: ''
      }));
    }
  };

  const nextStep = () => {
    if (!validateStep(currentStep)) {
      const firstError = Object.values(errors)[0];
      if (firstError) {
        showPopup('error', `Veuillez corriger les erreurs : ${firstError}`);
      }
      return;
    }
    
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) {
      const firstError = Object.values(errors)[0];
      if (firstError) {
        showPopup('error', `Veuillez corriger les erreurs : ${firstError}`);
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Préparer les données pour l'API
      const dataToSend = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        city: formData.city,
        age_range: formData.ageRange,
        main_language: formData.mainLanguage,
        description: formData.description,
        website: formData.website || null,
        niches: formData.niches,
        social_networks: formData.socialNetworks
          .filter(network => network.platform && network.handle && network.followers)
          .map(network => ({
            platform: network.platform,
            handle: network.handle,
            followers: parseInt(network.followers) || 0,
            engagement: network.engagement ? parseFloat(network.engagement) : null
          }))
      };

      console.log('Envoi des données au serveur:', dataToSend);

      // Appel API
      const response = await influencerService.createInfluencer(dataToSend);
      
      console.log('Réponse du serveur:', response);
      showPopup('success', 'Merci ! Votre profil a été créé avec succès. Nous allons vous recontacter très rapidement.');

      // Réinitialiser le formulaire après succès
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          country: '',
          city: '',
          ageRange: '',
          mainLanguage: [],
          description: '',
          website: '',
          socialNetworks: [
            { platform: 'Instagram', handle: '', followers: '', engagement: '' },
            { platform: 'TikTok', handle: '', followers: '', engagement: '' },
            { platform: 'YouTube', handle: '', followers: '', engagement: '' }
          ],
          niches: []
        });
        setCurrentStep(1);
        setErrors({});
        
        // Redirection automatique vers l'accueil après 3 secondes
        setTimeout(() => {
          if (popup.isVisible && popup.type === 'success') {
            navigate('/');
          }
        }, 3000);
        
      }, 1000);

    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
      
      // Gestion des erreurs spécifiques
      let errorMessage = 'Une erreur est survenue lors de la soumission du formulaire.';
      
      if (typeof error === 'string') {
        errorMessage = error;
      } else if (error.email) {
        errorMessage = `Erreur email: ${Array.isArray(error.email) ? error.email.join(', ') : error.email}`;
      } else if (error.detail) {
        errorMessage = error.detail;
      } else if (typeof error === 'object') {
        // Extraire tous les messages d'erreur
        const messages = Object.values(error).flat();
        errorMessage = messages.join(', ');
      }
      
      showPopup('error', errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderProgressBar = () => (
    <div className="progress-container">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        ></div>
      </div>
      <div className="progress-steps">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div 
            key={i} 
            className={`progress-step ${i + 1 <= currentStep ? 'active' : ''}`}
          >
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="step-content">
      <h3 className="step-title">Informations personnelles</h3>
      <div className="form-grid">
        <div className="input-group">
          <label htmlFor="firstName">Prénom *</label>
          <div className="input-wrapper">
            <User className="input-icon" size={18} />
            <input
              id="firstName"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleTextInput(e, 'name')}
              placeholder="Votre prénom"
              maxLength="50"
              required
            />
          </div>
          {errors.firstName && <span className="error-message">{errors.firstName}</span>}
        </div>
        
        <div className="input-group">
          <label htmlFor="lastName">Nom *</label>
          <div className="input-wrapper">
            <User className="input-icon" size={18} />
            <input
              id="lastName"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={(e) => handleTextInput(e, 'name')}
              placeholder="Votre nom"
              maxLength="50"
              required
            />
          </div>
          {errors.lastName && <span className="error-message">{errors.lastName}</span>}
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="email">Email *</label>
        <div className="input-wrapper">
          <Mail className="input-icon" size={18} />
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="votre@email.com"
            required
          />
        </div>
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="phone">Téléphone *</label>
        <div className="input-wrapper">
          <Phone className="input-icon" size={18} />
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleTextInput(e, 'phone')}
            placeholder="+228 12 34 56 78"
            maxLength="20"
            required
          />
        </div>
        {errors.phone && <span className="error-message">{errors.phone}</span>}
        <small className="input-hint">Format: +228 12 34 56 78 (8-15 chiffres, + optionnel)</small>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="step-content">
      <h3 className="step-title">Localisation & Profil</h3>
      <div className="form-grid">
        <div className="input-group">
          <label htmlFor="country">Pays *</label>
          <div className="input-wrapper">
            <MapPin className="input-icon" size={18} />
            <input
              id="country"
              name="country"
              type="text"
              value={formData.country}
              onChange={(e) => handleTextInput(e, 'location')}
              placeholder="Votre pays"
              maxLength="100"
              required
            />
          </div>
          {errors.country && <span className="error-message">{errors.country}</span>}
        </div>
        
        <div className="input-group">
          <label htmlFor="city">Ville *</label>
          <div className="input-wrapper">
            <MapPin className="input-icon" size={18} />
            <input
              id="city"
              name="city"
              type="text"
              value={formData.city}
              onChange={(e) => handleTextInput(e, 'location')}
              placeholder="Votre ville"
              maxLength="100"
              required
            />
          </div>
          {errors.city && <span className="error-message">{errors.city}</span>}
        </div>
      </div>

      <div className="form-grid">
        <div className="input-group">
          <label htmlFor="ageRange">Tranche d'âge *</label>
          <div className="input-wrapper">
            <Hash className="input-icon" size={18} />
            <select
              id="ageRange"
              name="ageRange"
              value={formData.ageRange}
              onChange={handleInputChange}
              required
            >
              <option value="">Sélectionner</option>
              {ageRanges.map(range => (
                <option key={range} value={range}>{range} ans</option>
              ))}
            </select>
          </div>
          {errors.ageRange && <span className="error-message">{errors.ageRange}</span>}
        </div>
        
        <div className="input-group">
          <label>Langues parlées *</label>
          <div className="languages-selection">
            <div className="languages-grid">
              {languages.map(language => (
                <button
                  key={language.code}
                  type="button"
                  className={`language-item ${formData.mainLanguage.includes(language.code) ? 'selected' : ''}`}
                  onClick={() => handleLanguageToggle(language.code)}
                >
                  {language.name}
                </button>
              ))}
            </div>
            {formData.mainLanguage.length > 0 && (
              <div className="selected-languages">
                <small>Langues sélectionnées: {formData.mainLanguage.map(lang => 
                  languages.find(l => l.code === lang)?.name).join(', ')}</small>
              </div>
            )}
          </div>
          {errors.mainLanguage && <span className="error-message">{errors.mainLanguage}</span>}
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="description">Description courte *</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Décrivez-vous en quelques mots (10-500 caractères)..."
          rows="3"
          maxLength="500"
          required
        />
        <div className="char-count">{formData.description.length}/500</div>
        {errors.description && <span className="error-message">{errors.description}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="website">Site web / Linktree</label>
        <div className="input-wrapper">
          <Globe className="input-icon" size={18} />
          <input
            id="website"
            name="website"
            type="url"
            value={formData.website}
            onChange={handleInputChange}
            placeholder="https://votre-site.com"
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="step-content">
      <h3 className="step-title">Réseaux sociaux</h3>
      <p className="step-subtitle">Ajoutez vos profils sur les réseaux sociaux où vous êtes actif</p>
      
      <div className="social-networks">
        {formData.socialNetworks.map((network, index) => (
          <div key={index} className="social-network-item">
            <div className="social-header">
              <h4>Réseau social #{index + 1}</h4>
              {formData.socialNetworks.length > 1 && (
                <button 
                  type="button" 
                  className="remove-social"
                  onClick={() => removeSocialNetwork(index)}
                >
                  Supprimer
                </button>
              )}
            </div>
            
            <div className="form-grid">
              <div className="input-group">
                <label>Plateforme *</label>
                <div className="platform-select">
                  <select
                    value={network.platform}
                    onChange={(e) => handleSocialChange(index, 'platform', e.target.value)}
                    required
                  >
                    <option value="">Sélectionner</option>
                    {socialPlatforms.map(platform => (
                      <option key={platform.name} value={platform.name}>
                        {platform.name}
                      </option>
                    ))}
                  </select>
                  {network.platform && (
                    <div className="platform-icon">
                      {socialPlatforms.find(p => p.name === network.platform) && 
                        React.createElement(socialPlatforms.find(p => p.name === network.platform).icon, { size: 20 })
                      }
                    </div>
                  )}
                </div>
                {errors[`socialPlatform_${index}`] && (
                  <span className="error-message">{errors[`socialPlatform_${index}`]}</span>
                )}
              </div>
              
              <div className="input-group">
                <label>Handle/Pseudo *</label>
                <div className="input-wrapper">
                  <Hash className="input-icon" size={18} />
                  <input
                    type="text"
                    value={network.handle}
                    onChange={(e) => handleSocialChange(index, 'handle', e.target.value)}
                    placeholder="@votre_pseudo"
                    required
                  />
                </div>
                {errors[`socialHandle_${index}`] && (
                  <span className="error-message">{errors[`socialHandle_${index}`]}</span>
                )}
              </div>
            </div>
            
            <div className="form-grid">
              <div className="input-group">
                <label>Nombre d'abonnés *</label>
                <div className="input-wrapper">
                  <Users className="input-icon" size={18} />
                  <input
                    type="number"
                    value={network.followers}
                    onChange={(e) => handleSocialChange(index, 'followers', e.target.value)}
                    placeholder="10000"
                    min="0"
                    required
                  />
                </div>
                {errors[`socialFollowers_${index}`] && (
                  <span className="error-message">{errors[`socialFollowers_${index}`]}</span>
                )}
              </div>
              
              <div className="input-group">
                <label>Engagement moyen (%)</label>
                <div className="input-wrapper">
                  <Heart className="input-icon" size={18} />
                  <input
                    type="number"
                    value={network.engagement}
                    onChange={(e) => handleSocialChange(index, 'engagement', e.target.value)}
                    placeholder="3.5"
                    step="0.1"
                    min="0"
                    max="100"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <button 
          type="button" 
          className="add-social"
          onClick={addSocialNetwork}
        >
          + Ajouter un réseau social
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="step-content">
      <h3 className="step-title">Thématiques & Niches</h3>
      <p className="step-subtitle">Sélectionnez les domaines dans lesquels vous créez du contenu</p>
      
      <div className="niches-grid">
        {nicheOptions.map(niche => (
          <button
            key={niche}
            type="button"
            className={`niche-item ${formData.niches.includes(niche) ? 'selected' : ''}`}
            onClick={() => handleNicheToggle(niche)}
          >
            {niche}
          </button>
        ))}
      </div>
      
      {errors.niches && <span className="error-message warning">{errors.niches}</span>}
      
      {formData.niches.length > 0 && (
        <div className="selected-niches">
          <p>Thématiques sélectionnées: {formData.niches.join(', ')}</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="form-component">
      <Popup
        isVisible={popup.isVisible}
        type={popup.type}
        message={popup.message}
        onClose={hidePopup}
      />
      
      <div className="form-card">
        {renderProgressBar()}
        
        <div>
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          
          <div className="form-actions">
            {currentStep > 1 && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={prevStep}
                disabled={isSubmitting}
              >
                Précédent
              </button>
            )}
            
            {currentStep < totalSteps ? (
              <button 
                type="button" 
                className="btn btn-primary"
                onClick={nextStep}
                disabled={isSubmitting}
              >
                Suivant
              </button>
            ) : (
              <button 
                type="button" 
                className="btn btn-success"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Envoi en cours...' : 'Créer mon profil'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormComponent;