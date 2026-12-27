import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'

const choices = ['Book an appointment', 'Our services', 'Insurance & pricing', 'Contact us']

function Message({ children }) {
  return (
    <div className="flex items-start gap-2">
      <span className="chat-gold w-7 h-7 shrink-0 grid place-items-center rounded-full text-xs font-bold">E</span>
      <div className="bg-white text-neutral-900 px-3 py-2 rounded-2xl rounded-tl-sm shadow-sm">
        {children}
      </div>
    </div>
  )
}

function ChatDemo({ progress }) {
  const viewport = useRef(null)
  const transcript = useRef(null)
  const choicesEnd = useMotionValue(0)
  const answerEnd = useMotionValue(0)
  const lastEnd = useMotionValue(0)

  // Measure only on layout changes. Scrubbing updates transforms, never the DOM tree.
  useLayoutEffect(() => {
    const track = transcript.current
    const frame = viewport.current
    const measure = () => {
      const overflow = row => Math.max(0, row.offsetTop + row.offsetHeight + 12 - frame.clientHeight)
      choicesEnd.set(overflow(track.children[1]))
      answerEnd.set(overflow(track.children[2]))
      lastEnd.set(overflow(track.lastElementChild))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    observer.observe(frame)
    measure()
    return () => observer.disconnect()
  }, [choicesEnd, answerEnd, lastEnd])

  const y = useTransform(() => {
    const position = progress.get()
    const first = choicesEnd.get()
    const second = answerEnd.get()
    const last = lastEnd.get()
    const ramp = (from, to) => Math.max(0, Math.min(1, (position - from) / (to - from)))
    return -(first * ramp(.08, .25) + (second - first) * ramp(.35, .56) + (last - second) * ramp(.63, .79))
  })
  const choicesOpacity = useTransform(progress, [.04, .18], [0, 1])
  const selection = useTransform(progress, [.23, .31], [0, 1])
  const userOpacity = useTransform(progress, [.33, .43], [0, 1])
  const replyOpacity = useTransform(progress, [.46, .57], [0, 1])
  const followUp = useTransform(progress, [.63, .75], [0, 1])
  const placeholder = useTransform(progress, [.75, .8], [1, 0])
  const nameReveal = useTransform(progress, [.8, .91], ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'])

  return (
    <div className="chat-window" role="img" aria-label="Example EverHealth conversation. A visitor asks about services and the assistant offers to connect them with the team.">
      <div className="chat-gold flex items-center gap-3 px-4 py-3">
        <span className="grid place-items-center rounded-full w-9 h-9 bg-white/20 border border-white/40 font-black">E</span>
        <div>
          <div className="font-bold text-sm">EverHealth Assistant</div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-green-300" /> Online · Here to help
          </div>
        </div>
      </div>
      <div ref={viewport} className="chat-viewport min-h-0 overflow-hidden">
        <motion.div ref={transcript} className="chat-track relative flex flex-col gap-3 p-3" style={{ y }}>
          <div>
            <div className="mb-2 text-center text-[10px] text-neutral-500">Today</div>
            <Message>Hello 👋 Welcome to EverHealth Institute. How can I assist you today?</Message>
          </div>
          <motion.div className="flex flex-wrap gap-1.5" style={{ opacity: choicesOpacity }}>
            {choices.map(choice => (
              <span key={choice} className="relative rounded-full bg-neutral-900 text-white font-semibold px-3 py-2 text-xs">
                {choice === 'Our services' && (
                  <motion.span className="chat-gold absolute inset-0 rounded-full" style={{ opacity: selection }} />
                )}
                <span className="relative">{choice}</span>
              </span>
            ))}
          </motion.div>
          <div className="flex flex-col gap-3">
            <motion.div className="chat-gold self-end px-3 py-2 rounded-2xl rounded-tr-sm font-semibold" style={{ opacity: userOpacity }}>
              Our services
            </motion.div>
            <motion.div style={{ opacity: replyOpacity }}>
              <Message>Great choice! We offer Physical Therapy, Care Navigation, and AI-powered wellness programs. Which service can I tell you more about?</Message>
            </motion.div>
          </div>
          <motion.div style={{ opacity: followUp }}>
            <Message>I'd love to connect you directly. What's your name?</Message>
          </motion.div>
        </motion.div>
      </div>
      <div className="border-t border-black/10 px-3 py-2">
        <div className="flex items-center justify-between bg-white py-1.5 pl-4 pr-2 rounded-full">
          <span className="relative">
            <motion.span className="chat-placeholder text-neutral-500" style={{ opacity: placeholder }}>Type your message…</motion.span>
            <motion.span className="chat-name absolute left-0 top-0" style={{ clipPath: nameReveal }}>Alex</motion.span>
          </span>
          <span className="chat-gold grid place-items-center w-7 h-7 rounded-full">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 13L13 1M13 1H4M13 1V10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </span>
        </div>
        <div className="chat-credit text-center text-[10px] text-neutral-500 mt-1">Powered by EverHealth AI</div>
      </div>
    </div>
  )
}

export default function ChatbotSection({ onOpenCaseStudy }) {
  const section = useRef(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 32, mass: .7, restDelta: .0005 })
  const scale = useTransform(progress, [0, .2], [.97, 1])

  return (
    <section id="ai-automation" className="chat-section" ref={section}>
      <div className="chat-stage">
        <div className="chat-intro text-center">
          <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-cyan-400">Live Project</span>
          <h2 className="font-black tracking-tight text-2xl sm:text-4xl">
            EverHealth <span className="text-gradient">AI Chatbot</span>
          </h2>
          <p className="text-white/70 text-sm max-w-sm mx-auto mt-2">
            This AI chatbot handles real conversations, guides users, and captures leads automatically.
            <span className="chat-hint mt-1 text-xs text-white/60">Scroll through the conversation ↓</span>
          </p>
          <div className="flex justify-center gap-2 mt-4">
            <a href="https://everhealthinstitute.com/" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Try Live Chatbot ↗
            </a>
            <button type="button" className="btn-outline" onClick={onOpenCaseStudy}>Case Study →</button>
          </div>
        </div>
        <motion.div className="chat-shell" style={{ scale }}>
          <ChatDemo progress={progress} />
          <div className="chat-progress" aria-hidden="true">
            <motion.div className="h-full bg-cyan-400 origin-left" style={{ scaleX: progress }} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
