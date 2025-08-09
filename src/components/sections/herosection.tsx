
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ChevronDown, Download, Mail, Github, Linkedin } from 'lucide-react'

export function HeroSection() {
      const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden md:mt-7">
     
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            animate={{
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
        
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400"></div>
                <span className="text-cyan-400 font-medium tracking-wider">HELLO, I'M</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent">
                  Sneha
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  Ghoshal
                </span>
              </h1>
              
              <div className="space-y-2">
                <p className="text-2xl md:text-3xl font-semibold text-cyan-400">
                  Full Stack Developer
                </p>
                <p className="text-lg text-white/70 max-w-lg">
                  BCA Graduate specializing in React.js, Next.js, Node.js & Python. 
                  Creating digital experiences that matter.
                </p>
              </div>
            </motion.div>

      
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                data-cursor="pointer"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-white/20 text-white hover:bg-white/10 px-8 py-4 rounded-full font-semibold backdrop-blur-sm"
                data-cursor="pointer"
              >
                <Mail className="mr-2 h-5 w-5" />
                Let's Talk
              </Button>
            </motion.div>

           
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.8 }}
  className="flex space-x-6"
>
  <motion.a
    href="https://github.com/snehaghos"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1, y: -2 }}
    className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300"
    data-cursor="pointer"
    aria-label="GitHub"
  >
    <Github size={20} />
  </motion.a>
  <motion.a
    href="https://www.linkedin.com/in/sneha-ghoshal-aa4459327/"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1, y: -2 }}
    className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300"
    data-cursor="pointer"
    aria-label="LinkedIn"
  >
    <Linkedin size={20} />
  </motion.a>
  <motion.a
    href="mailto:snehaghoshal577@gmail.com"
    whileHover={{ scale: 1.1, y: -2 }}
    className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300"
    data-cursor="pointer"
    aria-label="Email"
  >
    <Mail size={20} />
  </motion.a>
</motion.div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
        
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 opacity-50"
                style={{
                  background: 'conic-gradient(from 0deg, #06b6d4, #8b5cf6, #ec4899, #06b6d4)',
                  padding: '2px',
                  borderRadius: '50%',
                }}
              >
                <div className="w-full h-full bg-slate-900 rounded-full"></div>
              </motion.div>
           
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-80 h-80 mx-auto"
              >
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-cyan-400/20 via-purple-500/20 to-pink-500/20 backdrop-blur-sm"></div>
                <img
                  src="/images/me.jpg"
                  alt="Sneha Ghoshal"
                  className="relative z-10 w-full h-full rounded-full object-cover border-4 border-white/10"
                />
                
         
                {[
                  { name: 'React', pos: 'top-4 right-4', delay: 0 },
                  { name: 'Next.js', pos: 'bottom-4 left-4', delay: 0.5 },
                  { name: 'Node.js', pos: 'top-4 left-4', delay: 1 },
                  { name: 'Python', pos: 'bottom-4 right-4', delay: 1.5 },
                ].map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: tech.delay, duration: 0.5 }}
                    whileHover={{ scale: 1.2 }}
                    className={`absolute ${tech.pos} w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-xs font-bold text-white border border-white/20`}
                  >
                    {tech.name}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

   
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToAbout}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/60 hover:text-white transition-colors flex flex-col items-center space-y-2"
            data-cursor="pointer"
          >
            <span className="text-sm font-medium tracking-wider">SCROLL</span>
            <ChevronDown size={24} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}