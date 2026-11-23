import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ─────────────────────────────────────────────
   Video data
   aspect: '9/16' = portrait  |  '16/9' = landscape
───────────────────────────────────────────── */
const videos = [
  { id: 1, src: '/videos/siddhartha-storytelling.mp4', title: 'Siddhartha Confidence Storytelling', tag: 'Storytelling',        aspect: '9/16'  },
  { id: 2, src: '/videos/vibe-hocco-reel.mp4',          title: 'Vibe Creative Hocco Reel',           tag: 'Creative · Client',   aspect: '9/16'  },
  { id: 3, src: '/videos/apple-motion-landscape.mp4',   title: 'Apple Style Motion Graphics',        tag: 'Motion Design',       aspect: '16/9'  },
  { id: 4, src: '/videos/good-gasolina-promo.mp4',      title: 'Good Gasolina Promo Work',           tag: 'Promo · Client',      aspect: '9/16'  },
  { id: 5, src: '/videos/intro-landscape.mp4',          title: 'Intro Reel',                         tag: 'Showreel · Featured', aspect: '16/9'  },
  { id: 6, src: '/videos/editor-thought-process.mp4',   title: 'Video Editor Thought Process',       tag: 'Behind the Scenes',   aspect: '9/16'  },
  { id: 7, src: '/videos/workly-landscape.mp4',         title: 'Workly Final',                       tag: 'Brand Film',          aspect: '16/9'  },
  { id: 8, src: '/videos/bounc-brand-identity.mp4',     title: 'Bounc Brand Identity',               tag: 'Brand Identity',      aspect: '9/16'  },
]

