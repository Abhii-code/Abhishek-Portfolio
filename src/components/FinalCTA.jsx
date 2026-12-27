import { motion } from 'framer-motion'

const FinalCTA = () => (
  <section id="contact" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
    {/* Ambient radial glow behind */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(0,229,255,0.065) 0%, rgba(0,112,243,0.04) 50%, transparent 80%)',
      }}
    />

    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative text-center max-w-2xl mx-auto py-24"
      >
        {/* Connector line above */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,229,255,0.30))' }}
        />
        {/* Dot at bottom of line */}
        <div
          className="absolute top-14 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
          style={{ background: '#00e5ff', boxShadow: '0 0 10px rgba(0,229,255,0.8)' }}
        />

        <span className="text-xs font-bold tracking-[0.16em] uppercase text-cyan-400/80 block mb-6">
          Let's Build
        </span>

        <h2
          className="font-black text-white mb-5 leading-[1.08]"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', letterSpacing: '-0.04em' }}
        >
          If you want systems
          <br />
          that actually drive results,
          <br />
          <span className="text-gradient">let's build.</span>
        </h2>

        <p className="text-white/35 text-base mb-12 leading-relaxed">
          Not another agency. One operator who builds the whole thing.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="tel:+917048669917"
            className="btn-primary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Get a Call
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
          <motion.a
            href="https://wa.me/917048669917"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Contact
          </motion.a>
        </div>

        <p className="mt-14 text-white/18 text-xs tracking-widest uppercase">
          Built clean. Built to convert.
        </p>
      </motion.div>

      {/* Footer */}
      <div
        className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 mt-4"
        style={{ borderTop: '1px solid rgba(255,255,255,0.055)' }}
      >
        <p className="text-white/20 text-xs">
          © {new Date().getFullYear()} Abhishek · All rights reserved
        </p>
        <div className="flex gap-6">
          {[
            { name: 'WhatsApp', href: 'https://wa.me/917048669917' },
            { name: 'Instagram', href: 'https://www.instagram.com/acerbic.abhii/?hl=en' },
            { name: 'LinkedIn', href: 'https://www.linkedin.com/in/abhishek-israni-4200b53a7/' }
          ].map(s => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/22 text-xs hover:text-white/55 transition-colors duration-250"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default FinalCTA
