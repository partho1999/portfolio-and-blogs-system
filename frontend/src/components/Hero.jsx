'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaDownload } from 'react-icons/fa';
import { fetchActiveProfilePicture } from '../lib/api';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://127.0.0.1:8000';

const Hero = () => {
  const [profilePicture, setProfilePicture] = useState({
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face',
    alt: 'Partho Protim Sarkar'
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfilePicture = async () => {
      try {
        setIsLoading(true);
        const data = await fetchActiveProfilePicture();
        setProfilePicture(data);
      } catch (error) {
        console.error('Failed to load profile picture:', error);
        // Don't set any fallback data, just log the error
      } finally {
        setIsLoading(false);
      }
    };

    loadProfilePicture();
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-full opacity-20 blur-3xl"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-full opacity-20 blur-3xl"
        />
        <motion.div
          animate={{ 
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full opacity-30 blur-2xl"
        />
      </div>

      <div className="container-custom section-padding relative z-10">
        <motion.div 
          className="grid lg:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Side - Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-blue-400/20 shadow-lg"
            >
              <motion.div 
                className="w-2 h-2 bg-green-500 rounded-full mr-3"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-medium text-gray-300">Available for opportunities</span>
            </motion.div>

            {/* Main heading */}
            <div className="space-y-4">
              <motion.h1
                variants={itemVariants}
                className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
              >
                <span className="text-gray-100">Hi, I'm </span>
                <motion.span 
                  className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                >
                  Partho
                </motion.span>
              </motion.h1>
              
              <motion.h2
                variants={itemVariants}
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-200"
              >
                Software Engineer
              </motion.h2>
            </div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-300 max-w-2xl lg:max-w-none leading-relaxed"
            >
              Crafting digital experiences with 4+ years of expertise in Python and JavaScript. 
              I transform ideas into scalable solutions that make a real impact.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-8 py-6"
            >
              {[
                { number: "4+", label: "Years Experience" },
                { number: "20+", label: "Projects Completed" },
                { number: "100%", label: "Client Satisfaction" }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div 
                    className="text-2xl font-bold text-blue-400"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => scrollToSection('#contact')}
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Work Together
                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('#projects')}
                className="group border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
                <FaDownload className="group-hover:translate-y-1 transition-transform duration-300" />
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center lg:justify-start space-x-6 pt-4"
            >
              {[
                { href: "https://github.com/partho1999", icon: <FaGithub size={20} /> },
                { href: "https://www.linkedin.com/in/partho-protim-sarkar/", icon: <FaLinkedin size={20} /> },
                { href: "mailto:sarker624452@gmail.com", icon: <FaEnvelope size={20} /> }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-gray-600 hover:border-blue-400 transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
                  whileHover={{ y: -5, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-gray-300 group-hover:text-blue-400 transition-colors duration-300">
                    {social.icon}
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.0, delay: 0.4 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Main profile image with new frame structure */}
              <div className="relative">
                {/* Outer decorative frame */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl transform rotate-3 scale-105 opacity-20"
                  animate={{ rotate: [3, -3, 3] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                
                {/* Main image container */}
                <motion.div 
                  className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-700 transform -rotate-1"
                  whileHover={{ scale: 1.05, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isLoading ? (
                    <div className="w-full h-full bg-gray-700 animate-pulse flex items-center justify-center">
                      <div className="text-gray-400">Loading...</div>
                    </div>
                  ) : profilePicture.image_url ? (
                    <img
                      src={`${BACKEND_URL}${profilePicture.image_url}`}
                      alt={"Partho Protim Sarkar"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                      <div className="text-gray-400 text-center">
                        <div className="text-lg mb-2">Image not available</div>
                        <div className="text-sm">Check console for error details</div>
                      </div>
                    </div>
                  )}
                  
                  {/* Inner decorative border */}
                  <div className="absolute inset-0 border-2 border-white/30 rounded-2xl"></div>
                </motion.div>
                
                {/* Corner accent elements */}
                {[
                  { pos: "-top-2 -left-2", color: "bg-blue-500" },
                  { pos: "-top-2 -right-2", color: "bg-purple-500" },
                  { pos: "-bottom-2 -left-2", color: "bg-purple-500" },
                  { pos: "-bottom-2 -right-2", color: "bg-blue-500" }
                ].map((corner, index) => (
                  <motion.div
                    key={index}
                    className={`absolute ${corner.pos} w-6 h-6 ${corner.color} rounded-full border-2 border-gray-700 shadow-lg`}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, delay: index * 0.5, repeat: Infinity }}
                  />
                ))}
              </div>
              
              {/* Status indicator */}
              <motion.div 
                className="absolute -bottom-4 -right-4 w-16 h-16 bg-green-500 rounded-full border-4 border-gray-700 flex items-center justify-center shadow-lg"
                variants={pulseVariants}
                animate="animate"
              >
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </motion.div>

              {/* Floating elements */}
              {[
                { pos: "-top-6 -left-6", text: "JS", color: "from-blue-500 to-blue-600", delay: 0 },
                { pos: "-bottom-6 -left-6", text: "PY", color: "from-purple-500 to-purple-600", delay: 1 },
                { pos: "top-1/2 -right-8", text: "AI", color: "from-blue-400 to-blue-500", delay: 0.5 }
              ].map((element, index) => (
                <motion.div
                  key={index}
                  className={`absolute ${element.pos} w-12 h-12 bg-gradient-to-br ${element.color} rounded-2xl shadow-lg flex items-center justify-center`}
                  variants={floatingVariants}
                  animate="animate"
                  transition={{ delay: element.delay }}
                >
                  <span className="text-white font-bold text-sm">{element.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center space-y-2"
        >
          <span className="text-sm text-gray-400 font-medium">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-gray-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero; 