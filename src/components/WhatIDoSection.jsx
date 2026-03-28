import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState, useRef } from 'react'

/* ── Apple liquid glass card — 3D Interactive ──
   High-performance 3D tilt using MotionValues.
   ───────────────────────────────────────────── */
const GlassCard = ({ svc, index }) => {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  // Motion values for 3D tilt
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth springs
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })

  // Transform to rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['22deg', '-22deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-22deg', '22deg'])

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = (mouseX / width) - 0.5
    const yPct = (mouseY / height) - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative h-full rounded-3xl cursor-default"
      style={{
        perspective: 800,
        rotateX: hovered ? rotateX : 0,
        rotateY: hovered ? rotateY : 0,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {/* ── Outer ambient glow ── */}
      <div
        className="absolute -inset-2 rounded-3xl -z-10 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0,
          background: 'radial-gradient(ellipse at 50% 80%, rgba(100,180,255,0.28) 0%, transparent 70%)',
          filter: 'blur(16px)',
          transform: 'translateZ(-20px)',
        }}
      />

      {/* ── Glass shell ── */}
      <div
        className="relative h-full rounded-3xl overflow-hidden"
        style={{
          background: 'rgba(160,200,255,0.11)',
          backdropFilter: 'blur(20px) brightness(1.12)',
          WebkitBackdropFilter: 'blur(20px) brightness(1.12)',
          border: '1px solid rgba(255,255,255,0.28)',
          boxShadow: hovered
            ? '0 0 0 1px rgba(255,255,255,0.22) inset, 0 2px 0 rgba(255,255,255,0.55) inset, 0 24px 64px rgba(0,0,0,0.30)'
            : '0 0 0 1px rgba(255,255,255,0.16) inset, 0 1px 0 rgba(255,255,255,0.45) inset, 0 12px 40px rgba(0,0,0,0.22)',
          transition: 'box-shadow 0.4s ease',
          minHeight: 300,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* ── Inner frosted panel ── */}
        <div
          className="absolute inset-3 rounded-2xl pointer-events-none"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.14)',
            transform: 'translateZ(10px)',
          }}
        />

        {/* ── Top specular edge ── */}
        <div
          className="absolute top-0 left-8 right-8 h-px pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.75) 40%, rgba(255,255,255,0.75) 60%, transparent)',
            transform: 'translateZ(15px)',
          }}
        />

        {/* ── Content ── */}
        <div
          className="relative z-10 p-7 h-full flex flex-col"
          style={{ transform: 'translateZ(60px)' }}
        >
          {/* Watermark number */}
          <span
            className="absolute top-5 right-6 font-black tabular-nums select-none pointer-events-none"
            style={{
              fontSize: '4rem',
              letterSpacing: '-0.04em',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.04) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              transform: 'translateZ(40px)',
            }}
          >
            {svc.number}
          </span>

          {/* Icon */}
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center mb-6 flex-shrink-0"
            style={{
              background: 'rgba(255,255,255,0.14)',
              border: '1px solid rgba(255,255,255,0.30)',
              boxShadow: '0 1px 0 rgba(255,255,255,0.50) inset',
            }}
          >
            {svc.icon}
          </div>

          <h3 className="font-bold text-white mb-3 text-[1.12rem]">{svc.title}</h3>
          <p className="text-sm leading-relaxed mb-6 flex-1 text-white/70">{svc.desc}</p>

          <div className="flex flex-wrap gap-1.5 mt-auto">
            {svc.tags.map(tag => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/10 border border-white/20 text-white/60"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const services = [
  {
    id: 'content', number: '01',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8L14 2z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M14 2v6h6M9 13h6M9 17h4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Content Systems',
    desc: 'I create content that not only looks good, but actually performs. Systems built to grow audiences and convert at scale.',
    tags: ['Short-Form Video', 'Brand Storytelling', 'Content Strategy'],
  },
  {
    id: 'ai', number: '02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5"/>
        <path d="M9 9h6M9 12h6M9 15h4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'AI Automation',
    desc: 'I build systems that automate conversations and workflows. From lead capture to full pipelines — AI that saves hours and generates revenue.',
    tags: ['Workflow Automation', 'AI Chatbots', 'Lead Systems'],
  },
  {
    id: 'web', number: '03',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="4" width="20" height="15" rx="2" stroke="white" strokeWidth="1.5"/>
        <path d="M2 8h20M8 20h8M12 19v1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Digital Experiences',
    desc: 'I design fast, modern, interactive websites. Every pixel earns its place. Every interaction builds trust and drives conversions.',
    tags: ['Web Design', 'Conversion Optimization', 'Interactive UI'],
  },
]

const WhatIDoSection = () => (
  <section id="what-i-do" className="section">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14 max-w-xl mx-auto"
      >
        <span className="text-xs font-bold tracking-[0.16em] uppercase text-white/55 block mb-3">What I Do</span>
        <h2
          className="font-black text-white mb-4 leading-[1.08]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.04em' }}
        >
          Three disciplines.
          <br />
          <span className="text-gradient">One operator.</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-5 items-stretch">
        {services.map((svc, i) => <GlassCard key={svc.id} svc={svc} index={i} />)}
      </div>
    </div>
  </section>
)

export default WhatIDoSection
