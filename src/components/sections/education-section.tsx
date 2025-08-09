'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, Calendar } from 'lucide-react'

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const education = [
    {
      degree: "Bachelor of Computer Applications (B.C.A)",
      school: "Techno India University",
      year: "2023 - 2027 (Currently in 3rd Year, 5th Semester)",
      description: "Undergraduate program focusing on computer science, software development, and IT applications. Currently pursuing advanced coursework in programming, web technologies, and database systems.",
      achievements: [
        "Currently maintaining a CGPA of 9.06",
        "Consistent academic performance"
      ]
    },
    {
      degree: "Higher Secondary Education (Class 12)",
      school: "Labanhrad Vidyapith for Girls",
      year: "2023",
      description: "Completed Higher Secondary Education with a focus on Science.",
      achievements: [
        "Achieved 87% ",
 
      ]
    },
    {
      degree: "Secondary Examination (Class 10)",
      school: "Labanhrad Vidyapith for Girls",
      year: "2021",
      description: "Successfully completed Secondary Education with an excellent academic record.",
      achievements: [
        "Achieved 91% ",
      ]
    }
  ]

  const certifications = [
    "Cohort 9: Google genearative AI virtual internship",
    "Microsoft Cloud Fundamentals for Azure Professionals",
    "Cohort 11: Alterx Data Science Virtual Internship",
    
  ]

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            Education & Certifications
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
         
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center">
              <GraduationCap className="mr-3 text-blue-600" />
              Education
            </h3>
            
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-2">
                      {edu.degree}
                    </h4>
                    <p className="text-blue-600 font-semibold text-lg">
                      {edu.school}
                    </p>
                  </div>
                  <div className="flex items-center text-slate-500 bg-white px-3 py-1 rounded-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">{edu.year}</span>
                  </div>
                </div>
                
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {edu.description}
                </p>
                
                <div className="space-y-2">
                  <h5 className="font-semibold text-slate-800 flex items-center">
                    <Award className="w-4 h-4 mr-2 text-yellow-500" />
                    Achievements
                  </h5>
                  <ul className="space-y-1">
                    {edu.achievements.map((achievement, i) => (
                      <li key={i} className="text-slate-600 flex items-center">
                        <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>

       
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center">
              <Award className="mr-3 text-blue-600" />
              Certifications
            </h3>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-blue-500"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-slate-800 font-medium">{cert}</span>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                </motion.div>
              ))}
            </div>

         
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white"
            >
              <h4 className="text-lg font-bold mb-2">Continuous Learning</h4>
              <p className="text-blue-100">
                I'm committed to staying current with the latest technologies and best practices 
                in web development through continuous learning and professional development.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
