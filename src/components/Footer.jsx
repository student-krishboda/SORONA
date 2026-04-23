import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-400 pt-20 pb-10">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-display font-bold tracking-tight text-white inline-flex">
            <img src={logo} alt="Sorona Tiles" className="h-10 w-auto object-contain brightness-0 invert" />
            <span>SORONA<span className="text-beige-500">TILES</span></span>
          </Link>
          <p className="text-sm leading-relaxed">
            Premium tiles for modern living. We provide high-quality flooring and wall solutions for residential and commercial projects.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-beige-600 transition-colors">
              <Mail size={18} className="text-white" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-beige-600 transition-colors">
              <Phone size={18} className="text-white" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-beige-600 transition-colors">
              <MapPin size={18} className="text-white" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-white font-display font-semibold text-lg">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-beige-500 transition-colors">About Us</Link></li>
            <li><Link to="/products" className="hover:text-beige-500 transition-colors">Our Products</Link></li>
            <li><Link to="/catalog" className="hover:text-beige-500 transition-colors">Our Catalogs</Link></li>
            <li><Link to="/blog" className="hover:text-beige-500 transition-colors">News & Blog</Link></li>
            <li><Link to="/contact" className="hover:text-beige-500 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="space-y-6">
          <h4 className="text-white font-display font-semibold text-lg">Categories</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/products?cat=floor" className="hover:text-beige-500 transition-colors">Floor Tiles</Link></li>
            <li><Link to="/products?cat=wall" className="hover:text-beige-500 transition-colors">Wall Tiles</Link></li>
            <li><Link to="/products?cat=kitchen" className="hover:text-beige-500 transition-colors">Kitchen Tiles</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-white font-display font-semibold text-lg">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-beige-500 shrink-0" />
              <span>Shree Nilkanth Industries8-A, National Highway, Jambudiya,Near Dariyalal Resort Morbi - 363 642</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-beige-500 shrink-0" />
              <span>+91 9876543210</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-beige-500 shrink-0" />
              <span>info@soronatiles.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-custom mt-20 pt-8 border-t border-zinc-800 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Sorona Tiles. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
