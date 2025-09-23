import React from 'react';
import './FormPage.css';
import FormComponent from '../../components/FormComponent/FormComponent';

const FormPage = () => {
  return (
    <div className="form-page">
      {/* Header avec logo */}
      <header className="form-header">
        <div className="container">
          <img src="/InfluenceHub.png" alt="InfluenceHub" className="logo" />
          <h1 className="main-title">
            Rejoignez <span className="highlight">InfluenceHub</span>
          </h1>
          <p className="subtitle">
            La plateforme qui connecte les influenceurs aux marques
          </p>
        </div>
      </header>

      {/* Section formulaire */}
      <main className="form-main">
        <div className="container">
          <div className="form-wrapper">
            <div className="form-intro">
              {/* <h2>Créez votre profil d'influenceur</h2>
              <p>Complétez votre profil pour commencer à collaborer avec des marques</p> */}
            </div>
            <FormComponent />
          </div>
        </div>
      </main>

      {/* Floating social media logos */}
      <div className="floating-shapes">
        <div className="shape shape-1">
          <img src="/instagram.png" alt="Instagram" className="social-logo" />
        </div>
        <div className="shape shape-2">
          <img src="/youtube.png" alt="YouTube" className="social-logo" />
        </div>
        <div className="shape shape-3">
          <img src="/tiktok.png" alt="TikTok" className="social-logo" />
        </div>
        <div className="shape shape-4">
          <img src="/linkedin.png" alt="LinkedIn" className="social-logo" />
        </div>
        <div className="shape shape-5">
          <img src="/facebook.png" alt="Facebook" className="social-logo" />
        </div>
        <div className="shape shape-6">
          <img src="/whatsapp.png" alt="WhatsApp" className="social-logo" />
        </div>
      </div>
    </div>
  );
};

export default FormPage;