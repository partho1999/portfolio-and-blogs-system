'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUniversity, FaCalendarAlt, FaMapMarkerAlt, FaAward } from 'react-icons/fa';

const Education = () => {
  const education = [
    {
      id: 1,
      degree: "Master of Computer Science",
      institution: "Indian Institute of Technology (IIT)",
      duration: "2020 - 2022",
      location: "Mumbai, India",
      description: "Specialized in Software Engineering and Artificial Intelligence. Completed thesis on 'Machine Learning Applications in Software Development'.",
      achievements: [
        "Graduated with Distinction",
        "Published 3 research papers in international conferences",
        "Led the Computer Science Student Association",
        "Completed internship at Google India"
      ],
      courses: ["Advanced Algorithms", "Machine Learning", "Software Architecture", "Data Science", "Cloud Computing", "Distributed Systems"],
      category: "graduate"
    },
    {
      id: 2,
      degree: "Bachelor of Technology in Computer Science",
      institution: "National Institute of Technology (NIT)",
      duration: "2016 - 2020",
      location: "Delhi, India",
      description: "Comprehensive study of computer science fundamentals with focus on programming, data structures, and software development.",
      achievements: [
        "First Class with Distinction",
        "Best Final Year Project Award",
        "Technical Lead of Coding Club",
        "Participated in 10+ hackathons"
      ],
      courses: ["Data Structures", "Object-Oriented Programming", "Database Systems", "Computer Networks", "Operating Systems", "Web Development"],
      category: "undergraduate"
    },
    {
      id: 3,
      degree: "High School Diploma",
      institution: "Delhi Public School",
      duration: "2014 - 2016",
      location: "Delhi, India",
      description: "Science stream with Mathematics and Computer Science as core subjects. Developed strong foundation in logical thinking and problem-solving.",
      achievements: [
        "School Topper in Computer Science",
        "District level coding competition winner",
        "Member of Science Club",
        "Represented school in national competitions"
      ],
      courses: ["Mathematics", "Physics", "Chemistry", "Computer Science", "English", "Hindi"],
      category: "school"
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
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

  const iconVariants = {
    hidden: { rotate: -180, scale: 0 },
    visible: {
      rotate: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    },
    hover: {
      rotate: 360,
      scale: 1.1,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="education" className="section-padding bg-gray-900">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Education
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            My academic journey that has shaped my expertise in software development.
          </motion.p>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h3 
            className="text-2xl font-bold text-white mb-8 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Academic Journey
          </motion.h3>
          
          <div className="space-y-12">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline connector */}
                {index < education.length - 1 && (
                  <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-blue-500/30 hidden lg:block" />
                )}

                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Timeline dot and degree info */}
                  <div className="flex items-start space-x-4 lg:w-1/3">
                    <motion.div 
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      variants={iconVariants}
                      whileHover="hover"
                    >
                      <FaGraduationCap size={24} />
                    </motion.div>
                    <div className="flex-1">
                      <motion.h3 
                        className="text-xl font-bold text-white mb-1"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        {edu.degree}
                      </motion.h3>
                      <motion.div 
                        className="flex items-center text-gray-300 mb-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <FaUniversity className="mr-2" />
                        <span className="font-medium">{edu.institution}</span>
                      </motion.div>
                      <motion.div 
                        className="flex items-center text-gray-400 text-sm mb-1"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <FaCalendarAlt className="mr-2" />
                        <span>{edu.duration}</span>
                      </motion.div>
                      <motion.div 
                        className="flex items-center text-gray-400 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <FaMapMarkerAlt className="mr-2" />
                        <span>{edu.location}</span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Education details */}
                  <div className="lg:w-2/3">
                    <motion.div 
                      className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700"
                      variants={cardVariants}
                      whileHover="hover"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <motion.p 
                          className="text-gray-300"
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          {edu.description}
                        </motion.p>
                        
                      </div>
                      
                      <div className="mb-4">
                        <motion.h4 
                          className="font-semibold text-white mb-2 flex items-center"
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <FaAward className="mr-2 text-yellow-400" />
                          Key Achievements:
                        </motion.h4>
                        <motion.ul 
                          className="space-y-1"
                          variants={containerVariants}
                        >
                          {edu.achievements.map((achievement, idx) => (
                            <motion.li 
                              key={idx}
                              className="text-gray-300 text-sm flex items-start"
                              variants={itemVariants}
                              whileHover={{ x: 5 }}
                              transition={{ duration: 0.2 }}
                            >
                              <span className="text-blue-400 mr-2">•</span>
                              {achievement}
                            </motion.li>
                          ))}
                        </motion.ul>
                      </div>

                      <div>
                        <motion.h4 
                          className="font-semibold text-white mb-2"
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.9 + index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          Key Courses:
                        </motion.h4>
                        <motion.div 
                          className="flex flex-wrap gap-2"
                          variants={containerVariants}
                        >
                          {edu.courses.map((course, idx) => (
                            <motion.span
                              key={idx}
                              variants={itemVariants}
                              whileHover={{ scale: 1.05, y: -2 }}
                              className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-medium rounded-full border border-blue-500/30"
                            >
                              {course}
                            </motion.span>
                          ))}
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education; 