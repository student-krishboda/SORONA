import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { products, categories } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState(searchParams.get('cat') || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) setFilter(cat);
  }, [searchParams]);

  const filteredProducts = products.filter(product => {
    const matchesFilter = filter === 'all' || product.category === filter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setSearchParams(newFilter === 'all' ? {} : { cat: newFilter });
  };

  return (
    <div className="pt-24 min-h-screen bg-zinc-50">
      {/* Header */}
      <section className="bg-white border-b border-zinc-200 py-12">
        <div className="container-custom">
          <h1 className="text-4xl font-display font-bold mb-8">Our Collections</h1>
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleFilterChange('all')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === 'all' ? 'bg-zinc-900 text-white shadow-lg' : 'bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-300'}`}
              >
                All Tiles
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleFilterChange(cat.id)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat.id ? 'bg-beige-600 text-white shadow-lg' : 'bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-300'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input
                type="text"
                placeholder="Search tiles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-beige-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode='popLayout'>
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group ring-1 ring-zinc-200"
                >
                  <Link to={`/products/${product.id}`} className="block relative h-64 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-all duration-[1.5s] ease-out group-hover:scale-110 group-hover:brightness-110" 
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-900 border border-zinc-100">
                        {product.category}
                      </span>
                    </div>
                  </Link>
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="font-display font-bold text-lg group-hover:text-beige-600 transition-colors">
                        <Link to={`/products/${product.id}`}>{product.name}</Link>
                      </h3>
                    </div>
                    <div className="flex items-center text-xs text-zinc-500 space-x-3">
                      <span>{product.specs.size}</span>
                      <span>•</span>
                      <span>{product.specs.finish}</span>
                    </div>
                    <Link 
                      to={`/products/${product.id}`} 
                      className="inline-flex items-center text-sm font-bold text-zinc-900 hover:text-beige-600 transition-colors pt-2"
                    >
                      View Details <ArrowRight size={14} className="ml-2" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <p className="text-zinc-400 text-lg">No products found matching your criteria.</p>
              <button 
                onClick={() => {setFilter('all'); setSearchQuery('');}}
                className="mt-4 text-beige-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;
