'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaUser, FaTags, FaArrowLeft, FaBookmark, FaShare, FaEye, FaHeart } from 'react-icons/fa';
import Link from 'next/link';

const Blogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');

  const categories = [
    { id: 'all', name: 'All Posts', count: 12 },
    { id: 'javascript', name: 'JavaScript', count: 4 },
    { id: 'react', name: 'React.js', count: 3 },
    { id: 'python', name: 'Python', count: 2 },
    { id: 'ai', name: 'AI/ML', count: 2 },
    { id: 'webdev', name: 'Web Development', count: 1 }
  ];

  const blogs = [
    {
      id: 1,
      title: "Building Scalable React Applications with Modern Patterns",
      excerpt: "Learn how to structure large React applications using modern patterns like Compound Components, Render Props, and Custom Hooks. This comprehensive guide covers best practices for maintainable code.",
      content: "React has evolved significantly over the years, and with it, the patterns we use to build applications have also matured. In this post, we'll explore modern patterns that help create scalable, maintainable React applications...",
      author: "Partho Protim Sarkar",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "react",
      tags: ["React", "JavaScript", "Web Development", "Best Practices"],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
      views: 1247,
      likes: 89,
      featured: true
    },
    {
      id: 2,
      title: "Mastering JavaScript Async/Await: A Complete Guide",
      excerpt: "Deep dive into JavaScript's async/await syntax, error handling, and practical examples for real-world applications. Perfect for developers looking to improve their async programming skills.",
      content: "Async/await has revolutionized how we handle asynchronous operations in JavaScript. It provides a more readable and maintainable way to work with promises...",
      author: "Partho Protim Sarkar",
      date: "2024-01-10",
      readTime: "12 min read",
      category: "javascript",
      tags: ["JavaScript", "Async/Await", "Promises", "ES6+"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
      views: 2156,
      likes: 156,
      featured: false
    },
    {
      id: 3,
      title: "Python for Data Science: Essential Libraries and Techniques",
      excerpt: "Explore the essential Python libraries for data science including Pandas, NumPy, Matplotlib, and Scikit-learn. Practical examples and real-world use cases included.",
      content: "Python has become the de facto language for data science due to its rich ecosystem of libraries and tools. In this comprehensive guide, we'll explore the essential libraries...",
      author: "Partho Protim Sarkar",
      date: "2024-01-05",
      readTime: "15 min read",
      category: "python",
      tags: ["Python", "Data Science", "Pandas", "NumPy", "Machine Learning"],
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=400&fit=crop",
      views: 1893,
      likes: 134,
      featured: true
    },
    {
      id: 4,
      title: "Introduction to Machine Learning with TensorFlow.js",
      excerpt: "Get started with machine learning in the browser using TensorFlow.js. Learn how to build and deploy ML models directly in web applications.",
      content: "Machine learning is no longer confined to Python and specialized environments. With TensorFlow.js, you can now build and deploy ML models directly in the browser...",
      author: "Partho Protim Sarkar",
      date: "2023-12-28",
      readTime: "20 min read",
      category: "ai",
      tags: ["Machine Learning", "TensorFlow.js", "JavaScript", "AI"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      views: 3421,
      likes: 267,
      featured: false
    },
    {
      id: 5,
      title: "Advanced CSS Grid Layouts: Beyond the Basics",
      excerpt: "Take your CSS Grid skills to the next level with advanced techniques, responsive patterns, and creative layouts that will make your websites stand out.",
      content: "CSS Grid has revolutionized how we create layouts on the web. While the basics are powerful, there's a whole world of advanced techniques waiting to be explored...",
      author: "Partho Protim Sarkar",
      date: "2023-12-20",
      readTime: "10 min read",
      category: "webdev",
      tags: ["CSS", "Grid", "Web Design", "Frontend"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      views: 1567,
      likes: 98,
      featured: false
    },
    {
      id: 6,
      title: "Building RESTful APIs with Node.js and Express",
      excerpt: "Learn how to build robust, scalable RESTful APIs using Node.js and Express. Includes authentication, validation, error handling, and deployment strategies.",
      content: "RESTful APIs are the backbone of modern web applications. They enable seamless communication between frontend and backend systems...",
      author: "Partho Protim Sarkar",
      date: "2023-12-15",
      readTime: "18 min read",
      category: "javascript",
      tags: ["Node.js", "Express", "API", "Backend", "JavaScript"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
      views: 2987,
      likes: 203,
      featured: true
    },
    {
      id: 7,
      title: "React Performance Optimization: Best Practices",
      excerpt: "Discover proven techniques to optimize React application performance. From code splitting to memoization, learn how to make your apps faster and more efficient.",
      content: "Performance is crucial for user experience. A slow application can drive users away and impact your business metrics. In this guide, we'll explore various techniques...",
      author: "Partho Protim Sarkar",
      date: "2023-12-10",
      readTime: "14 min read",
      category: "react",
      tags: ["React", "Performance", "Optimization", "Web Development"],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
      views: 2234,
      likes: 178,
      featured: false
    },
    {
      id: 8,
      title: "Natural Language Processing with Python and NLTK",
      excerpt: "Explore the world of NLP using Python and the Natural Language Toolkit. Learn text processing, sentiment analysis, and language modeling techniques.",
      content: "Natural Language Processing (NLP) is a fascinating field that combines linguistics, computer science, and artificial intelligence...",
      author: "Partho Protim Sarkar",
      date: "2023-12-05",
      readTime: "16 min read",
      category: "ai",
      tags: ["Python", "NLP", "NLTK", "Machine Learning", "AI"],
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=400&fit=crop",
      views: 1876,
      likes: 145,
      featured: false
    },
    {
      id: 9,
      title: "Modern JavaScript ES6+ Features You Should Know",
      excerpt: "Master the essential ES6+ features that every JavaScript developer should know. From destructuring to modules, enhance your coding skills.",
      content: "JavaScript has evolved significantly with ES6 and subsequent versions. These new features make the language more powerful and expressive...",
      author: "Partho Protim Sarkar",
      date: "2023-11-30",
      readTime: "11 min read",
      category: "javascript",
      tags: ["JavaScript", "ES6+", "Modern JS", "Web Development"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
      views: 3456,
      likes: 289,
      featured: false
    },
    {
      id: 10,
      title: "State Management in React: Redux vs Context API",
      excerpt: "Compare Redux and Context API for state management in React applications. Learn when to use each approach and best practices for both.",
      content: "State management is a crucial aspect of React application development. Choosing the right state management solution can make or break your application...",
      author: "Partho Protim Sarkar",
      date: "2023-11-25",
      readTime: "13 min read",
      category: "react",
      tags: ["React", "Redux", "Context API", "State Management"],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
      views: 2678,
      likes: 198,
      featured: false
    },
    {
      id: 11,
      title: "Data Visualization with Python: Matplotlib and Seaborn",
      excerpt: "Learn how to create stunning data visualizations using Python's most popular libraries. From basic charts to complex statistical plots.",
      content: "Data visualization is an essential skill for data scientists and analysts. It helps communicate insights effectively and makes data more accessible...",
      author: "Partho Protim Sarkar",
      date: "2023-11-20",
      readTime: "17 min read",
      category: "python",
      tags: ["Python", "Data Visualization", "Matplotlib", "Seaborn", "Data Science"],
      image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=400&fit=crop",
      views: 1987,
      likes: 167,
      featured: false
    },
    {
      id: 12,
      title: "Web Security Best Practices for Developers",
      excerpt: "Essential security practices every web developer should implement. Protect your applications from common vulnerabilities and attacks.",
      content: "Web security is more important than ever. With increasing cyber threats, developers must be proactive about implementing security measures...",
      author: "Partho Protim Sarkar",
      date: "2023-11-15",
      readTime: "19 min read",
      category: "webdev",
      tags: ["Security", "Web Development", "Best Practices", "HTTPS", "Authentication"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      views: 3123,
      likes: 234,
      featured: false
    }
  ];

  // Filter and sort blogs
  const filteredBlogs = blogs
    .filter(blog => {
      const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'latest') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'popular') return b.views - a.views;
      if (sortBy === 'likes') return b.likes - a.likes;
      return 0;
    });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.02,
      y: -5,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <motion.div 
        className="bg-gray-800 border-b border-gray-700"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container-custom py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                href="/"
                className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-200"
              >
                <FaArrowLeft size={16} />
                <span>Back to Portfolio</span>
              </Link>
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white">Blog</h1>
              <p className="text-gray-300 mt-1">Thoughts, tutorials, and insights on software development</p>
            </div>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
        </div>
      </motion.div>

      <div className="container-custom py-8">
        {/* Search and Filters */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-200"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category.name} ({category.count})
                </motion.button>
              ))}
            </div>

            {/* Sort Options */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors duration-200"
            >
              <option value="latest">Latest</option>
              <option value="popular">Most Popular</option>
              <option value="likes">Most Liked</option>
            </select>
          </div>
        </motion.div>

        {/* Featured Posts */}
        {filteredBlogs.filter(blog => blog.featured).length > 0 && (
          <motion.div 
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Featured Posts</h2>
            <div className="grid md:grid-cols-2 gap-6">
                              {filteredBlogs
                .filter(blog => blog.featured)
                .slice(0, 2)
                .map((blog) => (
                  <Link key={blog.id} href={`/blog/${blog.id}`}>
                    <motion.div
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      whileHover="hover"
                      className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition-colors duration-300 cursor-pointer"
                    >
                      <div className="relative">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                          Featured
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center text-gray-400 text-sm mb-3">
                          <FaCalendarAlt className="mr-2" />
                          <span>{new Date(blog.date).toLocaleDateString()}</span>
                          <span className="mx-2">•</span>
                          <span>{blog.readTime}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="text-gray-300 mb-4 line-clamp-3">
                          {blog.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-400">
                            <span className="flex items-center">
                              <FaEye className="mr-1" />
                              {blog.views}
                            </span>
                            <span className="flex items-center">
                              <FaHeart className="mr-1" />
                              {blog.likes}
                            </span>
                          </div>
                          <div className="flex space-x-2">
                            <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors duration-200">
                              <FaBookmark size={16} />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors duration-200">
                              <FaShare size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
            </div>
          </motion.div>
        )}

        {/* All Posts */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            {selectedCategory === 'all' ? 'All Posts' : `${categories.find(c => c.id === selectedCategory)?.name}`}
            <span className="text-gray-400 text-lg ml-2">({filteredBlogs.length})</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredBlogs.map((blog) => (
                <Link key={blog.id} href={`/blog/${blog.id}`}>
                  <motion.div
                    variants={cardVariants}
                    layout
                    className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition-colors duration-300 cursor-pointer"
                  >
                    <div className="relative">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-48 object-cover"
                      />
                      {blog.featured && (
                        <div className="absolute top-4 right-4 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                          Featured
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center text-gray-400 text-sm mb-3">
                        <FaCalendarAlt className="mr-2" />
                        <span>{new Date(blog.date).toLocaleDateString()}</span>
                        <span className="mx-2">•</span>
                        <span>{blog.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-3 line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-gray-300 mb-4 line-clamp-3">
                        {blog.excerpt}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {blog.tags.slice(0, 3).map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-500/30"
                          >
                            {tag}
                          </span>
                        ))}
                        {blog.tags.length > 3 && (
                          <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">
                            +{blog.tags.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center">
                            <FaEye className="mr-1" />
                            {blog.views}
                          </span>
                          <span className="flex items-center">
                            <FaHeart className="mr-1" />
                            {blog.likes}
                          </span>
                        </div>
                        <div className="flex space-x-2">
                          <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors duration-200">
                            <FaBookmark size={14} />
                          </button>
                          <button className="p-2 text-blue-400 hover:text-blue-300 transition-colors duration-200">
                            Read More →
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </AnimatePresence>
          </div>

          {filteredBlogs.length === 0 && (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-gray-400 text-lg mb-4">No posts found</div>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Blogs; 