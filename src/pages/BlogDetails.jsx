import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/mockData';
import { Calendar, User, ArrowLeft, Share2, MessageSquare } from 'lucide-react';

const BlogDetails = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h2 className="text-2xl font-bold">Article not found</h2>
        <Link to="/blog" className="text-beige-600 hover:underline mt-4 block">Back to blog</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Article Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="container-custom relative z-10 text-center text-white space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center space-x-4 text-sm font-medium opacity-80"
          >
            <span>Design Trends</span>
            <span>•</span>
            <span>{post.date}</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold max-w-4xl mx-auto leading-tight"
          >
            {post.title}
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="container-custom max-w-4xl">
          <div className="flex justify-between items-center mb-12 border-b border-zinc-100 pb-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-beige-100 flex items-center justify-center font-bold text-beige-700">
                A
              </div>
              <div>
                <p className="font-bold text-zinc-900">Admin Author</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest">Industry Expert</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 transition-colors">
                <Share2 size={18} className="text-zinc-500" />
              </button>
              <button className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 transition-colors">
                <MessageSquare size={18} className="text-zinc-500" />
              </button>
            </div>
          </div>

          <div className="prose prose-lg prose-zinc max-w-none text-zinc-600 leading-relaxed space-y-8">
            <p className="text-xl text-zinc-900 font-medium">
              Tiles are more than just functional surfaces; they are the canvas upon which interior dreams are built. In this article, we'll explore why choosing the right design is crucial for your next project.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <h2 className="text-3xl font-display font-bold text-zinc-900 pt-6">The Importance of Material Selection</h2>
            <p>
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6199f7d009?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Interior design example"
              className="rounded-3xl shadow-xl w-full my-12"
            />
            <p>
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
            </p>
          </div>

          <div className="mt-20 pt-12 border-t border-zinc-100 flex justify-between items-center">
            <Link to="/blog" className="inline-flex items-center font-bold text-zinc-900 hover:text-beige-600 transition-colors">
              <ArrowLeft size={18} className="mr-2" /> Back to All Posts
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-zinc-400">Next Post</span>
              <ArrowLeft size={18} className="rotate-180" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
