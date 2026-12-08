import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Palette, Zap, Globe } from 'lucide-react'

const SKILLS = [
  { name: 'HTML5', level: 95, color: '#f97316' },
  { name: 'CSS3 / Tailwind', level: 90, color: '#38bdf8' },
  { name: 'JavaScript', level: 85, color: '#fbbf24' },
  { name: 'React', level: 88, color: '#61dafb' },
  { name: 'Framer Motion', level: 75, color: '#a855f7' },
  { name: 'Figma / UI Design', level: 70, color: '#f471b5' },
]

const TRAITS = [
  { icon: Code2, title: 'Clean Code', desc: 'Readable, maintainable, well-structured code.' },
  { icon: Palette, title: 'Design Eye', desc: 'Pixel-perfect execution of beautiful UIs.' },
  { icon: Zap, title: 'Performance', desc: 'Fast, optimized experiences that feel instant.' },
  { icon: Globe, title: 'Responsive', desc: 'Flawless across all devices and screen sizes.' },
]

function SkillBar({ name, level, color, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group"
    >
      <div className="flex justify-between mb-2">
        <span className="font-dm text-sm text-slate-300">{name}</span>
        <span className="font-mono text-xs text-slate-500">{level}%</span>
      </div>
      <div className="h-px bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="h-full"
          style={{
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </motion.div>
  )
}

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative z-10 section-padding max-w-7xl mx-auto">
      {/* Section label */}
      <FadeIn>
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-[#00f5ff] tracking-[0.3em] uppercase">02 — About</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00f5ff]/30 to-transparent" />
        </div>
      </FadeIn>

      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left — Bio */}
        <div>
          <FadeIn>
            <h2 className="font-syne font-bold text-4xl md:text-5xl text-slate-100 leading-tight mb-8">
              Building experiences
              <br />
              <span className="gradient-text">worth remembering.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="font-dm text-slate-400 leading-loose mb-6 text-base">
              Hey, I'm <strong className="text-slate-200">Yoga Juliansyah</strong> — a frontend developer
              based in Indonesia with a passion for crafting immersive, high-quality digital experiences.
              I specialize in React-based web applications with meticulous attention to UI detail.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className="font-dm text-slate-500 leading-loose mb-10 text-base">
              From pixel-perfect layouts to buttery-smooth animations, I bring designs to life
              with clean, performant code. I believe great software should feel as good as it looks —
              fast, intuitive, and delightful to use.
            </p>
          </FadeIn>

          {/* Trait cards */}
          <div className="grid grid-cols-2 gap-3">
            {TRAITS.map(({ icon: Icon, title, desc }, i) => (
              <FadeIn key={title} delay={0.2 + i * 0.07}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="glass glass-hover p-4 rounded-lg"
                >
                  <Icon size={16} className="text-[#00f5ff] mb-2" />
                  <div className="font-syne font-semibold text-sm text-slate-200 mb-1">{title}</div>
                  <div className="font-dm text-xs text-slate-500 leading-relaxed">{desc}</div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Right — Skills */}
        <div>
          <FadeIn delay={0.1}>
            <h3 className="font-syne font-semibold text-lg text-slate-300 mb-8 flex items-center gap-3">
              <span className="w-6 h-px bg-[#00f5ff]/50" />
              Technical Skills
            </h3>
          </FadeIn>
          <div className="space-y-8">
            {SKILLS.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} index={i} />
            ))}
          </div>

          {/* Currently learning */}
          <FadeIn delay={0.4}>
            <div className="mt-12 glass p-5 rounded-lg">
              <p className="font-mono text-xs text-[#a855f7] mb-2 tracking-wider">// Currently exploring</p>
              <div className="flex flex-wrap gap-2">
                {['TypeScript', 'Next.js', 'Three.js', 'GSAP'].map(tag => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-3 py-1 rounded-full text-slate-400"
                    style={{ background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
