import React from 'react'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import BackgroundFX from './components/BackgroundFX'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-noir-950 text-slate-100 overflow-x-hidden">
      {/* Global background effects */}
      <BackgroundFX />

      {/* UI Chrome */}
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
