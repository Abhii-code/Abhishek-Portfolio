import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/* ─── Scroll-progress bar ─── */
const ScrollBar = () => {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0, height: 3, zIndex: 200,
        background: 'linear-gradient(90deg, #D4AF37, #00E5FF)',
        scaleX: scrollYProgress, transformOrigin: 'left',
        width: '100%',
      }}
    />
  )
}

/* ─── Reveal wrapper ─── */
const Reveal = ({ children, delay = 0, x = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 32, x }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
)

/* ─── Glass card ─── */
const Card = ({ children, className = '', style = {} }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 36 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ translateY: -6, transition: { duration: 0.35 } }}
    style={{
      background: 'rgba(255,255,255,0.025)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 22,
      padding: 36,
      boxShadow: '0 4px 28px rgba(0,0,0,0.22), inset 0 0 0 1px rgba(255,255,255,0.05)',
      ...style,
    }}
  >
    {children}
  </motion.div>
)

/* ─── Stat counter ─── */
const Stat = ({ value, suffix = '', label, focal = false }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })

  return (
    <div ref={ref} style={{ textAlign: 'center', position: 'relative', padding: '36px 40px' }}>
      {/* glow */}
      <motion.div
        style={{
          position: 'absolute', top: '50%', left: '50%',
          width: 260, height: 260, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,175,55,0.35) 0%, transparent 70%)',
          transform: 'translate(-50%,-50%)', zIndex: 0,
          opacity: useTransform(scrollYProgress, [0, 1], [0, 1]),
        }}
      />
      <motion.span
        style={{
          display: 'block', position: 'relative', zIndex: 1,
          fontFamily: "'Outfit', sans-serif", fontWeight: 700,
          fontSize: focal ? 'clamp(4.5rem,10vw,7rem)' : 'clamp(3.5rem,8vw,5.5rem)',
          lineHeight: 1, marginBottom: 14,
          ...(focal
            ? {
                background: 'linear-gradient(135deg,#fff 0%,#D4AF37 50%,#C5A028 100%)',
                backgroundClip: 'text', WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 40px rgba(212,175,55,0.5))',
              }
            : { color: '#D4AF37', textShadow: '0 0 30px rgba(212,175,55,0.35)' }),
        }}
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {value}{suffix}
      </motion.span>
      <p style={{ color: '#94A3B8', fontSize: '1rem', maxWidth: 190, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {label}
      </p>
    </div>
  )
}

/* ─── Timeline step ─── */
const Step = ({ week, title, desc, icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-30px' }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, minWidth: 120 }}
  >
    <motion.div
      whileHover={{ borderColor: '#D4AF37', boxShadow: '0 0 20px rgba(212,175,55,0.4)' }}
      style={{
        width: 50, height: 50, borderRadius: '50%',
        background: '#04060F', border: '2px solid rgba(255,255,255,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 18, fontSize: 19, transition: 'all 0.3s ease',
      }}
    >
      {icon}
    </motion.div>
    <p style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6 }}>{week}</p>
    <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 6 }}>{title}</h4>
    <p style={{ fontSize: '0.8rem', color: '#94A3B8', textAlign: 'center' }}>{desc}</p>
  </motion.div>
)

