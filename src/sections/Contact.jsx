import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Mail, Github, Linkedin, Instagram, ArrowUpRight, CheckCircle } from 'lucide-react'

const SOCIALS = [
  {
    icon: Github,
    label: 'GitHub',
    handle: '@yogajuliansyah',
    href: 'https://github.com/julianstappen',
    color: '#e2e8f0',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: 'Yoga Juliansyah',
    href: 'https://www.linkedin.com/in/yoga-juliansyah/',
    color: '#60a5fa',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    handle: '@yogajuliansyah',
    href: 'https://www.instagram.com/dafvinch/',
    color: '#f471b5',
  },
]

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

function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFields({ name: '', email: '', message: '' })
  }

  const inputBase = `w-full bg-transparent font-dm text-sm text-slate-200 placeholder-slate-600
    border-b transition-all duration-400 outline-none py-3 px-0`

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {[
        { name: 'name', label: 'Name', type: 'text', placeholder: 'Yoga Juliansyah' },
        { name: 'email', label: 'Email', type: 'email', placeholder: 'yogajuliansyah039@gmail.com' },
      ].map(f => (
        <div key={f.name} className="relative">
          <label className={`font-mono text-xs tracking-wider uppercase absolute -top-5 transition-colors duration-300 ${focused === f.name ? 'text-[#00f5ff]' : 'text-slate-600'
            }`}>
            {f.label}
          </label>
          <input
            type={f.type}
            placeholder={f.placeholder}
            value={fields[f.name]}
            onChange={e => setFields(p => ({ ...p, [f.name]: e.target.value }))}
            onFocus={() => setFocused(f.name)}
            onBlur={() => setFocused('')}
            required
            className={`${inputBase} ${focused === f.name
              ? 'border-[#00f5ff]/60'
              : 'border-white/10 hover:border-white/20'
              }`}
          />
          <motion.div
            animate={{ scaleX: focused === f.name ? 1 : 0 }}
            initial={{ scaleX: 0 }}
            className="absolute bottom-0 left-0 right-0 h-px origin-left"
            style={{ background: 'linear-gradient(90deg, #00f5ff, #a855f7)' }}
          />
        </div>
      ))}

      <div className="relative">
        <label className={`font-mono text-xs tracking-wider uppercase absolute -top-5 transition-colors duration-300 ${focused === 'message' ? 'text-[#00f5ff]' : 'text-slate-600'
          }`}>
          Message
        </label>
        <textarea
          placeholder="Tell me about your project..."
          value={fields.message}
          onChange={e => setFields(p => ({ ...p, message: e.target.value }))}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused('')}
          required
          rows={4}
          className={`${inputBase} resize-none ${focused === 'message'
            ? 'border-[#00f5ff]/60'
            : 'border-white/10 hover:border-white/20'
            }`}
        />
        <motion.div
          animate={{ scaleX: focused === 'message' ? 1 : 0 }}
          initial={{ scaleX: 0 }}
          className="absolute bottom-0 left-0 right-0 h-px origin-left"
          style={{ background: 'linear-gradient(90deg, #00f5ff, #a855f7)' }}
        />
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn-primary w-full flex items-center justify-center gap-3"
      >
        {submitted ? (
          <span className="flex items-center gap-2">
            <CheckCircle size={16} /> Message Sent!
          </span>
        ) : (
          <span className="flex items-center gap-2">
            Send Message <Send size={14} />
          </span>
        )}
      </motion.button>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 section-padding max-w-7xl mx-auto">
      {/* Section label */}
      <FadeIn>
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-[#00f5ff] tracking-[0.3em] uppercase">04 — Contact</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00f5ff]/30 to-transparent" />
        </div>
      </FadeIn>

      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Left */}
        <div>
          <FadeIn>
            <h2 className="font-syne font-bold text-4xl md:text-5xl text-slate-100 leading-tight mb-6">
              Let's build
              <br />
              <span className="gradient-text">something great.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="font-dm text-slate-400 leading-relaxed mb-10">
              Have a project in mind? Looking for a developer to bring your vision to life?
              I'm currently open to new opportunities — freelance or full-time.
            </p>
          </FadeIn>

          {/* Email */}
          <FadeIn delay={0.15}>
            <motion.a
              href="mailto:yogajuliansyah039@gmail.com"
              whileHover={{ x: 4 }}
              className="flex items-center gap-3 text-slate-300 hover:text-[#00f5ff] transition-colors duration-300 group mb-10"
            >
              <div className="w-10 h-10 glass rounded-lg flex items-center justify-center group-hover:border-[#00f5ff]/30 transition-colors">
                <Mail size={16} />
              </div>
              <div>
                <div className="font-mono text-[10px] text-slate-600 tracking-wider mb-0.5">EMAIL</div>
                <div className="font-dm text-sm">yogajuliansyah039@gmail.com</div>
              </div>
              <ArrowUpRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-[#00f5ff]" />
            </motion.a>
          </FadeIn>

          {/* Socials */}
          <FadeIn delay={0.2}>
            <div className="space-y-3">
              {SOCIALS.map(({ icon: Icon, label, handle, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 text-slate-400 hover:text-slate-200 transition-colors duration-300 group"
                >
                  <div
                    className="w-10 h-10 glass rounded-lg flex items-center justify-center transition-all duration-300"
                    style={{ '--hover-color': color }}
                  >
                    <Icon size={16} style={{ color }} className="opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-slate-600 tracking-wider mb-0.5">{label}</div>
                    <div className="font-dm text-sm">{handle}</div>
                  </div>
                  <ArrowUpRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" style={{ color }} />
                </motion.a>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Right — Form */}
        <FadeIn delay={0.15}>
          <div className="glass rounded-2xl p-8 md:p-10">
            <h3 className="font-syne font-semibold text-lg text-slate-200 mb-8">Send a message</h3>
            <ContactForm />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
