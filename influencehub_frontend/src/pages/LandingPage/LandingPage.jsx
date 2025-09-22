import React from "react";
import "./LandingPage.css";
import HeroComponent from "../../components/Hero/HeroComponent";
import PresentationSection from "../../components/PresentationSection/PresentationSection";
import CallToActionSection from "../../components/CallToActionSection/CallToActionSection";

function LandingPage() {
  const handleDiscoverClick = () => {
    const presentationSection = document.getElementById('presentation');
    if (presentationSection) {
      presentationSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="LandingPage-container">
      <HeroComponent onDiscoverClick={handleDiscoverClick}/>
      <PresentationSection/>
      <CallToActionSection/>
    </div>
  );
}

export default LandingPage;