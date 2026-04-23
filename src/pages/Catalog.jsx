import React from 'react';
import { motion } from 'framer-motion';
import { catalogs } from '../data/mockData';
import { Download, Eye } from 'lucide-react';
import catalogHeader from '../assets/catalog_header.jpg';

const Catalog = () => {
  return (
    <div className="pt-24 min-h-screen bg-zinc-50">
      {/* Header */}
      <section className="relative h-[300px] flex items-center justify-center overflow-hidden">
        <img src={catalogHeader} alt="Our Catalogs" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container-custom relative z-10 text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-display font-bold text-white"
          >
            Our Catalogs
          </motion.h1>
          <div className="h-1 w-20 bg-beige-600 mx-auto"></div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/80 max-w-2xl mx-auto text-lg"
          >
            Explore our comprehensive digital catalogs. View them online or download the PDF versions to inspire your next architectural project.
          </motion.p>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-24">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {catalogs.map((catalog, index) => (
              <motion.div
                key={catalog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group ring-1 ring-zinc-200 flex flex-col h-full"
              >
                {/* Cover Image */}
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={catalog.image} 
                    alt={catalog.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-zinc-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                    <a href={catalog.image} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-zinc-900 hover:bg-beige-600 hover:text-white transition-colors shadow-lg translate-y-4 group-hover:translate-y-0 duration-300">
                      <Eye size={20} />
                    </a>
                    <a href={catalog.image} download={`catalog-${catalog.id}.jpg`} className="w-12 h-12 bg-beige-600 rounded-full flex items-center justify-center text-white hover:bg-zinc-900 transition-colors shadow-lg translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                      <Download size={20} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 space-y-4 flex flex-col flex-grow text-center">
                  <h3 className="font-display font-bold text-2xl text-zinc-900 group-hover:text-beige-600 transition-colors">
                    {catalog.title}
                  </h3>
                  <p className="text-zinc-500 leading-relaxed text-sm flex-grow">
                    {catalog.description}
                  </p>
                  
                  <div className="pt-6 border-t border-zinc-100 grid grid-cols-2 gap-4">
                    <a href={catalog.image} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center text-sm font-bold text-zinc-600 hover:text-beige-600 transition-colors">
                      <Eye size={16} className="mr-2" /> View
                    </a>
                    <a href={catalog.image} download={`catalog-${catalog.id}.jpg`} className="flex items-center justify-center text-sm font-bold text-beige-600 hover:text-zinc-900 transition-colors">
                      <Download size={16} className="mr-2" /> Download
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom CTA */}
      <section className="py-24 bg-beige-700 text-white">
        <div className="container-custom text-center space-y-8">
          <h2 className="text-4xl font-display font-bold">Want a physical copy?</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Visit our location to pick up our beautifully printed catalogs and feel the texture of our tiles in person.
          </p>
          <a href="/contact" className="inline-block bg-white text-beige-700 px-10 py-4 rounded-full font-bold shadow-xl hover:bg-beige-50 transition-colors">
            Find Our Location
          </a>
        </div>
      </section>
    </div>
  );
};

export default Catalog;
