import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users, Rocket } from 'lucide-react';
import aboutImg from '../assets/about_location.jpg';

const About = () => {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-beige-50 py-20">
        <div className="container-custom text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-display font-bold"
          >
            Our Story
          </motion.h1>
          <div className="h-1 w-20 bg-beige-600 mx-auto"></div>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg">
            Dedicated to bringing premium quality and exceptional design to every home and commercial project since 2004.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-display font-bold">A Heritage of Excellence</h2>
              <p className="text-zinc-600 leading-relaxed text-lg">
                Sorona Tiles began with a simple vision: to provide homeowners and architects with access to the world's most beautiful and durable tiles. What started as a small local location has grown into a leading supplier of premium tiling solutions.
              </p>
              <p className="text-zinc-600 leading-relaxed text-lg">
                Our journey has been defined by a commitment to quality and an eye for aesthetics. We travel the globe to source materials that meet our exacting standards, from the quarries of Italy to the innovative manufacturing hubs of Spain and beyond.
              </p>
              <div className="flex items-center space-x-6 pt-4">
                <div className="bg-zinc-900 text-white p-6 rounded-2xl text-center min-w-[140px]">
                  <p className="text-4xl font-bold">22</p>
                  <p className="text-xs uppercase tracking-widest opacity-70">Years of Trust</p>
                </div>
                <div className="bg-beige-600 text-white p-6 rounded-2xl text-center min-w-[140px]">
                  <p className="text-4xl font-bold">12k+</p>
                  <p className="text-xs uppercase tracking-widest opacity-70">Projects Done</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={aboutImg} 
                alt="Our Location" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-beige-100 rounded-full -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-zinc-900 text-white">
        <div className="container-custom grid md:grid-cols-2 gap-16">
          <div className="bg-zinc-800 p-12 rounded-3xl space-y-6 border border-zinc-700">
            <div className="w-16 h-16 bg-beige-600/20 text-beige-500 rounded-2xl flex items-center justify-center">
              <Target size={32} />
            </div>
            <h3 className="text-3xl font-display font-bold">Our Mission</h3>
            <p className="text-zinc-400 leading-relaxed text-lg italic">
              "To inspire beautiful living by providing superior quality tiling solutions through innovation, integrity, and exceptional service."
            </p>
          </div>
          <div className="bg-zinc-800 p-12 rounded-3xl space-y-6 border border-zinc-700">
            <div className="w-16 h-16 bg-beige-600/20 text-beige-500 rounded-2xl flex items-center justify-center">
              <Eye size={32} />
            </div>
            <h3 className="text-3xl font-display font-bold">Our Vision</h3>
            <p className="text-zinc-400 leading-relaxed text-lg italic">
              "To be the first-choice partner for premium surfaces, recognized globally for our design aesthetics and commitment to excellence."
            </p>
          </div>
        </div>
      </section>

      {/* Why Customers Trust Us */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold">Why Choose Sorona</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: <Users />, title: "Expert Guidance", desc: "Our experienced consultants help you navigate the vast world of tile selections." },
              { icon: <Rocket />, title: "Fast Delivery", desc: "Our robust supply chain ensures your project timelines are never compromised." },
              { icon: <Award />, title: "Quality Guarantee", desc: "Every tile we sell is backed by our rigorous quality check process." }
            ].map((item, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="w-14 h-14 bg-beige-50 text-beige-600 rounded-full flex items-center justify-center mx-auto">
                  {React.cloneElement(item.icon, { size: 28 })}
                </div>
                <h4 className="text-xl font-bold font-display">{item.title}</h4>
                <p className="text-zinc-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const Award = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
);

export default About;
