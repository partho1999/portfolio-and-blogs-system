'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaPython, FaJs, FaReact, FaNode, FaDatabase, FaCloud, 
  FaTools, FaCode, FaServer
} from 'react-icons/fa';
import { SiDjango, SiMongodb, SiPostgresql, SiDocker, SiAmazonaws } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <FaCode className="text-2xl text-blue-400" />,
      skills: [
        { name: "Python", level: 95, icon: <FaPython /> },
        { name: "JavaScript", level: 90, icon: <FaJs /> },
        { name: "TypeScript", level: 85, icon: <FaJs /> },
        { name: "HTML/CSS", level: 90, icon: <FaCode /> }
      ]
    },
    {
      title: "Frontend Development",
      icon: <FaReact className="text-2xl text-blue-400" />,
      skills: [
        { name: "React.js", level: 92, icon: <FaReact /> },
        { name: "Next.js", level: 85, icon: <FaReact /> },
        { name: "Tailwind CSS", level: 88, icon: <FaCode /> },
        { name: "Redux", level: 80, icon: <FaReact /> }
      ]
    },
    {
      title: "Backend Development",
      icon: <FaServer className="text-2xl text-blue-400" />,
      skills: [
        { name: "Node.js", level: 88, icon: <FaNode /> },
        { name: "Express.js", level: 85, icon: <FaNode /> },
        { name: "Django", level: 90, icon: <SiDjango /> },
        { name: "FastAPI", level: 82, icon: <FaPython /> }
      ]
    },
    {
      title: "Databases",
      icon: <FaDatabase className="text-2xl text-blue-400" />,
      skills: [
        { name: "PostgreSQL", level: 85, icon: <SiPostgresql /> },
        { name: "MongoDB", level: 80, icon: <SiMongodb /> },
        { name: "Redis", level: 75, icon: <FaDatabase /> },
        { name: "SQLite", level: 90, icon: <FaDatabase /> }
      ]
    },
    {
      title: "DevOps & Cloud",
      icon: <FaCloud className="text-2xl text-blue-400" />,
      skills: [
        { name: "Docker", level: 80, icon: <SiDocker /> },
        { name: "AWS", level: 75, icon: <SiAmazonaws /> },
        { name: "Git", level: 90, icon: <FaTools /> },
        { name: "CI/CD", level: 85, icon: <FaTools /> }
      ]
    },
    {
      title: "Tools & Others",
      icon: <FaTools className="text-2xl text-blue-400" />,
      skills: [
        { name: "VS Code", level: 95, icon: <FaCode /> },
        { name: "Postman", level: 85, icon: <FaTools /> },
        { name: "Jest", level: 80, icon: <FaTools /> },
        { name: "Figma", level: 70, icon: <FaTools /> }
      ]
    }
  ];

  const topSkills = [
    { name: "Python", level: 95, color: "from-blue-500 to-blue-600" },
    { name: "JavaScript", level: 90, color: "from-yellow-500 to-yellow-600" },
    { name: "React.js", level: 92, color: "from-cyan-500 to-cyan-600" },
    { name: "Node.js", level: 88, color: "from-green-500 to-green-600" },
    { name: "Django", level: 90, color: "from-green-600 to-green-700" },
    { name: "PostgreSQL", level: 85, color: "from-blue-600 to-blue-700" }
  ];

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const progressVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: {
        duration: 1.5,
        ease: "easeOut",
        delay: 0.5
      }
    })
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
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
      scale: 1.2,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="skills" className="section-padding bg-gray-900">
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
            Skills & Expertise
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            My technical skills and proficiency levels across various technologies and frameworks.
          </motion.p>
        </motion.div>

        {/* Top Skills with Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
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
            Core Competencies
          </motion.h3>
          <motion.div 
            className="grid md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {topSkills.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-colors duration-300"
              >
                <div className="flex justify-between items-center mb-2">
                  <motion.span 
                    className="font-semibold text-white"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {skill.name}
                  </motion.span>
                  <motion.span 
                    className="text-sm text-gray-400"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    custom={skill.level}
                    variants={progressVariants}
                    className={`h-3 rounded-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Skills by Category */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-colors duration-300"
            >
              <div className="flex items-center mb-4">
                <motion.div 
                  className="flex-shrink-0"
                  variants={iconVariants}
                  whileHover="hover"
                >
                  {category.icon}
                </motion.div>
                <motion.h3 
                  className="text-xl font-bold text-white ml-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {category.title}
                </motion.h3>
              </div>
              <motion.div 
                className="space-y-3"
                variants={containerVariants}
              >
                {category.skills.map((skill, idx) => (
                  <motion.div 
                    key={idx}
                    variants={itemVariants}
                    className="flex items-center justify-between"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center space-x-2">
                      <motion.span 
                        className="text-blue-400"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {skill.icon}
                      </motion.span>
                      <motion.span 
                        className="text-gray-300 font-medium"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + idx * 0.05 }}
                        viewport={{ once: true }}
                      >
                        {skill.name}
                      </motion.span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ 
                            duration: 1, 
                            delay: 0.5 + idx * 0.1,
                            ease: "easeOut"
                          }}
                          viewport={{ once: true }}
                          className="h-2 bg-blue-500 rounded-full"
                        />
                      </div>
                      <motion.span 
                        className="text-xs text-gray-400 w-8 text-right"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + idx * 0.1 }}
                        viewport={{ once: true }}
                      >
                        {skill.level}%
                      </motion.span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <motion.h3 
            className="text-2xl font-bold text-white mb-8 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Additional Skills
          </motion.h3>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              "REST APIs", "GraphQL", "Microservices", "Agile/Scrum", 
              "TDD", "Unit Testing", "Performance Testing", "Security Best Practices",
              "Linux", "Shell Scripting", "Webpack", "Babel", "ESLint", "Prettier",
              "Swagger", "JWT", "OAuth", "WebSockets", "Socket.io", "Redis",
              "Elasticsearch", "Kafka", "RabbitMQ", "Nginx", "PM2", "Helm"
            ].map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-center hover:shadow-lg transition-shadow duration-200 hover:border-blue-500 cursor-pointer"
              >
                <motion.span 
                  className="text-sm text-gray-300 font-medium"
                  whileHover={{ color: "#60A5FA" }}
                  transition={{ duration: 0.2 }}
                >
                  {skill}
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 