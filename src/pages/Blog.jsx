import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/mockData';
import { Calendar, ArrowRight, User } from 'lucide-react';

const Blog = () => {
  return (
    <div className="pt-24 min-h-screen bg-zinc-50">
      <section className="bg-white py-20 border-b border-zinc-200">
        <div className="container-custom text-center space-y-4">
          <h1 className="text-5xl font-display font-bold">News & Design Blog</h1>
          <div className="h-1 w-20 bg-beige-600 mx-auto"></div>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg">
            Stay updated with the latest trends in interior design, tile maintenance, and company news.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-zinc-100"
              >
                <Link to={`/blog/${post.id}`} className="block h-64 overflow-hidden relative">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-zinc-900 border border-zinc-100">
                    Design
                  </div>
                </Link>
                <div className="p-8 space-y-4 flex-grow flex flex-col">
                  <div className="flex items-center text-xs text-zinc-400 space-x-4">
                    <span className="flex items-center"><Calendar size={14} className="mr-1" /> {post.date}</span>
                    <span className="flex items-center"><User size={14} className="mr-1" /> Admin</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold leading-tight group-hover:text-beige-600">
                    <Link to={`/blog/${post.id}`} className="hover:text-beige-600 transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-zinc-500 leading-relaxed flex-grow">
                    {post.excerpt}
                  </p>
                  <Link 
                    to={`/blog/${post.id}`} 
                    className="inline-flex items-center text-sm font-bold text-zinc-900 hover:text-beige-600 transition-colors pt-4 group"
                  >
                    Read More <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
