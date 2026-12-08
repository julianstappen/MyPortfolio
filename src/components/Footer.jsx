import React from 'react'
import { Github, Linkedin, Instagram, ArrowUp } from 'lucide-react'
import { motion } from 'framer-motion'

const SOCIALS = [
  { icon: Github, href: 'https://github.com/yogajuliansyah', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/yogajuliansyah', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com/yogajuliansyah', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left */}
        <div>
          <span className="font-syne font-bold gradient-text text-lg">YJ</span>
          <span className="text-slate-600 text-sm ml-2 font-dm">© 2025 Yoga Juliansyah</span>
        </div>

        {/* Center - Social */}
        <div className="flex items-center gap-5">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.2, y: -2 }}
              className="text-slate-500 hover:text-[#00f5ff] transition-colors duration-300"
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>

        {/* Right - Back to top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.05, y: -2 }}
          className="flex items-center gap-2 text-slate-500 hover:text-[#00f5ff] text-sm font-dm transition-colors duration-300"
        >
          Back to top
          <ArrowUp size={14} />
        </motion.button>
      </div>
    </footer>
  )
}
