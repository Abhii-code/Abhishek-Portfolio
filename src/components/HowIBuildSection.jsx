import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState, useRef } from 'react'

const steps = [
  {
    number: '01', sub: 'Content', title: 'Capture attention',
    desc: 'Hook them with scroll-stopping content that builds trust before a single word is read.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M15 10l4.553-2.55A1 1 0 0121 8.382v7.236a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"
          stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '02', sub: 'Design', title: 'Engage users',
    desc: 'Draw them deeper with an experience so smooth they keep scrolling without realising it.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="white" strokeWidth="1.5"/>
        <path d="M2 7h20M7 11l3 3 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '03', sub: 'Automation', title: 'Convert',
    desc: 'Let the system do the close — AI that books, qualifies, and captures leads while you sleep.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

const StepCard = ({ step, index }) => {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  // Motion values
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth springs
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })

  // Transform to rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['20deg', '-20deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-20deg', '20deg'])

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
      initial={{ opacity: 0, y: 52 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative"
      style={{
        perspective: 800,
        rotateX: hovered ? rotateX : 0,
        rotateY: hovered ? rotateY : 0,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {/* Depth glow */}
      <div
        className="absolute -inset-2 rounded-3xl -z-10 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0,
          background: 'radial-gradient(ellipse at 50% 85%, rgba(100,180,255,0.28) 0%, transparent 68%)',
          filter: 'blur(14px)',
          transform: 'translateZ(-20px)',
        }}
      />

      {/* Glass shell */}
      <div
        className="relative rounded-3xl overflow-hidden p-7 flex flex-col items-center text-center"
        style={{
          background: 'rgba(160,205,255,0.11)',
          backdropFilter: 'blur(20px) brightness(1.12)',
          WebkitBackdropFilter: 'blur(20px) brightness(1.12)',
          border: '1px solid rgba(255,255,255,0.28)',
          boxShadow: hovered
            ? '0 0 0 1px rgba(255,255,255,0.22) inset, 0 2px 0 rgba(255,255,255,0.55) inset, 0 24px 64px rgba(0,0,0,0.28)'
            : '0 0 0 1px rgba(255,255,255,0.15) inset, 0 1px 0 rgba(255,255,255,0.45) inset, 0 12px 36px rgba(0,0,0,0.20)',
          transition: 'box-shadow 0.4s ease',
          minHeight: 320,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Inner frosted layer */}
        <div
          className="absolute inset-3 rounded-2xl pointer-events-none"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.12)',
            transform: 'translateZ(10px)',
          }}
        />

        {/* Content */}
        <div
          className="relative z-10 flex flex-col items-center"
          style={{ transform: 'translateZ(50px)' }}
        >
          {/* Numbered glass badge */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mb-6 flex-shrink-0"
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.35)',
              boxShadow: '0 1px 0 rgba(255,255,255,0.60) inset',
            }}
          >
            <span
              className="font-black tabular-nums text-[1.6rem]"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #00e5ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {step.number}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/10 border border-white/20">
              {step.icon}
            </div>
            <span className="text-[11px] font-bold tracking-[0.13em] uppercase text-white/60">
              {step.sub}
            </span>
          </div>

          <h3 className="font-bold text-white mb-3 text-[1.1rem]">{step.title}</h3>
          <p className="text-sm leading-relaxed max-w-[220px] text-white/60">
            {step.desc}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

const HowIBuildSection = () => (
  <section id="how-i-build" className="section">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14 max-w-xl mx-auto"
      >
        <span className="text-xs font-bold tracking-[0.16em] uppercase text-white/55 block mb-3">The System</span>
        <h2
          className="font-black text-white mb-4 leading-[1.08]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.04em' }}
        >
          How I build
          <br />
          <span className="text-gradient">systems.</span>
        </h2>
        <p className="text-white/40 text-sm mt-2">This is what separates from a generic portfolio.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((step, i) => <StepCard key={step.number} step={step} index={i} />)}
      </div>
    </div>
  </section>
)

export default HowIBuildSection
