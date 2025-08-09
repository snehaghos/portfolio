'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { title } from 'process'
import { useRef, useState } from 'react'

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState('frontend')

  const skillCategories = {
    frontend: {
      title: 'Frontend',
      skills: [
        { name: 'React.js', level: 85, color: 'from-blue-400 to-blue-600' },
        { name: 'Next.js', level: 60, color: 'from-gray-400 to-gray-600' },
        { name: 'TypeScript', level: 58, color: 'from-blue-500 to-blue-700' },
        { name: 'Tailwind CSS', level: 90, color: 'from-cyan-400 to-cyan-600' },
        { name: 'Framer Motion', level: 85, color: 'from-purple-400 to-purple-600' },
      ]
    },
    backend: {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 87, color: 'from-green-400 to-green-600' },
        { name: 'Python', level: 72, color: 'from-yellow-400 to-yellow-600' },
        { name: 'Express.js', level: 65, color: 'from-gray-400 to-gray-600' },
        { name: 'MongoDB', level: 80, color: 'from-green-500 to-green-700' },
        { name: 'PostgreSQL', level: 78, color: 'from-blue-500 to-blue-700' },
      ]
    },
    languages:{
      title: 'Languages',
      skills: [
        {name:'c', level: 80, color: 'from-green-400 to-green-600'},
        {name:'c++', level: 70, color: 'from-blue-400 to-blue-600'},
        {name:'java', level: 60, color: 'from-yellow-400 to-yellow-600'},
        {name:'python', level: 90, color: 'from-purple-400 to-purple-600'},
        {name:'javascript', level: 85, color: 'from-cyan-400 to-cyan-600'},
      ]
    },
    tools: {
      title: 'Tools & Others',
      skills: [
        { name: 'Git & GitHub', level: 90, color: 'from-orange-400 to-orange-600' },
        { name: 'Docker', level: 75, color: 'from-blue-400 to-blue-600' },
        { name: 'Photoshop', level: 70, color: 'from-yellow-500 to-orange-500' },
        { name: 'Figma', level: 88, color: 'from-purple-400 to-pink-400' },
        { name: 'VS Code', level: 95, color: 'from-blue-500 to-blue-700' },
      ]
    }
    
  }

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
      <div className="absolute top-40 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400"></div>
            <span className="text-cyan-400 font-medium tracking-wider">SKILLS & EXPERTISE</span>
            <div className="w-12 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Technical
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Arsenal
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-16"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-2 border border-white/10">
            {Object.entries(skillCategories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  activeCategory === key
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
                data-cursor="pointer"
              >
                {category.title}
              </button>
            ))}
          </div>
        </motion.div>

      
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-semibold text-lg">{skill.name}</span>
                  <span className="text-cyan-400 font-bold">{skill.level}%</span>
                </div>
                
                <div className="relative">
                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </motion.div>
                  </div>
                  
                  {/* Glow Effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                    className={`absolute top-0 left-0 h-3 bg-gradient-to-r ${skill.color} rounded-full blur-sm opacity-50 group-hover:opacity-75 transition-opacity duration-300`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      
        
      </div>
    </section>
  )
}
