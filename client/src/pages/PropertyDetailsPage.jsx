import React from "react";
import Navbar from "../components/Navbar/Navbar";
import HeroSection from "../components/PropertyDetails/HeroSection/HeroSection";
import PropertyOverview from "../components/PropertyDetails/PropertyOverview/PropertyOverview";
import AboutSection from "../components/PropertyDetails/AboutSection";
import FeaturesSection from "../components/PropertyDetails/FeaturesSection";
import HighlightsSection from "../components/PropertyDetails/HighlightsSection";
import FeesSection from "../components/PropertyDetails/FeesSection";
import LocationSection from "../components/PropertyDetails/LocationSection";

const PropertyDetailsPage = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PropertyOverview />
      <AboutSection />
      <FeaturesSection />
      <HighlightsSection />
      <FeesSection />
      <LocationSection />
    </>
  );
};

export default PropertyDetailsPage;
