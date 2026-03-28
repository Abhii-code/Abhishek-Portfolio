import { useRef } from 'react'
import { motion } from 'framer-motion'

const HeroSection = () => {
  const videoRef = useRef(null)

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
  }
  const up = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-start justify-center overflow-hidden"
    >
      {/* ── Video background — static ── */}
      <div className="absolute inset-0 z-0" style={{ opacity: 0.50 }}>
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          src="/videos/hero-bg.mp4"
          autoPlay loop muted playsInline preload="metadata"
          aria-hidden="true"
        />
      </div>

      {/* ── Multi-stop gradient overlay ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: `
            linear-gradient(to bottom,
              #010101 0%,
              rgba(1,1,1,0.55) 18%,
              rgba(1,1,1,0.08) 45%,
              rgba(1,1,1,0.08) 55%,
              rgba(1,1,1,0.55) 82%,
              #010101 100%
            )
          `,
        }}
      />
      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, rgba(1,1,1,0.5) 100%)',
        }}
      />

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 container text-center pt-32 sm:pt-40"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-7"
        >

          {/* Heading */}
          <motion.h1
            variants={up}
            className="font-black leading-[1.06] tracking-tight"
            style={{
              fontSize: 'clamp(2.9rem, 7.5vw, 5.8rem)',
              letterSpacing: '-0.035em',
              maxWidth: 900,
            }}
          >
            <span className="text-gradient">Content, AI, and web —</span>
            <br />
            <span className="text-white">built into systems</span>
            <br />
            <span className="text-white">that drive results.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={up}
            className="text-white/50 leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.15rem)', maxWidth: 560 }}
          >
            I build content machines, automation systems, and digital experiences
            that actually convert.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={up}
            className="flex flex-wrap items-center justify-center gap-3 mt-1"
          >
            <a href="#content-systems" className="btn-primary">
              View Work
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a 
              href="https://wa.me/917048669917" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Contact
            </a>
          </motion.div>

          {/* Scroll cue */}
          <motion.div
            variants={up}
            className="mt-14 flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-1.5 opacity-25"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/50">Scroll</span>
              <div
                className="w-px h-9"
                style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.6), transparent)' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
