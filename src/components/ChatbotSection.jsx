import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'

/* ─────────────────────────────────────────────
   Typing hook — character-by-character reveal
───────────────────────────────────────────── */
const useTypingEffect = (text, isPlaying, speed = 30) => {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    if (!isPlaying) { setDisplayed(''); return }
    let i = 0
    setDisplayed('')
    const timer = setInterval(() => {
      if (i < text.length) setDisplayed(text.slice(0, ++i))
      else clearInterval(timer)
    }, speed)
    return () => clearInterval(timer)
  }, [text, isPlaying, speed])
  return displayed
}

/* ─────────────────────────────────────────────
   Chat content — EverHealth style
───────────────────────────────────────────── */
const CHAT = {
  greeting: 'Hello 👋 Welcome to EverHealth Institute. How can I assist you today?',
  chips: ['Book an appointment', 'Our services', 'Insurance & pricing', 'Contact us'],
  userMsg: 'Our services',
  botReply: "Great choice! We offer Physical Therapy, Care Navigation, and AI-powered wellness programs. Which service can I tell you more about?",
  leadMsg: "I'd love to connect you directly. What's your name?",
  userFill: 'test',
  timestamp: '10:28 AM',
}

/* ─────────────────────────────────────────────
   Blinking cursor
───────────────────────────────────────────── */
const Cursor = () => (
  <span
    className="inline-block w-[2px] h-[15px] ml-0.5 align-middle"
    style={{
      background: '#c9930a',
      animation: 'pulse 1s infinite',
      borderRadius: 2,
    }}
  />
)

