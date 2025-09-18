import React from 'react';
import { Sparkles, BookOpen } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      title: "Album / Cover Art",
      description: "Custom cover art untuk musisi & label.",
      price: "Mulai $120",
      category: "Music"
    },
    {
      id: 2,
      title: "Brand Visual Pack",
      description: "Logo, palette, dan brand guideline.",
      price: "Mulai $350",
      category: "Branding"
    },
    {
      id: 3,
      title: "Merch Design",
      description: "Kaos, tote bag, sticker pack.",
      price: "Mulai $90",
      category: "Merchandise"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Offerings Tag */}
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Offerings</span>
          </div>
          
          {/* Title */}
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
            Services & Rates
          </h2>
          
          {/* Subtitle */}
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pilih layanan yang sesuai dengan kebutuhan project lo. 
            Semua project include unlimited revision sampai lo puas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              {/* Category */}
              <div className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                {service.category}
              </div>
              
              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              {/* Price */}
              <div className="mb-6">
                <p className="text-2xl font-bold text-gray-900">
                  {service.price}
                </p>
              </div>
              
              {/* Book Button */}
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Book</span>
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Custom Project?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Punya project spesial yang gak masuk kategori di atas? 
            Jangan ragu buat chat, kita diskusi bareng buat solusi yang tepat.
          </p>
          <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300">
            Let's discuss
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;