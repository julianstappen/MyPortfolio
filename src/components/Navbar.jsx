import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      // Active section tracking
      const sections = ['about', 'projects', 'contact']
      let current = ''
      sections.forEach(id => {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 200) current = id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div className={`mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'glass rounded-xl mx-4' : ''
        }`}
          style={scrolled ? { padding: '12px 24px' } : {}}
        >
          {/* Logo */}
          <motion.a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-syne font-bold text-xl tracking-tight"
            whileHover={{ scale: 1.05 }}
          >
            <span className="gradient-text">YJ</span>
            <span className="text-slate-500 ml-1 font-light text-sm">.dev</span>
          </motion.a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="relative font-dm font-medium text-sm tracking-wide group"
              >
                <span className={`transition-colors duration-300 ${
                  active === item.href.slice(1) ? 'text-[#00f5ff]' : 'text-slate-400 hover:text-slate-100'
                }`}>
                  {item.label}
                </span>
                <span className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-[#00f5ff] to-[#a855f7] transition-all duration-300 ${
                  active === item.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            ))}
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-primary text-xs"
            >
              <span>Let's Talk</span>
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-[#00f5ff] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-y-0 right-0 w-72 z-[998] glass flex flex-col pt-24 px-8"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => scrollTo(item.href)}
                className="text-left py-5 font-syne font-semibold text-2xl text-slate-300 hover:text-[#00f5ff] transition-colors border-b border-white/5"
              >
                {item.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              onClick={() => scrollTo('#contact')}
              className="btn-primary mt-8 text-center text-xs"
            >
              <span>Let's Talk</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[997] bg-black/60 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  )
}
