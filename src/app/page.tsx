import React from "react";
import Navbar from "@/features/auth/components/navbar";
import { HeroSection } from "./Homepage/hero-section";
import { FeaturesGrid } from "./Homepage/features-grid";
import { TechStackSection } from "./Homepage/tech-stack-section";
import { FooterSection } from "./Homepage/footer-section";


const HomePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesGrid />
      <TechStackSection />
      <FooterSection />
    </div>
  );
};

export default HomePage;