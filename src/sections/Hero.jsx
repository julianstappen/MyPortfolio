import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Sparkles } from 'lucide-react'

const ROLES = ['Frontend Developer', 'UI/UX Enthusiast', 'Vibe Coder', 'Creative Coder']

function TypingText({ words }) {
  const [current, setCurrent] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [wait, setWait] = useState(false)

  useEffect(() => {
    if (wait) return
    const word = words[current]
    let timeout

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && text === '') {
      setDeleting(false)
      setCurrent((c) => (c + 1) % words.length)
    } else {
      timeout = setTimeout(() => {
        setText(prev =>
          deleting ? prev.slice(0, -1) : word.slice(0, prev.length + 1)
        )
      }, deleting ? 40 : 80)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, current, words, wait])

  return (
    <span className="text-[#00f5ff] font-syne">
      {text}
      <span className="cursor-blink text-[#00f5ff]/60 ml-0.5">|</span>
    </span>
  )
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 }
  }
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-24 pt-24"
    >
      {/* Top badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-10 flex items-center gap-2 glass px-4 py-2 rounded-full"
      >
        <Sparkles size={13} className="text-[#a855f7]" />
        <span className="font-mono text-xs text-slate-400 tracking-wider">
          Available for work — 2025
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-5xl w-full text-center"
      >
        {/* Headline */}
        <motion.div variants={item} className="overflow-hidden mb-2">
          <h1 className="font-syne font-extrabold leading-[0.9] tracking-tight">
            <span
              className="block text-[clamp(3rem,10vw,7rem)] text-slate-100"
            >
              Yoga
            </span>
            <span
              className="block text-[clamp(3rem,10vw,7rem)] gradient-text"
            >
              Juliansyah
            </span>
          </h1>
        </motion.div>

        {/* Typing role */}
        <motion.div variants={item} className="mt-6 mb-8">
          <p className="font-dm text-xl md:text-2xl text-slate-400 font-light">
            I'm a{' '}
            <TypingText words={ROLES} />
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="font-dm text-base md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Crafting pixel-perfect, performant web experiences that live at the intersection
          of <em className="text-slate-300 not-italic">design</em> and{' '}
          <em className="text-slate-300 not-italic">technology</em>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            <span>View My Work</span>
          </motion.button>

          <motion.a
            href="mailto:yoga@example.com"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-4 font-syne font-semibold text-sm tracking-widest uppercase text-slate-400 hover:text-slate-100 border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            <Download size={14} />
            Resume
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mt-20 grid grid-cols-3 gap-8 md:gap-20"
      >
        {[
          { num: '3+', label: 'Years Coding' },
          { num: '20+', label: 'Projects Built' },
          { num: '100%', label: 'Passion' },
        ].map(({ num, label }) => (
          <div key={label} className="text-center">
            <div className="font-syne font-bold text-2xl md:text-3xl gradient-text">{num}</div>
            <div className="font-dm text-xs text-slate-500 mt-1 tracking-wide">{label}</div>
          </div>
        ))}
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] text-slate-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={14} className="text-slate-600" />
        </motion.div>
      </motion.div>

      {/* Decorative lines */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#00f5ff]/30" />
        <span className="font-mono text-[10px] text-slate-600 tracking-widest rotate-90 my-4">2025</span>
        <div className="w-px h-24 bg-gradient-to-t from-transparent to-[#00f5ff]/30" />
      </div>
    </section>
  )
}
