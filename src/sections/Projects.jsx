import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

const PROJECTS = [
  {
    number: '01',
    title: 'TelkomSchool',
    category: 'School Profile',
    description:
      'A responsive school profile website for SMK Telkom Lampung, designed to showcase the schools identity, information, and educational environment through a clean and modern interface.',
    tech: ['HTML', 'CSS', 'Tailwind', 'Javasript'],
    color: '#00f5ff',
    gradient: 'from-cyan-500/10 to-transparent',
    live: 'https://novadash.demo.com',
    github: 'https://github.com/yogajuliansyah/novadash',
    featured: true,
  },
  {
    number: '02',
    title: 'Luminary UI',
    category: 'Component Library',
    description:
      'An open-source React component library with 40+ accessible, beautifully crafted components. Built with Radix primitives and Tailwind CSS.',
    tech: ['React', 'Radix UI', 'Tailwind', 'Storybook'],
    color: '#a855f7',
    gradient: 'from-violet-500/10 to-transparent',
    live: 'https://luminaryui.com',
    github: 'https://github.com/yogajuliansyah/luminary',
    featured: false,
  },
  {
    number: '03',
    title: 'WaveStore',
    category: 'E-Commerce Platform',
    description:
      'Full-featured e-commerce frontend with cart management, smooth checkout flow, and animated product pages. Optimized for conversion.',
    tech: ['React', 'Zustand', 'Framer Motion', 'Stripe'],
    color: '#f471b5',
    gradient: 'from-pink-500/10 to-transparent',
    live: 'https://wavestore.demo.com',
    github: 'https://github.com/yogajuliansyah/wavestore',
    featured: false,
  },
  {
    number: '04',
    title: 'CodeAtlas',
    category: 'Developer Tool',
    description:
      'An interactive code visualization tool that renders repository dependency graphs and code flow diagrams in real-time.',
    tech: ['React', 'D3.js', 'TypeScript', 'Node.js'],
    color: '#fbbf24',
    gradient: 'from-amber-500/10 to-transparent',
    live: 'https://codeatlas.app',
    github: 'https://github.com/yogajuliansyah/codeatlas',
    featured: false,
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative group glass glass-hover rounded-2xl overflow-hidden cursor-pointer"
      style={{
        boxShadow: hovered ? `0 0 40px ${project.color}15, 0 20px 60px rgba(0,0,0,0.4)` : '0 4px 24px rgba(0,0,0,0.2)',
        transition: 'box-shadow 0.4s ease',
      }}
    >
      {/* Gradient blob on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} pointer-events-none`}
      />

      {/* Top border accent */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        initial={{ scaleX: 0 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="absolute top-0 left-0 right-0 h-px origin-left"
        style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
      />

      <div className="relative p-7 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <span
              className="font-mono text-xs tracking-widest mb-2 block"
              style={{ color: project.color }}
            >
              {project.number} — {project.category}
            </span>
            <h3 className="font-syne font-bold text-2xl text-slate-100">{project.title}</h3>
          </div>
          <motion.div
            animate={{ rotate: hovered ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight size={20} className="text-slate-600 group-hover:text-slate-300 transition-colors mt-1" />
          </motion.div>
        </div>

        {/* Description */}
        <p className="font-dm text-sm text-slate-400 leading-relaxed mb-6">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-7">
          {project.tech.map(t => (
            <span
              key={t}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md text-slate-400 transition-colors duration-300"
              style={{
                background: `${project.color}10`,
                border: `1px solid ${project.color}25`,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 font-syne font-semibold text-xs tracking-wider uppercase px-5 py-2.5 rounded-md transition-all duration-300"
            style={{
              background: `${project.color}15`,
              border: `1px solid ${project.color}40`,
              color: project.color,
            }}
            onClick={e => e.stopPropagation()}
          >
            <ExternalLink size={12} />
            Live Demo
          </motion.a>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors text-xs font-dm"
            onClick={e => e.stopPropagation()}
          >
            <Github size={14} />
            Source
          </motion.a>
        </div>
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

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 section-padding max-w-7xl mx-auto">
      {/* Section label */}
      <FadeIn>
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-[#00f5ff] tracking-[0.3em] uppercase">03 — Work</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00f5ff]/30 to-transparent" />
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="mb-16">
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-slate-100 leading-tight">
            Selected
            <br />
            <span className="gradient-text">Projects.</span>
          </h2>
          <p className="font-dm text-slate-500 mt-4 max-w-md">
            A curated selection of work that showcases my approach to frontend development.
          </p>
        </div>
      </FadeIn>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      {/* View all CTA */}
      <FadeIn delay={0.3}>
        <div className="mt-12 text-center">
          <motion.a
            href="https://github.com/yogajuliansyah"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 font-dm text-sm text-slate-500 hover:text-slate-300 transition-colors duration-300"
          >
            <Github size={16} />
            See more on GitHub
            <ArrowUpRight size={14} />
          </motion.a>
        </div>
      </FadeIn>
    </section>
  )
}
