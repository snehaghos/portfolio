'use client'

import { HeroSection } from '@/components/sections/herosection'
import { SkillsSection } from '@/components/sections/skills-section'
import { EducationSection } from '@/components/sections/education-section'



export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">

      <main>
        <HeroSection />
        <SkillsSection />
        <EducationSection />
      </main>
    </div>
  )
}
