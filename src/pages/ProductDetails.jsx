import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, MessageCircle, ChevronRight } from 'lucide-react';
import { products } from '../data/mockData';

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/products" className="text-beige-600 hover:underline mt-4 block">Back to products</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="container-custom py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-zinc-400 mb-8">
          <Link to="/" className="hover:text-zinc-600">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-zinc-600">Products</Link>
          <ChevronRight size={14} />
          <span className="text-zinc-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-zinc-100">
              <img src={product.image} alt={product.name} className="w-full h-auto object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="rounded-xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity ring-1 ring-zinc-100">
                  <img src={product.image} alt={product.name} className="w-full h-24 object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-beige-600 px-3 py-1 bg-beige-50 rounded-full">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-zinc-900">{product.name}</h1>
            </div>

            <p className="text-zinc-600 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Specs */}
            <div className="bg-zinc-50 rounded-3xl p-8 space-y-6">
              <h3 className="font-display font-bold text-xl border-b border-zinc-200 pb-4 text-zinc-900">Specifications</h3>
              <div className="grid grid-cols-2 gap-y-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-1">Material</p>
                  <p className="font-medium text-zinc-900">{product.specs.material}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-1">Finish</p>
                  <p className="font-medium text-zinc-900">{product.specs.finish}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-1">Size</p>
                  <p className="font-medium text-zinc-900">{product.specs.size}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-1">Availability</p>
                  <p className="font-medium text-green-600 flex items-center">
                    <CheckCircle2 size={16} className="mr-1" /> In Stock
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={`https://wa.me/1234567890?text=Hi! I am interested in the ${encodeURIComponent(product.name)} tile.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-primary flex items-center justify-center space-x-2"
              >
                <MessageCircle size={20} />
                <span> WhatsApp</span>
              </a>
              <Link to="/contact" className="flex-1 btn-secondary text-center">
                Contact Us
              </Link>
            </div>

            <div className="pt-8 border-t border-zinc-100 flex items-center space-x-6 text-sm text-zinc-500">
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={18} className="text-beige-600" />
                <span>Quality Tested</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={18} className="text-beige-600" />
                <span>Eco-Friendly</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={18} className="text-beige-600" />
                <span>Heat Resistant</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