/* ─────────────────────────────────────────────
   Individual video card
───────────────────────────────────────────── */
const VideoCard = ({ video, onOpen, delay = 0, className = '', style = {} }) => {
  const videoRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const handleEnter = useCallback(() => {
    setHovered(true)
    videoRef.current?.play().catch(() => {})
  }, [])

  const handleLeave = useCallback(() => {
    setHovered(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-2xl cursor-pointer select-none ${className}`}
      style={{ willChange: 'transform', ...style }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onTouchStart={handleEnter}
      onTouchEnd={handleLeave}
      onClick={() => onOpen(video)}
    >
      {/* Liquid glass overlay ring */}
      <div
        className="absolute inset-0 rounded-2xl z-10 pointer-events-none transition-all duration-400"
        style={{
          border: hovered
            ? '1px solid rgba(0,229,255,0.60)'
            : '1px solid rgba(255,255,255,0.08)',
          boxShadow: hovered
            ? '0 0 0 1px rgba(0,229,255,0.12), 0 4px 24px rgba(0,229,255,0.30), 0 20px 60px rgba(0,0,0,0.6)'
            : '0 4px 24px rgba(0,0,0,0.5)',
        }}
      />

      {/* Top specular edge */}
      <div
        className="absolute top-0 left-0 right-0 h-px z-10 pointer-events-none"
        style={{
          background: hovered
            ? 'linear-gradient(90deg, transparent, rgba(0,229,255,0.40), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)',
          transition: 'background 0.4s ease',
        }}
      />

      {/* Video */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover rounded-2xl"
        style={{
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        src={video.src}
        muted playsInline loop preload="none"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: hovered
            ? 'linear-gradient(to top, rgba(0,0,0,0.70) 0%, transparent 52%)'
            : 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)',
          transition: 'background 0.35s ease',
        }}
      />

      {/* Metadata */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
        <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-cyan-400 mb-0.5 opacity-90">
          {video.tag}
        </p>
        <h3 className="text-white font-semibold text-sm leading-snug">{video.title}</h3>
      </div>

      {/* Play bubble (hover only) */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(0,229,255,0.15)',
              border: '1px solid rgba(0,229,255,0.40)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 0 16px rgba(0,229,255,0.25)',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 1.5l8 4.5-8 4.5V1.5z" fill="#00e5ff"/>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Cinematic modal
───────────────────────────────────────────── */
const VideoModal = ({ video, onClose }) => (
  <AnimatePresence>
    {video && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        style={{ background: 'rgba(0,0,0,0.94)', backdropFilter: 'blur(32px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.84, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.84, opacity: 0, y: 20 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
          style={{
            maxWidth: video.aspect === '16/9' ? '940px' : '420px',
            aspectRatio: video.aspect,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal glass ring */}
          <div
            className="absolute -inset-1 rounded-3xl pointer-events-none"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 0 60px rgba(0,229,255,0.12), 0 40px 120px rgba(0,0,0,0.8)',
            }}
          />
          <video
            className="w-full h-full rounded-2xl object-cover relative z-10"
            src={video.src}
            autoPlay muted={false} playsInline loop controls
          />
          <button
            onClick={onClose}
            className="absolute -top-5 -right-5 z-20 w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)

/* ─────────────────────────────────────────────
   Section
   • Desktop  (≥1024px): 4-column editorial grid
   • Tablet   (768–1023): 2-column masonry grid
   • Mobile   (<768px):  single-column stacked
───────────────────────────────────────────── */
const ContentSystemsSection = () => {
  const [openVideo, setOpenVideo] = useState(null)
  const v = {}
  videos.forEach(vid => { v[vid.id] = vid })

  return (
    <section id="content-systems" className="section">
      <div className="container">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16 max-w-lg"
        >
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-cyan-400/80 mb-3.5 block">
            Content Systems
          </span>
          <h2
            className="font-black text-white mb-3 leading-none"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', letterSpacing: '-0.04em' }}
          >
            Content that
            <br />
            <span className="text-gradient">performs.</span>
          </h2>
          <p className="text-white/35 text-sm leading-relaxed mt-3">
            Tap to preview · Click for full-screen playback
          </p>
        </motion.div>

        {/* ════════════════════════════════════════
            DESKTOP  ≥1024px — 4-column editorial
            Col A (1fr):   portrait + portrait       (mt-16)
            Col B (1.5fr): landscape + portrait      (mt-5)
            Col C (1.5fr): landscape + portrait      (mt-11)
            Col D (1fr):   portrait + landscape      (mt-7)
        ════════════════════════════════════════ */}
        <div className="hidden lg:block">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.5fr 1.5fr 1fr',
              gap: '14px',
              alignItems: 'start',
            }}
          >
            {/* Col A — 2 portrait */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '64px' }}>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[1]} onOpen={setOpenVideo} delay={0.05} className="h-full" />
              </div>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[2]} onOpen={setOpenVideo} delay={0.12} className="h-full" />
              </div>
            </div>

            {/* Col B — landscape + portrait */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '20px' }}>
              <div style={{ aspectRatio: '16/9' }}>
                <VideoCard video={v[3]} onOpen={setOpenVideo} delay={0.10} className="h-full" />
              </div>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[4]} onOpen={setOpenVideo} delay={0.18} className="h-full" />
              </div>
            </div>

            {/* Col C — landscape + portrait */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '44px' }}>
              <div style={{ aspectRatio: '16/9' }}>
                <VideoCard video={v[5]} onOpen={setOpenVideo} delay={0.15} className="h-full" />
              </div>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[6]} onOpen={setOpenVideo} delay={0.22} className="h-full" />
              </div>
            </div>

            {/* Col D — portrait + landscape */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '28px' }}>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[8]} onOpen={setOpenVideo} delay={0.08} className="h-full" />
              </div>
              <div style={{ aspectRatio: '16/9' }}>
                <VideoCard video={v[7]} onOpen={setOpenVideo} delay={0.20} className="h-full" />
              </div>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════
            TABLET  768–1023px — 2-column masonry
            Left col (1fr):  landscape, portrait, portrait
            Right col (1fr): portrait, landscape, portrait
        ════════════════════════════════════════ */}
        <div className="hidden md:block lg:hidden">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '14px',
              alignItems: 'start',
            }}
          >
            {/* Left col */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '24px' }}>
              <div style={{ aspectRatio: '16/9' }}>
                <VideoCard video={v[3]} onOpen={setOpenVideo} delay={0.05} className="h-full" />
              </div>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[1]} onOpen={setOpenVideo} delay={0.10} className="h-full" />
              </div>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[6]} onOpen={setOpenVideo} delay={0.15} className="h-full" />
              </div>
            </div>

            {/* Right col */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[2]} onOpen={setOpenVideo} delay={0.08} className="h-full" />
              </div>
              <div style={{ aspectRatio: '16/9' }}>
                <VideoCard video={v[5]} onOpen={setOpenVideo} delay={0.12} className="h-full" />
              </div>
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[4]} onOpen={setOpenVideo} delay={0.18} className="h-full" />
              </div>
            </div>
          </div>

          {/* Full-width landscape pair below */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '14px' }}>
            <div style={{ aspectRatio: '16/9' }}>
              <VideoCard video={v[7]} onOpen={setOpenVideo} delay={0.05} className="h-full" />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '14px',
              }}
            >
              <div style={{ aspectRatio: '9/16' }}>
                <VideoCard video={v[8]} onOpen={setOpenVideo} delay={0.08} className="h-full" />
              </div>
              {/* Spacer / decorative — keep grid balanced */}
              <div
                className="rounded-2xl"
                style={{
                  aspectRatio: '9/16',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              />
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════
            MOBILE  <768px — single column
            Order: landscape, portrait pair,
                   landscape, portrait pair,
                   landscape, single portrait
        ════════════════════════════════════════ */}
        <div className="md:hidden flex flex-col gap-3">

          {/* Landscape 1 */}
          <div style={{ aspectRatio: '16/9' }}>
            <VideoCard video={v[3]} onOpen={setOpenVideo} delay={0} className="h-full" />
          </div>

          {/* Portrait pair */}
          <div className="grid grid-cols-2 gap-3">
            <div style={{ aspectRatio: '9/16' }}>
              <VideoCard video={v[1]} onOpen={setOpenVideo} delay={0.04} className="h-full" />
            </div>
            <div style={{ aspectRatio: '9/16' }}>
              <VideoCard video={v[2]} onOpen={setOpenVideo} delay={0.08} className="h-full" />
            </div>
          </div>

          {/* Landscape 2 */}
          <div style={{ aspectRatio: '16/9' }}>
            <VideoCard video={v[5]} onOpen={setOpenVideo} delay={0} className="h-full" />
          </div>

          {/* Portrait pair */}
          <div className="grid grid-cols-2 gap-3">
            <div style={{ aspectRatio: '9/16' }}>
              <VideoCard video={v[4]} onOpen={setOpenVideo} delay={0.04} className="h-full" />
            </div>
            <div style={{ aspectRatio: '9/16' }}>
              <VideoCard video={v[6]} onOpen={setOpenVideo} delay={0.08} className="h-full" />
            </div>
          </div>

          {/* Landscape 3 */}
          <div style={{ aspectRatio: '16/9' }}>
            <VideoCard video={v[7]} onOpen={setOpenVideo} delay={0} className="h-full" />
          </div>

          {/* Last portrait centered */}
          <div className="flex justify-center">
            <div style={{ aspectRatio: '9/16', width: '60%', maxWidth: '260px' }}>
              <VideoCard video={v[8]} onOpen={setOpenVideo} delay={0.04} className="h-full" />
            </div>
          </div>

        </div>

      </div>

      <VideoModal video={openVideo} onClose={() => setOpenVideo(null)} />
    </section>
  )
}

export default ContentSystemsSection
