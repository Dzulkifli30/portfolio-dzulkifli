import { useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import JourneySection from './components/JourneySection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formState, setFormState] = useState('idle')

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormState('sent')
  }

  return (
    <div className="min-h-screen overflow-hidden bg-ink mx-5 ">
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((isOpen) => !isOpen)}
        onNavigate={scrollTo}
        email="dzulkiflicibinong@gmail.com"
      />

      <main className="w-full mx-auto max-w-6xl">
        <HeroSection onNavigate={scrollTo} />
        <AboutSection />
        <SkillsSection />
        <JourneySection />
        <ProjectsSection />
        <ContactSection formState={formState} onSubmit={handleSubmit} />
      </main>
      <Footer />
    </div>
  )
}

export default App
