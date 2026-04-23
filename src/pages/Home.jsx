import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Shield, Award, Sparkles, ArrowRight } from 'lucide-react';
import { categories, products, testimonials } from '../data/mockData';
import modernLivingImg from '../assets/modern_living.jpg';
import eleganceImg from '../assets/elegance.jpg';
import stylishImg from '../assets/BRAZILLIAN BLUE.jpg';

// Images removed as they are now in main.jsx

const Home = () => {
  const heroSlides = [
    {
      image: modernLivingImg,
      title: 'Premium Tiles for Modern Living',
      subtitle: 'Exquisite designs that redefine your space'
    },
    {
      image: eleganceImg,
      title: 'Elegance in Every Detail',
      subtitle: 'From classic marble to contemporary patterns'
    },
    {
      image: stylishImg,
      title: 'Durable & Stylish Solutions',
      subtitle: 'Quality tiles built to last a lifetime'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Slider */}
      <section className="relative h-screen">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop={true}
          speed={2000}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            el: '.swiper-pagination-custom',
          }}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          className="h-full w-full relative group"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-full w-full">
                <img src={slide.image} alt={slide.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="container-custom text-center text-white space-y-8">
                    <motion.h1
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="text-5xl md:text-7xl font-display font-bold leading-tight text-white"
                    >
                      {slide.title}
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="text-xl md:text-2xl font-light max-w-2xl mx-auto"
                    >
                      {slide.subtitle}
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                      <Link to="/products" className="btn-primary flex items-center">
                        View Products <ArrowRight size={18} className="ml-2" />
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Custom Navigation Buttons */}
                <button className="swiper-button-prev-custom absolute left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <button className="swiper-button-next-custom absolute right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                </button>

                {/* Custom Pagination Container */}
                <div className="swiper-pagination-custom absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-display font-bold">Featured Categories</h2>
            <div className="h-1 w-20 bg-beige-600 mx-auto"></div>
            <p className="text-zinc-500 max-w-xl mx-auto">Discover our curated selection of premium tiles for every application.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat) => (
              <Link to={`/products?cat=${cat.id}`} key={cat.id} className="group relative h-80 rounded-2xl overflow-hidden block">
                <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-display font-bold mb-2 text-white">{cat.name}</h3>
                  <div className="flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-beige-50">
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="About Sorona Tiles" className="rounded-2xl shadow-2xl relative z-10" />
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-beige-200 rounded-2xl -z-0 hidden md:block" />
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-display font-bold">Leading the Way in Tile Innovation</h2>
            <p className="text-zinc-600 leading-relaxed">
              Sorona Tiles has been a trusted name in the industry for over two decades. We source only the finest materials from around the globe to ensure our customers receive products that are not only beautiful but also built to last.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <h4 className="text-3xl font-bold text-beige-700">20+</h4>
                <p className="text-sm font-medium text-zinc-500">Years Experience</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-3xl font-bold text-beige-700">500+</h4>
                <p className="text-sm font-medium text-zinc-500">Designs Available</p>
              </div>
            </div>
            <Link to="/about" className="btn-secondary inline-flex items-center">
              Learn More About Us <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-6 group">
              <div className="w-16 h-16 bg-beige-100 rounded-2xl flex items-center justify-center mx-auto transition-colors group-hover:bg-beige-600">
                <Shield className="text-beige-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold">Superior Quality</h3>
              <p className="text-zinc-500">Our tiles undergo rigorous testing to ensure they meet the highest standards of durability and finish.</p>
            </div>
            <div className="text-center space-y-6 group">
              <div className="w-16 h-16 bg-beige-100 rounded-2xl flex items-center justify-center mx-auto transition-colors group-hover:bg-beige-600">
                <Sparkles className="text-beige-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold">Exquisite Design</h3>
              <p className="text-zinc-500">We stay ahead of global interior trends to bring you the most stylish and contemporary designs.</p>
            </div>
            <div className="text-center space-y-6 group">
              <div className="w-16 h-16 bg-beige-100 rounded-2xl flex items-center justify-center mx-auto transition-colors group-hover:bg-beige-600">
                <Award className="text-beige-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold">Trusted Expertise</h3>
              <p className="text-zinc-500">Our team of experts provides personalized consultation to help you choose the perfect tiles for your space.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-zinc-50">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-display font-bold">New Arrivals</h2>
              <p className="text-zinc-500">Our latest collection of premium tiles.</p>
            </div>
            <Link to="/products" className="text-beige-700 font-semibold flex items-center hover:underline">
              View All Products <ArrowRight size={18} className="ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.slice(0, 3).map((product) => (
              <motion.div
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="h-72 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-beige-600">{product.category}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold">{product.name}</h3>
                  <p className="text-zinc-500 text-sm line-clamp-2">{product.description}</p>
                  <Link to={`/products/${product.id}`} className="block text-center py-3 border border-zinc-200 rounded-lg font-medium hover:bg-zinc-900 hover:text-white transition-colors">
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">What Our Clients Say</h2>
            <div className="h-1 w-20 bg-beige-600 mx-auto"></div>
          </div>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true }}
            className="pb-16"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="bg-beige-50 p-10 rounded-2xl h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex text-beige-500">
                      {[...Array(5)].map((_, i) => <Sparkles size={16} key={i} fill="currentColor" />)}
                    </div>
                    <p className="italic text-zinc-600 leading-relaxed text-lg">"{t.text}"</p>
                  </div>
                  <div className="mt-8">
                    <h4 className="font-bold text-zinc-900">{t.name}</h4>
                    <p className="text-sm text-zinc-500">{t.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-beige-700 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2" />
        <div className="container-custom text-center relative z-10 space-y-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold">Ready to Elevate Your Space?</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">Visit our location or browse our digital catalog to find the perfect tiles for your next project.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="bg-white text-beige-700 px-10 py-4 rounded-full font-bold hover:bg-beige-50 transition-colors">Start Browsing</Link>
            <Link to="/contact" className="border-2 border-white/30 px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">Book a Consultation</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
