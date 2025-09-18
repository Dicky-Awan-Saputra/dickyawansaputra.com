import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Instagram, Youtube, Github, Linkedin, Twitter } from 'lucide-react';

const HERO_VIDEO = "/hero.mp4"; // ganti ke path video kamu jika berbeda

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.4]);

  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden">
      <motion.video
        style={{ y, opacity }}
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/40 via-neutral-700/40 to-neutral-200"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Available for Freelance Tag */}
        <div className="inline-flex items-center space-x-2 bg-gray-100/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-8">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">Available for freelance</span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
          Aspiring AI &<br />
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Robotics Engineer
          </span>
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mb-12 leading-relaxed">
        I’m focused on learning and building projects in the field of AI and Robotics, with a particular interest in intelligent interactions between humans and machines.
        </p>

        {/* Social Media Buttons */}
        <div className="flex flex-wrap items-center justify-start gap-4 mb-12">
          <button className="flex items-center space-x-2 bg-gray-100/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-gray-100/30 transition-all duration-300">
            <Instagram className="w-5 h-5" />
            <span>Instagram</span>
          </button>
          
          <button className="flex items-center space-x-2 bg-gray-100/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-gray-100/30 transition-all duration-300">
            <Twitter className="w-5 h-5" />
            <span>Twitter</span>
          </button>
          
          <button className="flex items-center space-x-2 bg-gray-100/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-gray-100/30 transition-all duration-300">
            <Youtube className="w-5 h-5" />
            <span>YouTube</span>
          </button>
          
          <button className="flex items-center space-x-2 bg-gray-100/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-gray-100/30 transition-all duration-300">
            <Github className="w-5 h-5" />
            <span>GitHub</span>
          </button>
          
          <button className="flex items-center space-x-2 bg-gray-100/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-gray-100/30 transition-all duration-300">
            <Linkedin className="w-5 h-5" />
            <span>LinkedIn</span>
          </button>
        </div>

        {/* CTA Button */}
        <button className="bg-black-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg text-lg font-semibold flex items-center space-x-2 mx-auto transition-all duration-300 transform hover:scale-105">
          <span>Explore works</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Categories */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-gray-200">
          <span className="text-sm">Exhibition</span>
          <span className="text-sm">•</span>
          <span className="text-sm">Collab</span>
          <span className="text-sm">•</span>
          <span className="text-sm">Limited Prints</span>
          <span className="bg-gray-100/20 text-gray-100 px-3 py-1 rounded-full text-xs font-medium">NEW</span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
