import React from 'react';
import { motion } from 'framer-motion';
import { galleryImages } from '../data/mockData';
import { Maximize2 } from 'lucide-react';

const Gallery = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="bg-beige-50 py-20">
        <div className="container-custom text-center space-y-4">
          <h1 className="text-5xl font-display font-bold">Project Gallery</h1>
          <div className="h-1 w-20 bg-beige-600 mx-auto"></div>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg">
            A showcase of our premium tiles in real-world residential and commercial settings.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group rounded-3xl overflow-hidden shadow-lg h-80"
              >
                <img 
                  src={image} 
                  alt={`Gallery project ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 p-4 rounded-full text-zinc-900 scale-0 group-hover:scale-100 transition-transform duration-300">
                    <Maximize2 size={24} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom CTA */}
      <section className="py-24 bg-zinc-900 text-white">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-display font-bold">Location</h2>
            <p className="text-zinc-400 max-w-xl">Experience the textures and colors of our tiles in person. Our design experts are ready to help you plan your dream space.</p>
          </div>
          <a href="/contact" className="btn-primary">Get Directions</a>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
