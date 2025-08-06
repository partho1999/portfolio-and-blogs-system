'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { fetchExperiences } from '../lib/api';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadExperiences = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchExperiences(5);
        if (data.success && data.experiences) {
          setExperiences(data.experiences);
        } else {
          setError('Failed to load experiences');
        }
      } catch (error) {
        console.error('Failed to load experiences:', error);
        setError('Failed to load experiences');
        // Don't set any fallback data, just log the error
      } finally {
        setIsLoading(false);
      }
    };

    loadExperiences();
  }, []);

  return (
    <section id="experience" className="section-padding bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Work Experience</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            My professional journey spanning 6+ years of software development experience across multiple organizations.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="space-y-12">
            {[1, 2, 3].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex items-start space-x-4 lg:w-1/3">
                    <div className="flex-shrink-0 w-16 h-16 bg-gray-700 rounded-full animate-pulse"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-6 bg-gray-700 rounded animate-pulse"></div>
                      <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                      <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                    </div>
                  </div>
                  <div className="lg:w-2/3">
                    <div className="bg-gray-900 rounded-lg p-6 shadow-lg border border-gray-700">
                      <div className="space-y-3">
                        <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                        <div className="h-4 bg-gray-700 rounded animate-pulse"></div>
                        <div className="h-4 bg-gray-700 rounded animate-pulse w-3/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="text-red-400 text-lg mb-4">Failed to load experiences</div>
            <button 
              onClick={() => window.location.reload()} 
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline connector */}
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-blue-500/30 hidden lg:block" />
              )}

              <div className="flex flex-col lg:flex-row gap-8">
                {/* Timeline dot and company info */}
                <div className="flex items-start space-x-4 lg:w-1/3">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {exp.position}
                    </h3>
                    <div className="flex items-center text-gray-300 mb-2">
                      <FaBriefcase className="mr-2" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center text-gray-400 text-sm mb-1">
                      <FaCalendarAlt className="mr-2" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-400 text-sm">
                      <FaMapMarkerAlt className="mr-2" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Experience details */}
                <div className="lg:w-2/3">
                  <div className="bg-gray-900 rounded-lg p-6 shadow-lg border border-gray-700">
                    <p className="text-gray-300 mb-4">
                      {exp.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-white mb-2">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-gray-300 text-sm flex items-start">
                            <span className="text-blue-400 mr-2">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-2">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-medium rounded-full border border-blue-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        )}

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          <div className="text-center p-6 bg-gray-900 rounded-lg shadow-lg border border-gray-700">
            <div className="text-3xl font-bold text-blue-400 mb-2">6+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
          <div className="text-center p-6 bg-gray-900 rounded-lg shadow-lg border border-gray-700">
            <div className="text-3xl font-bold text-blue-400 mb-2">5</div>
            <div className="text-gray-300">Companies Worked</div>
          </div>
          <div className="text-center p-6 bg-gray-900 rounded-lg shadow-lg border border-gray-700">
            <div className="text-3xl font-bold text-blue-400 mb-2">25+</div>
            <div className="text-gray-300">Projects Delivered</div>
          </div>
          <div className="text-center p-6 bg-gray-900 rounded-lg shadow-lg border border-gray-700">
            <div className="text-3xl font-bold text-blue-400 mb-2">15+</div>
            <div className="text-gray-300">Technologies Mastered</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience; 