import React from 'react';
import NavBar from '../components/NavBar';
import HeroSection from '../components/HeroSection';
import Marquee from '../components/Marquee';
import HorizontalReel from '../components/HorizontalReel';
import FeaturedSection from '../components/FeauturedSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black">
      <NavBar />
      <main className="pt-10 md:pt-20">
        <HeroSection />
        <Marquee />
        <FeaturedSection />
        <HorizontalReel />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;