import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { NAV_LINKS } from './data/portfolioData'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Certifications from './sections/Certifications'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id)
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    )

    sections.forEach((section) => observer.observe(section))

    const handleScrollBottom = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      if (nearBottom) {
        setActiveSection('contact')
      }
    }

    window.addEventListener('scroll', handleScrollBottom, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScrollBottom)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-navy focus:text-paper focus:rounded-sm focus:text-sm"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content" className="flex-1">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Certifications />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
