import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState, useRef } from 'react'

const DigitalExperienceSection = () => {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  // Motion values
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth springs
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })

  // Transform to rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['18deg', '-18deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-18deg', '18deg'])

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
    <section id="digital-experience" className="section">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* ── Left: Text ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-cyan-400/80 block mb-4">
              Digital Experiences
            </span>
            <h2
              className="font-black text-white mb-5 leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', letterSpacing: '-0.04em' }}
            >
              Race Digital
              <br />
              <span className="text-gradient">Website Redesign</span>
            </h2>
            <p className="text-white/45 leading-relaxed mb-8 max-w-sm text-sm">
              Redesigned the full website experience with a focus on modern UI, interaction, and clarity.
              Every element intentional, every interaction smooth.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {[
                { label: 'Performance',     value: '98 / 100 Lighthouse' },
                { label: 'Conversion Rate', value: '+34% uplift' },
                { label: 'Load Time',       value: '< 1.2s' },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-4">
                  <span className="text-xs text-white/30 w-28 font-medium tracking-wide">{stat.label}</span>
                  <span className="text-sm font-bold text-cyan-400">{stat.value}</span>
                </div>
              ))}
            </div>

            <a
              href="https://racedigital.in/portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex"
            >
              View Live Website
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </motion.div>

          {/* ── Right: browser mockup card ── */}
          <motion.div
            ref={cardRef}
            initial={{ opacity: 0, x: 40, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{
              perspective: 800,
              rotateX: hovered ? rotateX : 0,
              rotateY: hovered ? rotateY : 0,
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {/* Ambient glow */}
            <div
              className="absolute -inset-4 rounded-3xl pointer-events-none transition-opacity duration-500"
              style={{
                opacity: hovered ? 1 : 0,
                background: 'radial-gradient(ellipse at 50% 50%, rgba(0,229,255,0.14) 0%, transparent 70%)',
                filter: 'blur(20px)',
                transform: 'translateZ(-20px)',
              }}
            />

            {/* Card */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(8,8,20,0.80)',
                border: '1px solid rgba(255,255,255,0.10)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: hovered
                  ? '0 40px 100px rgba(0,0,0,0.70), 0 0 50px rgba(0,229,255,0.10)'
                  : '0 24px 72px rgba(0,0,0,0.60)',
                transition: 'box-shadow 0.4s ease',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Static sheen */}
              <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 55%)',
                  borderRadius: 'inherit',
                  transform: 'translateZ(10px)',
                }}
              />

              {/* Browser chrome */}
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', transform: 'translateZ(20px)' }}
              >
                {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                  <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
                <div
                  className="flex-1 mx-3 px-3 py-1 rounded-md text-xs text-white/30"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  racedigital.in
                </div>
              </div>

              {/* Race Digital UI preview */}
              <div style={{ background: '#ffffff', padding: '24px 20px 20px', minHeight: 280, transform: 'translateZ(40px)' }}>
                <div className="flex items-center gap-2 mb-5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-sm"
                    style={{ background: '#f97316' }}
                  >
                    R
                  </div>
                  <span className="text-gray-800 text-xs font-bold tracking-wider uppercase">Race Digital</span>
                </div>

                <div className="mb-5">
                  <p className="text-gray-800 text-[10px] font-bold tracking-widest uppercase mb-2 flex items-center gap-1.5">
                    <span className="w-4 h-px bg-orange-400 inline-block" />
                    Race Digital Agency
                  </p>
                  <h3
                    className="font-black text-gray-900 leading-tight"
                    style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', letterSpacing: '-0.03em' }}
                  >
                    Work that{' '}
                    <span style={{ color: '#f97316', fontStyle: 'italic' }}>speaks</span>
                    <br />
                    for itself.
                  </h3>
                </div>

                <div className="flex gap-2 mb-5 flex-wrap">
                  {['All Work', 'AI & Automation', 'Graphic Design', 'Web & UI'].map((tab, i) => (
                    <span
                      key={tab}
                      className="px-3 py-1.5 rounded-full text-[10px] font-bold"
                      style={{
                        background: i === 0 ? '#f97316' : 'transparent',
                        color: i === 0 ? '#fff' : '#374151',
                        border: i === 0 ? 'none' : '1px solid #e5e7eb',
                      }}
                    >
                      {tab}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-2xl p-4" style={{ background: '#f3f4f6', minHeight: 80 }}>
                    <p className="text-[9px] font-bold text-orange-500 tracking-widest uppercase mb-1">✦ Case Study</p>
                    <p className="text-gray-900 font-black text-xs leading-tight">AI Assistant Chatbot for Healthcare</p>
                    <p className="text-orange-500 font-bold text-sm mt-1">+30%</p>
                  </div>
                  <div className="rounded-2xl overflow-hidden" style={{ background: '#e8f4f8', minHeight: 80, padding: '14px 12px' }}>
                    <p className="text-[9px] font-bold text-blue-500 tracking-widest uppercase mb-1">Landing page</p>
                    <div className="h-2 w-full rounded-full bg-blue-200 mt-2" />
                    <div className="h-2 w-3/4 rounded-full bg-blue-100 mt-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating label */}
            <motion.div
              animate={{ y: hovered ? -10 : 0 }}
              transition={{ duration: 0.4 }}
              className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-xl"
              style={{
                background: 'rgba(249,115,22,0.12)',
                border: '1px solid rgba(249,115,22,0.30)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: '0 8px 24px rgba(249,115,22,0.15)',
                transform: 'translateZ(50px)',
              }}
            >
              <span style={{ color: '#f97316' }}>✦</span>
              <span className="text-white/70 ml-1.5 text-xs font-medium">Race Digital Redesign</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default DigitalExperienceSection