/* ─────────────────────────────────────────────
   EverHealth-style ChatbotUI
───────────────────────────────────────────── */
const ChatbotUI = ({ phase }) => {
  const isGreeting   = phase >= 1
  const showChips    = phase >= 1.5
  const showUserMsg  = phase >= 2
  const showBotReply = phase >= 2.5
  const showLead     = phase >= 3
  const highlightChip = showUserMsg ? 'Our services' : null

  const greetingTyped = useTypingEffect(CHAT.greeting, isGreeting, 28)
  const leadTyped     = useTypingEffect(CHAT.leadMsg,  showLead,   26)
  const fillTyped     = useTypingEffect(CHAT.userFill, showLead,   120)

  /* Bot bubble — white/cream like EverHealth */
  const BotBubble = ({ children, delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-start gap-2.5"
    >
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 text-white"
        style={{ background: 'linear-gradient(135deg, #c9930a 0%, #e8b84b 50%, #a07818 100%)' }}
      >
        E
      </div>
      {/* Bubble — pure white like real EverHealth */}
      <div
        className="px-4 py-3 rounded-2xl rounded-tl-sm text-sm leading-relaxed"
        style={{
          background: '#ffffff',
          color: '#1a1a1a',
          maxWidth: '88%',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        }}
      >
        {children}
      </div>
    </motion.div>
  )

  return (
    <div
      className="w-full max-w-[420px] mx-auto rounded-3xl flex flex-col"
      style={{
        /* Liquid glass shell */
        background: 'rgba(245,240,230,0.96)',
        backdropFilter: 'blur(40px) saturate(200%)',
        WebkitBackdropFilter: 'blur(40px) saturate(200%)',
        border: '1px solid rgba(255,255,255,0.6)',
        boxShadow:
          '0 40px 120px rgba(0,0,0,0.60), 0 0 0 1px rgba(255,255,255,0.3) inset, 0 1px 0 rgba(255,255,255,0.8) inset',
        minHeight: 460,
        overflow: 'hidden',
      }}
    >
      {/* ── Header — gold gradient like EverHealth ── */}
      <div
        className="flex items-center gap-3 px-5 py-4"
        style={{
          background: 'linear-gradient(135deg, #b8820a 0%, #d4a520 40%, #c9930a 70%, #9a7010 100%)',
          borderBottom: '1px solid rgba(0,0,0,0.1)',
        }}
      >
        {/* Logo circle */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black text-white flex-shrink-0"
          style={{
            background: 'rgba(255,255,255,0.20)',
            border: '2px solid rgba(255,255,255,0.35)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
          }}
        >
          E
        </div>
        <div>
          <p className="text-white font-bold text-sm leading-none">EverHealth Assistant</p>
          <p className="text-white/80 text-xs mt-0.5 flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
              style={{ boxShadow: '0 0 4px rgba(74,222,128,0.8)' }}
            />
            Online — here to help
          </p>
        </div>
        {/* macOS dots */}
        <div className="ml-auto flex gap-1.5">
          {['#ff5f57', '#febc2e', '#28c840'].map(c => (
            <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
      </div>

      {/* ── Messages ── */}
      <div
        className="flex-1 px-4 py-3 flex flex-col gap-2 overflow-hidden"
        style={{ background: 'rgba(248,244,236,0.95)' }}
      >
        {/* Timestamp header */}
        {isGreeting && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-[10px] text-gray-400 font-medium"
          >
            Today
          </motion.p>
        )}

        {/* Greeting */}
        {isGreeting && (
          <BotBubble>
            {greetingTyped}
            {greetingTyped.length < CHAT.greeting.length && <Cursor />}
          </BotBubble>
        )}

        {/* Timestamp under greeting */}
        {isGreeting && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] text-gray-400 ml-11"
          >
            {CHAT.timestamp}
          </motion.p>
        )}

        {/* Quick-reply chips — dark pills exactly like EverHealth */}
        {showChips && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-2 mt-1"
          >
            {CHAT.chips.map(chip => (
              <motion.div
                key={chip}
                animate={highlightChip === chip
                  ? { scale: [1, 0.97, 1], boxShadow: ['0 0 0px transparent', '0 0 16px rgba(201,147,10,0.5)', '0 0 8px rgba(201,147,10,0.3)'] }
                  : {}
                }
                className="px-5 py-3 rounded-full text-sm font-semibold text-white cursor-pointer select-none active:scale-95 transition-transform"
                onClick={() => {
                  if (chip === 'Contact us') window.open('https://wa.me/917048669917', '_blank')
                  if (chip === 'Book an appointment') window.location.href = 'tel:+917048669917'
                }}
                style={{
                  background: highlightChip === chip
                    ? 'linear-gradient(135deg, #b8820a, #d4a520)'
                    : '#1a1a1a',
                  display: 'inline-block',
                  width: 'fit-content',
                  boxShadow: highlightChip === chip
                    ? '0 4px 16px rgba(201,147,10,0.4)'
                    : '0 2px 4px rgba(0,0,0,0.15)',
                }}
              >
                {chip}
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* User message */}
        {showUserMsg && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end"
          >
            <div
              className="px-4 py-3 rounded-2xl rounded-tr-sm text-sm font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, #b8820a, #d4a520)',
                maxWidth: '75%',
                boxShadow: '0 4px 12px rgba(201,147,10,0.35)',
              }}
            >
              {CHAT.userMsg}
            </div>
          </motion.div>
        )}

        {/* Bot reply */}
        {showBotReply && (
          <BotBubble delay={0.15}>{CHAT.botReply}</BotBubble>
        )}

        {/* Lead question */}
        {showLead && (
          <BotBubble delay={0}>
            {leadTyped}
            {leadTyped.length < CHAT.leadMsg.length && <Cursor />}
          </BotBubble>
        )}
      </div>

      {/* ── Input bar ── */}
      <div
        className="px-4 py-3"
        style={{
          background: 'rgba(248,244,236,0.98)',
          borderTop: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div
          className="flex items-center gap-2 px-4 py-2.5 rounded-full"
          style={{
            background: '#ffffff',
            border: showLead
              ? '1.5px solid rgba(201,147,10,0.60)'
              : '1.5px solid rgba(0,0,0,0.08)',
            boxShadow: showLead
              ? '0 0 16px rgba(201,147,10,0.22)'
              : '0 2px 8px rgba(0,0,0,0.05)',
            transition: 'border 0.35s ease, box-shadow 0.35s ease',
          }}
        >
          <span
            className="flex-1 text-sm"
            style={{ color: showLead && fillTyped ? '#1a1a1a' : '#9ca3af' }}
          >
            {showLead ? (fillTyped || 'Type your name…') : 'Type your message...'}
            {showLead && fillTyped && fillTyped.length < CHAT.userFill.length && <Cursor />}
          </span>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #b8820a, #d4a520)',
              boxShadow: '0 2px 8px rgba(201,147,10,0.45)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 13L13 1M13 1H4M13 1V10" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        {/* EverHealth footer */}
        <p className="text-center text-[10px] text-gray-400 mt-2 flex items-center justify-center gap-1">
          <span
            className="w-1.5 h-1.5 rounded-full inline-block"
            style={{ background: 'linear-gradient(135deg, #b8820a, #d4a520)' }}
          />
          Powered by EverHealth AI
        </p>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   Premium 3-D Case Study card-button
───────────────────────────────────────────── */
const CaseStudyCard = () => {
  const cardRef = useRef(null)
  const [rot, setRot] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    const x = ((e.clientX - left) / width - 0.5) * 18
    const y = -((e.clientY - top) / height - 0.5) * 18
    setRot({ x: y, y: x })
  }
  const handleMouseLeave = () => { setRot({ x: 0, y: 0 }); setHovered(false) }

  return (
    <motion.a
      ref={cardRef}
      href="/chatbot-case-study.html"
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: rot.x, rotateY: rot.y, scale: hovered ? 1.04 : 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 20px',
        borderRadius: '50px',
        background: hovered
          ? 'linear-gradient(135deg, rgba(212,175,55,0.18) 0%, rgba(201,147,10,0.08) 100%)'
          : 'rgba(255,255,255,0.04)',
        border: hovered
          ? '1px solid rgba(212,175,55,0.55)'
          : '1px solid rgba(255,255,255,0.10)',
        boxShadow: hovered
          ? '0 0 24px rgba(212,175,55,0.22), inset 0 1px 0 rgba(255,255,255,0.08)'
          : '0 2px 12px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.06)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        cursor: 'pointer',
        textDecoration: 'none',
        transformStyle: 'preserve-3d',
        perspective: '600px',
        willChange: 'transform',
        transition: 'background 0.3s ease, border 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Icon */}
      <span
        style={{
          width: 26, height: 26, borderRadius: '50%',
          background: hovered
            ? 'linear-gradient(135deg, #b8820a, #d4a520)'
            : 'rgba(212,175,55,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          boxShadow: hovered ? '0 0 12px rgba(212,175,55,0.45)' : 'none',
          transition: 'background 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
          <path d="M2 2h4v4H2zM8 2h4v4H8zM2 8h4v4H2zM8 8h4v2m0 0v2m0-2h-2m2 0h2" stroke={hovered ? '#fff' : '#D4AF37'} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>

      {/* Labels */}
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
        <span
          style={{
            fontSize: '0.72rem', fontWeight: 700,
            color: hovered ? '#D4AF37' : 'rgba(255,255,255,0.65)',
            letterSpacing: '0.04em',
            transition: 'color 0.3s ease',
          }}
        >
          Case Study
        </span>
        <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.28)', fontWeight: 400 }}>
          Full breakdown →
        </span>
      </span>
    </motion.a>
  )
}

/* ─────────────────────────────────────────────
   Section shell — sticky scroll-driven
───────────────────────────────────────────── */
const ChatbotSection = () => {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22, restDelta: 0.001 })

  const chatScale   = useTransform(smooth, [0, 0.25], [0.82, 0.96])
  const chatOpacity = useTransform(smooth, [0, 0.20], [0, 1])

  const [phase, setPhase] = useState(0)
  useEffect(() => {
    const unsub = smooth.on('change', v => {
      if      (v < 0.25) setPhase(0)
      else if (v < 0.42) setPhase(1)
      else if (v < 0.55) setPhase(1.5)
      else if (v < 0.68) setPhase(2)
      else if (v < 0.80) setPhase(2.5)
      else               setPhase(3)
    })
    return unsub
  }, [smooth])

  return (
    <section
      ref={sectionRef}
      id="ai-automation"
      style={{ height: '340vh', position: 'relative' }}
    >
      <div
        style={{
          position: 'sticky', top: 0,
          height: '100vh',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          paddingTop: '20px', paddingBottom: '20px',
          overflow: 'hidden',
        }}
      >
        {/* Ambient blobs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div style={{
            position: 'absolute', top: '-8%', left: '5%',
            width: '50vw', height: '50vw', maxWidth: 580, maxHeight: 580,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,112,243,0.14) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }} />
          <div style={{
            position: 'absolute', bottom: '-8%', right: '5%',
            width: '45vw', height: '45vw', maxWidth: 520, maxHeight: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201,147,10,0.10) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }} />
          <motion.div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: '65vw', height: '45vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(201,147,10,0.06) 0%, transparent 70%)',
            filter: 'blur(60px)',
            opacity: chatOpacity,
          }} />
        </div>

        {/* Section title — always visible */}
        <div className="relative z-10 text-center mb-5 px-4">
          <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-cyan-400/80 block mb-1">
            Live Project
          </span>
          <h2
            className="font-black text-white mb-1.5"
            style={{ fontSize: 'clamp(1.2rem, 3vw, 2.2rem)', letterSpacing: '-0.03em', lineHeight: 1.1 }}
          >
            EverHealth <span className="text-gradient">AI Chatbot</span>
          </h2>
          <p className="text-white/40 text-[12px] max-w-sm mx-auto mb-4 leading-relaxed">
            This AI chatbot handles real conversations, guides users, and captures leads automatically.
            <br />
            <span className="text-white/25">Scroll to see it in action.</span>
          </p>

          {/* CTA row */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {/* Live Chatbot button */}
            <a
              href="https://everhealthinstitute.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex"
              style={{ fontSize: '0.8rem', padding: '10px 22px' }}
            >
              Try Live Chatbot
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            {/* ── Premium 3-D Case Study card-button ── */}
            <CaseStudyCard />
          </div>
        </div>

        {/* Chat window — scroll-animated */}
        <motion.div
          className="relative z-10 w-full px-6"
          style={{ scale: chatScale, opacity: chatOpacity, willChange: 'transform, opacity' }}
        >
          {/* Outer glow ring */}
          <div
            style={{
              maxWidth: 420, margin: '0 auto',
              borderRadius: 28,
              boxShadow: '0 0 80px rgba(201,147,10,0.15), 0 0 160px rgba(0,112,243,0.08)',
            }}
          >
            <ChatbotUI phase={phase} />
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.p
          style={{ opacity: useTransform(smooth, [0, 0.18], [1, 0]) }}
          className="absolute bottom-8 text-white/20 text-xs tracking-[0.18em] uppercase"
        >
          Scroll to explore
        </motion.p>
      </div>
    </section>
  )
}

export default ChatbotSection