/* ═══════════════════════════════════════════
   Main Case Study Component
═══════════════════════════════════════════ */
const ChatbotCaseStudy = ({ onBack }) => {
  /* lock body scroll on mount, restore on unmount */
  useEffect(() => {
    const prev = document.documentElement.style.overflowY
    document.documentElement.style.overflowY = 'auto'
    window.scrollTo({ top: 0 })
    return () => { document.documentElement.style.overflowY = prev }
  }, [])

  const orb = (color, style) => (
    <div style={{
      position: 'absolute', borderRadius: '50%',
      filter: 'blur(80px)', opacity: 0.18, ...style,
      background: color, pointerEvents: 'none',
    }} />
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        minHeight: '100vh',
        background: '#070B1D',
        color: '#fff',
        fontFamily: "'Inter', system-ui, sans-serif",
        overflowX: 'hidden',
        position: 'relative',
      }}
    >
      <ScrollBar />

      {/* Ambient orbs (fixed) */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {orb('#D4AF37', { width: 420, height: 420, top: '8%', right: '-6%' })}
        {orb('#00E5FF', { width: 320, height: 320, top: '48%', left: '28%' })}
        {orb('#04060F', { width: 500, height: 500, bottom: '8%', left: '-12%' })}
      </div>

      {/* Back button */}
      <motion.button
        onClick={() => { onBack(); window.scrollTo({ top: 0 }) }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ borderColor: 'rgba(212,175,55,0.5)', color: '#D4AF37', background: 'rgba(212,175,55,0.08)' }}
        style={{
          position: 'fixed', top: 24, left: 24, zIndex: 100,
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '10px 20px', borderRadius: 50,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.12)',
          color: '#94A3B8', fontSize: '0.85rem', fontWeight: 500,
          backdropFilter: 'blur(12px)', cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 7H3M3 7L7 3M3 7L7 11" />
        </svg>
        Back to Portfolio
      </motion.button>

      {/* CONTENT */}
      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* ── HERO ── */}
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 5% 80px', textAlign: 'center' }}>
          <div style={{ maxWidth: 780 }}>
            <Reveal>
              <span style={{ fontSize: '0.95rem', color: '#D4AF37', letterSpacing: '4px', textTransform: 'uppercase', display: 'block', marginBottom: 20 }}>
                Everhealth AI Assistant
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 700,
                fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 1.1, marginBottom: 26,
                background: 'linear-gradient(to bottom, #fff 40%, #94a3b8)',
                backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                AI Concierge Experience for Modern Healthcare
              </h1>
            </Reveal>
            <Reveal delay={0.18}>
              <p style={{ fontSize: '1.15rem', color: '#94A3B8', marginBottom: 36, lineHeight: 1.75 }}>
                Merging luxury patient hospitality with advanced artificial intelligence to automate premium medical interactions.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <a
                href="https://everhealthinstitute.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '16px 36px', borderRadius: 50,
                  background: 'linear-gradient(135deg, #D4AF37, #C5A028)',
                  color: '#04060F', fontWeight: 700, fontSize: '1rem',
                  textDecoration: 'none', boxShadow: '0 0 28px rgba(212,175,55,0.4)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 0 44px rgba(212,175,55,0.6)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 0 28px rgba(212,175,55,0.4)' }}
              >
                View Live Chatbot
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </Reveal>
          </div>
        </section>

        {/* ── CLIENT CONTEXT ── */}
        <section style={{ padding: '100px 5%' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 60, alignItems: 'center' }}>
            <div>
              <Reveal><span style={{ display: 'block', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: 3, fontWeight: 600, marginBottom: 14 }}>The Client</span></Reveal>
              <Reveal delay={0.08}><h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', marginBottom: 22 }}>EverHealth Institute</h2></Reveal>
              <Reveal delay={0.12}>
                <p style={{ color: '#94A3B8', lineHeight: 1.8, marginBottom: 18 }}>
                  A premium private healthcare provider offering physical therapy, care navigation, and AI-powered wellness programs. Their clientele expects concierge-level service — digital or otherwise.
                </p>
                <p style={{ color: '#94A3B8', lineHeight: 1.8 }}>
                  The brief: automate the first touchpoint with patients without losing warmth, trust, or brand prestige.
                </p>
              </Reveal>
            </div>
            <Card>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                {[
                  ['Industry', 'Healthcare'],
                  ['Platform', 'WordPress + AI API'],
                  ['Timeline', '6 weeks'],
                  ['My Role', 'Full-Stack Build'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 6 }}>{k}</p>
                    <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{v}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* ── PROBLEM ── */}
        <section style={{ padding: '100px 5%', background: 'linear-gradient(to bottom, #070B1D, #04060F)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <Reveal><span style={{ display: 'block', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: 3, fontWeight: 600, marginBottom: 14 }}>The Challenge</span></Reveal>
            <Reveal delay={0.08}><h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 'clamp(2rem,4.5vw,3.4rem)', marginBottom: 50, maxWidth: 860 }}>Why the old way wasn't working</h2></Reveal>
            {[
              { icon: '⚡', title: 'Staff Overloaded with Repetitive Queries', body: 'Over 60% of incoming calls were about services, pricing, and appointment booking — routine interactions consuming hours of clinical staff time daily.' },
              { icon: '🌙', title: 'Leads Slipping Through After Hours', body: 'Without 24/7 coverage, potential patients who visited the website late at night would simply leave — no warm handoff, no capture, no follow-up.' },
              { icon: '🎯', title: 'No Consistent First Impression', body: 'The patient experience varied wildly depending on who answered. The brand needed a consistent, elevated first touchpoint that reflected its premium identity.' },
            ].map((p, i) => (
              <Card key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 28, marginBottom: 24, padding: '28px 36px' }}>
                <div style={{ width: 54, height: 54, borderRadius: '50%', background: 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 22 }}>
                  {p.icon}
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ color: '#94A3B8', lineHeight: 1.7 }}>{p.body}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* ── SOLUTION ── */}
        <section style={{ padding: '100px 5%' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <Reveal><span style={{ display: 'block', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: 3, fontWeight: 600, marginBottom: 14 }}>The Build</span></Reveal>
            <Reveal delay={0.08}><h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 'clamp(2rem,4.5vw,3.4rem)', marginBottom: 50, maxWidth: 860 }}>What I designed &amp; shipped</h2></Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 26 }}>
              {[
                { icon: '🧠', title: 'GPT-Powered Intelligence', body: "Custom system prompt trained on EverHealth's services, tone, and patient FAQs. The bot speaks naturally, not robotically." },
                { icon: '👤', title: 'Smart Lead Capture', body: 'Conversational lead capture flow — name, contact, and intent collected with zero friction and routed to Google Sheets in real-time.' },
                { icon: '✨', title: 'Luxury UI Design', body: "Gold-gradient branded widget with smooth animations — pixel-matched to EverHealth's premium visual language." },
                { icon: '⚡', title: 'Vercel Edge API', body: 'Serverless backend handles OpenAI calls with rate limiting, error handling, and sub-100ms cold starts globally.' },
                { icon: '📱', title: 'WordPress Embedded', body: 'Delivered as a lightweight script injected via WPCode — no plugin bloat, no site slowdown, works on all devices.' },
                { icon: '🌙', title: 'Always-On Coverage', body: '24/7 patient engagement with no additional staff cost. Handles unlimited concurrent conversations without breaking a sweat.' },
              ].map((s, i) => (
                <Card key={i}>
                  <span style={{ fontSize: 28, display: 'block', marginBottom: 18 }}>{s.icon}</span>
                  <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.93rem', lineHeight: 1.7 }}>{s.body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── TIMELINE ── */}
        <section style={{ padding: '100px 5%', background: 'linear-gradient(to bottom, #04060F, #070B1D)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <Reveal><span style={{ display: 'block', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: 3, fontWeight: 600, marginBottom: 14 }}>How I Built It</span></Reveal>
            <Reveal delay={0.08}><h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 'clamp(2rem,4.5vw,3.4rem)', marginBottom: 60, maxWidth: 860 }}>From brief to live in 6 weeks</h2></Reveal>
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
              <div style={{ position: 'absolute', top: 25, left: 0, width: '100%', height: 1, background: 'rgba(255,255,255,0.08)' }} />
              <Step week="Week 1"  title="Discovery"    icon="🔍" desc="Audit all patient touchpoints, map FAQs, define tone of voice" />
              <Step week="Week 2"  title="UI Design"    icon="🎨" desc="High-fidelity mockups reviewed & approved by client" />
              <Step week="Week 3–4" title="Development" icon="💻" desc="Frontend widget + Vercel API backend built and integrated" />
              <Step week="Week 5–6" title="Launch"      icon="🚀" desc="QA across devices, WordPress injection, lead flow verified live" />
            </div>
          </div>
        </section>

        {/* ── RESULTS ── */}
        <section style={{ padding: '100px 5%' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
            <Reveal><span style={{ display: 'block', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: 3, fontWeight: 600, marginBottom: 14 }}>The Impact</span></Reveal>
            <Reveal delay={0.08}><h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 'clamp(2rem,4.5vw,3.4rem)', marginBottom: 60 }}>Numbers that moved the needle</h2></Reveal>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
              <Stat value="70" suffix="%" label="Drop in repetitive staff enquiries within 2 weeks of launch" />
              <Stat value="24" suffix="h" label="Hours/day the chatbot runs — zero human oversight needed" focal />
              <Stat value="3" suffix="×" label="Increase in after-hours leads captured vs. previous baseline" />
            </div>
          </div>
        </section>

        {/* ── BUSINESS IMPACT ── */}
        <section style={{ padding: '100px 5%', background: 'linear-gradient(to bottom, #04060F, #070B1D)' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <Reveal><span style={{ display: 'block', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: 3, fontWeight: 600, marginBottom: 14 }}>Business Value</span></Reveal>
            <Reveal delay={0.08}><h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 'clamp(2rem,4.5vw,3.4rem)', marginBottom: 50, maxWidth: 860 }}>What this means in plain language</h2></Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 26 }}>
              {[
                { title: '💰 Revenue Protected', body: "Every after-hours visitor can now start a conversation that eventually converts — the bot doesn't sleep and doesn't miss a prospect." },
                { title: '⏱ Staff Time Reclaimed', body: 'Clinical and admin staff now focus on in-person care, not answering "what are your hours?" for the fifteenth time that day.' },
                { title: '🎯 Brand Elevated', body: 'Patients experience a polished, premium first touch that matches their expectation of a high-end healthcare provider.' },
                { title: '📊 Data-Driven Leads', body: 'Every qualified lead lands directly in Google Sheets — no middleman, no delay, ready for follow-up the next morning.' },
              ].map((b, i) => (
                <Card key={i}>
                  <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 10, color: '#D4AF37' }}>{b.title}</h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.93rem', lineHeight: 1.7 }}>{b.body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ── CLOSING CTA ── */}
        <section style={{ padding: '120px 5%', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: 0, zIndex: 0,
            background: 'radial-gradient(circle at 20% 30%,rgba(212,175,55,0.08) 0%,transparent 55%), radial-gradient(circle at 80% 70%,rgba(197,160,40,0.08) 0%,transparent 55%)',
            filter: 'blur(60px)',
          }} />
          <div style={{ position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto' }}>
            <Reveal>
              <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 'clamp(2.2rem,5.5vw,4rem)', lineHeight: 1.15, marginBottom: 24 }}>
                Want something like this
                <br />
                <span style={{ background: 'linear-gradient(135deg,#D4AF37,#C5A028)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  built for your business?
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p style={{ color: '#94A3B8', fontSize: '1.08rem', marginBottom: 40, lineHeight: 1.75 }}>
                I build AI-powered products that work 24/7 — automating conversations, capturing leads, and elevating your brand.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <a
                href="https://wa.me/917048669917"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '16px 36px', borderRadius: 50,
                  background: 'linear-gradient(135deg,#D4AF37,#C5A028)',
                  color: '#04060F', fontWeight: 700, fontSize: '1rem',
                  textDecoration: 'none', boxShadow: '0 0 28px rgba(212,175,55,0.4)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 0 48px rgba(212,175,55,0.65)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 0 28px rgba(212,175,55,0.4)' }}
              >
                Let's Talk
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </Reveal>
          </div>
        </section>

      </div>
    </motion.div>
  )
}

export default ChatbotCaseStudy
