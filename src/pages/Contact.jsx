import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import contactHero from '../assets/contact_hero.jpg';

const Contact = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="relative h-[250px] flex items-center justify-center overflow-hidden">
        <img src={contactHero} alt="Contact Sorona Tiles" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="container-custom relative z-10 text-center space-y-4">
          <h1 className="text-5xl font-display font-bold text-white">Contact Us</h1>
          <div className="h-1 w-20 bg-beige-600 mx-auto"></div>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Have a question or planning a project? Reach out to our team of experts today.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-display font-bold">Get In Touch</h2>
                <p className="text-zinc-500 leading-relaxed">
                  Whether you're looking for a specific tile design or need a full consultation for your commercial project, we're here to help.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-beige-100 rounded-2xl flex items-center justify-center shrink-0 text-beige-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 text-lg">Our Location</h4>
                    <p className="text-zinc-500">Shree Nilkanth Industries8-A, National Highway, Jambudiya,Near Dariyalal Resort Morbi - 363 642</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-beige-100 rounded-2xl flex items-center justify-center shrink-0 text-beige-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 text-lg">Call Us</h4>
                    <p className="text-zinc-500">+91 9876543210</p>
                    <p className="text-zinc-500">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-beige-100 rounded-2xl flex items-center justify-center shrink-0 text-beige-600">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 text-lg">Email Us</h4>
                    <p className="text-zinc-500">info@soronatiles.com</p>
                    <p className="text-zinc-500">support@soronatiles.com</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-zinc-100 space-y-6">
                <h4 className="font-bold text-zinc-900">Follow Us</h4>
                <div className="flex space-x-4">
                  {[Mail, MessageCircle, Phone].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-400 hover:bg-beige-600 hover:text-white transition-all shadow-sm">
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-10 shadow-2xl ring-1 ring-zinc-100">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">First Name</label>
                    <input type="text" className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-beige-500" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Last Name</label>
                    <input type="text" className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-beige-500" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Email Address</label>
                  <input type="email" className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-beige-500" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Phone Number</label>
                  <input type="tel" className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-beige-500" placeholder="+1 (234) 567-890" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Your Message</label>
                  <textarea rows={5} className="w-full bg-zinc-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-beige-500" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="w-full btn-primary py-4 flex items-center justify-center space-x-2">
                  <Send size={20} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Integration (Placeholder) */}
      <section className="h-[500px] w-full bg-zinc-200 relative grayscale hover:grayscale-0 transition-all duration-700">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215154432103!2d-73.9850966!3d40.758895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480293%3A0x5170f40af591604!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1713346515435!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy"
        ></iframe>
        <div className="absolute top-10 left-10 glass-card p-6 hidden md:block">
          <p className="font-bold text-zinc-900">Sorona Tiles Location</p>
          <p className="text-zinc-500 text-sm">Open until 7:00 PM</p>
           <a href="https://maps.google.com" target="_blank" className="mt-4 inline-block text-beige-600 font-bold text-sm hover:underline">Get Directions</a>
        </div>
      </section>

      {/* Floating WhatsApp Action */}
      <section className="py-20 bg-beige-100">
        <div className="container-custom text-center space-y-8">
          <h2 className="text-3xl font-display font-bold">Prefer to chat on WhatsApp?</h2>
          <p className="text-zinc-500">Our customer service team is available for instant replies on WhatsApp.</p>
          <a href="https://wa.me/1234567890" className="inline-flex items-center space-x-3 bg-[#25D366] text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-[#128C7E] transition-colors">
            <MessageCircle size={24} fill="currentColor" />
            <span>Start WhatsApp Chat</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
