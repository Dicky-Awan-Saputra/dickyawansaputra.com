import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const FeaturedSection = () => {
  const featuredWorks = [
    {
      id: 1,
      title: "Autonomous Bionic Hand",
      category: "Featured Projects",
      image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=500&h=300&fit=crop",
      description: "Sebuah proyek tangan bionik yang dirancang untuk memberikan kontrol gerakan yang presisi dan responsif. Proyek ini mendemonstrasikan kemampuan saya dalam integrasi hardware dan software.",
      technologies: "Arduino, Python, TensorFlow Lite, Computer Vision (OpenCV), PCB Design (KiCad), 3D Printing",
      links: {
        github: "https://github.com/yourusername/bionic-hand",
        demo: "https://youtube.com/watch?v=demo"
      }
    },
    {
      id: 2,
      title: "Quality Assurance (QA) and Testing for Machine Leaning Models",
      category: "Personal Project",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=300&fit=crop",
      description: "Urban photography series"
    },
    {
      id: 3,
      title: "Trenzo News",
      category: "Internship Project",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=300&fit=crop",
      description: "Music album cover design"
    }
  ];

  return (
    <section id="works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-16">
          <div className="mb-8 md:mb-0">
            {/* Selected Tag */}
            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Selected</span>
            </div>
            
            {/* Title */}
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
              Featured Work
            </h2>
  </div>
          
          {/* Request Portfolio Button */}
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg transition-colors duration-300">
                            Request portfolio
                        </button>
        </div>

        {/* Featured Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredWorks.map((work) => (
            <div key={work.id} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl mb-4 bg-gray-100">
                <img 
                  src={work.image} 
                  alt={work.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Category Tag */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {work.category}
                                    </span>
                                </div>
                            </div>
              
              {/* Content */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                    {work.title}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
                
                {/* Description */}
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                  {work.description}
                </p>
                
                {/* Technologies - Only show for Featured Projects */}
                {work.category === "Featured Projects" && work.technologies && (
                  <div className="mb-3">
                    <p className="text-xs font-medium text-gray-700 mb-1">Technologies Used:</p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {work.technologies}
                    </p>
                  </div>
                )}
                
                {/* Links - Only show for Featured Projects */}
                {work.category === "Featured Projects" && work.links && (
                  <div className="flex space-x-3">
                    <a 
                      href={work.links.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                    >
                      GitHub Repository
                    </a>
                    <a 
                      href={work.links.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Video Demo
                    </a>
                  </div>
                )}
              </div>
                            </div>
                    ))}
                </div>

        {/* View All Works Button */}
        <div className="text-center mt-16">
          <button className="inline-flex items-center space-x-2 bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors duration-300">
            <span>View all works</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
        </section>
    );
};

export default FeaturedSection;