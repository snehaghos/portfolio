'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react'

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const timeline = [
    {
      type: 'education',
      title: 'Diploma in Web Development',
      organization: 'Visual College of Art & Design (VCA)',
      location: 'Vancouver, BC',
      period: '2023 - 2024',
      description: 'Comprehensive program covering full-stack development, UI/UX design, and modern web technologies.',
      achievements: [
        'Dean\'s List - Academic Excellence',
        'Best Final Project Award',
        'Outstanding Student Recognition'
      ],
      color: 'from-purple-400 to-pink-400'
    },
    {
      type: 'project',
      title: 'Freelance Web Developer',
      organization: 'Self-Employed',
      location: 'Remote',
      period: '2024 - Present',
      description: 'Building custom web applications and websites for clients across various industries.',
      achievements: [
        '10+ successful project deliveries',
        '100% client satisfaction rate',
        'Specialized in React & Next.js solutions'
      ],
      color: 'from-cyan-400 to-blue-400'
    }
  ]

  const certifications = [
    { name: 'React Developer Certification', issuer: 'Meta', year: '2024' },
    { name: 'Node.js Certified Developer', issuer: 'OpenJS Foundation', year: '2024' },
    { name: 'Python Programming Certificate', issuer: 'Python Institute', year: '2023' },
    { name: 'Responsive Web Design', issuer: 'freeCodeCamp', year: '2023' },
  ]

  return (
    <section id="experience" className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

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
            <span className="text-cyan-400 font-medium tracking-wider">EXPERIENCE & EDUCATION</span>
            <div className="w-12 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              My
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400"></div>
              
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="relative flex items-start space-x-8"
                  >
                    {/* Timeline Dot */}
                    <div className={`relative z-10 w-16 h-16 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center shadow-lg`}>
                      {item.type === 'education' ? (
                        <GraduationCap className="w-8 h-8 text-white" />
                      ) : (
                        <Award className="w-8 h-8 text-white" />
                      )}
                    </div>
                    
                    {/* Content Card */}
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="flex-1 bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300"
                    >
                      <div className="flex flex-wrap items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                          <p className={`text-lg font-semibold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                            {item.organization}
                          </p>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <div className="flex items-center text-white/60 bg-white/10 px-3 py-1 rounded-full">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span className="text-sm font-medium">{item.period}</span>
                          </div>
                          <div className="flex items-center text-white/60">
                            <MapPin className="w-4 h-4 mr-2" />
                            <span className="text-sm">{item.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-white/80 mb-6 leading-relaxed">
                        {item.description}
                      </p>
                      
                      <div className="space-y-3">
                        <h4 className="font-semibold text-white flex items-center">
                          <Award className="w-4 h-4 mr-2 text-yellow-400" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {item.achievements.map((achievement, i) => (
                            <li key={i} className="text-white/70 flex items-center">
                              <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Award className="mr-3 text-cyan-400" />
                Certifications
              </h3>
              
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-white text-sm leading-tight">{cert.name}</h4>
                      <span className="text-cyan-400 text-xs font-bold">{cert.year}</span>
                    </div>
                    <p className="text-white/60 text-xs">{cert.issuer}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Skills Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              <h3 className="text-xl font-bold text-white mb-4">Continuous Learning</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                Committed to staying current with the latest technologies and industry best practices through continuous learning and professional development.
              </p>
              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'Node.js', 'Python', 'TypeScript'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-xs font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
