'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, Github, Eye, Code, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      subtitle: "Full-Stack Solution",
      description: "A comprehensive e-commerce platform with advanced features including real-time inventory, payment processing, and admin analytics dashboard.",
      longDescription: "Built with Next.js and Node.js, featuring Stripe integration, MongoDB database, and responsive design. Includes user authentication, shopping cart, order management, and real-time notifications.",
      image: "/modern-ecommerce-interface.png",
      technologies: ["Next.js", "React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      category: "Full-Stack",
      stats: { users: "1.2K+", performance: "98%", uptime: "99.9%" }
    },
    {
      id: 2,
      title: "Task Management App",
      subtitle: "Collaborative Platform",
      description: "A modern task management application with real-time collaboration, drag-and-drop functionality, and team productivity analytics.",
      longDescription: "Features include real-time updates via Socket.io, drag-and-drop task organization, team collaboration tools, time tracking, and comprehensive reporting dashboard.",
      image: "/task-management-dashboard.png",
      technologies: ["React", "Node.js", "Socket.io", "PostgreSQL", "Redis"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      category: "Web App",
      stats: { teams: "500+", tasks: "10K+", efficiency: "85%" }
    },
    {
      id: 3,
      title: "Weather Analytics",
      subtitle: "Data Visualization",
      description: "Advanced weather analytics dashboard with predictive modeling, historical data analysis, and interactive visualizations.",
      longDescription: "Python-based application using machine learning for weather prediction, featuring interactive charts, historical data analysis, and API integrations with multiple weather services.",
      image: "/weather-analytics-dashboard.png",
      technologies: ["Python", "Flask", "Chart.js", "TensorFlow", "API Integration"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      category: "Data Science",
      stats: { accuracy: "94%", cities: "200+", predictions: "1M+" }
    },
    {
      id: 4,
      title: "Portfolio Website",
      subtitle: "Creative Showcase",
      description: "A stunning portfolio website showcasing modern design principles, smooth animations, and optimal performance metrics.",
      longDescription: "Built with Next.js and Framer Motion, featuring advanced animations, responsive design, SEO optimization, and performance scores of 100 across all metrics.",
      image: "/modern-portfolio-website.png",
      technologies: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      category: "Frontend",
      stats: { performance: "100%", accessibility: "100%", seo: "100%" }
    }
  ]

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
      <div className="absolute top-40 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 left-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>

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
            <span className="text-cyan-400 font-medium tracking-wider">FEATURED PROJECTS</span>
            <div className="w-12 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Creative
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Showcasing innovative projects that demonstrate technical expertise and creative problem-solving
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`group relative bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-500 ${
                project.featured ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  whileHover={{ scale: 1.05 }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-6 right-6 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center">
                    <Zap className="w-4 h-4 mr-2" />
                    Featured
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium border border-white/20">
                  {project.category}
                </div>

                {/* Hover Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: hoveredProject === project.id ? 1 : 0,
                    y: hoveredProject === project.id ? 0 : 20
                  }}
                  className="absolute bottom-6 left-6 right-6 flex gap-3"
                >
                  <Button 
                    size="sm" 
                    className="flex-1 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30"
                    data-cursor="pointer"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1 border-white/30 text-white hover:bg-white/20"
                    data-cursor="pointer"
                  >
                    <Code className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-cyan-400 font-semibold">{project.subtitle}</p>
                  </div>
                </div>

                <p className="text-white/80 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-sm font-medium border border-white/20 hover:bg-white/20 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        {value}
                      </div>
                      <div className="text-white/60 text-sm capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold backdrop-blur-sm"
            data-cursor="pointer"
          >
            <Github className="w-5 h-5 mr-2" />
            View All Projects on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
