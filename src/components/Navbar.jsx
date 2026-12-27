import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Work', href: '#content-systems' },
  { label: 'AI', href: '#ai-automation' },
  { label: 'Web', href: '#digital-experience' },
  { label: 'About', href: '#what-i-do' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const destination = useRef(null)

  function selectSection(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    destination.current = event.currentTarget.hash
    setMenuOpen(false)
  }

  // Finish the menu's height animation before starting smooth navigation.
  function navigateAfterClose() {
    const hash = destination.current
    destination.current = null
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (!target) return
    if (location.hash !== hash) history.pushState(null, '', hash)
    target.scrollIntoView({ block: 'start' })
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        padding: scrolled ? '14px 0' : '20px 0',
        background: scrolled ? 'rgba(1,1,1,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      }}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={menuOpen ? selectSection : undefined}
          className="text-white font-bold text-lg tracking-tight"
          style={{ letterSpacing: '-0.02em' }}
        >
          Abhishek
          <span className="text-cyan-400">.</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-white/50 hover:text-white transition-colors duration-200 font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <a 
            href="https://wa.me/917048669917" 
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary" 
            style={{ padding: '10px 22px', fontSize: '0.82rem' }}
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <motion.div
            animate={menuOpen ? 'open' : 'closed'}
            className="flex flex-col gap-1.5 w-5"
          >
            <motion.span
              variants={{ open: { rotate: 45, y: 7 }, closed: { rotate: 0, y: 0 } }}
              className="block h-0.5 w-full bg-current rounded"
            />
            <motion.span
              variants={{ open: { opacity: 0 }, closed: { opacity: 1 } }}
              className="block h-0.5 w-full bg-current rounded"
            />
            <motion.span
              variants={{ open: { rotate: -45, y: -7 }, closed: { rotate: 0, y: 0 } }}
              className="block h-0.5 w-full bg-current rounded"
            />
          </motion.div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence onExitComplete={navigateAfterClose}>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{
              background: 'rgba(1,1,1,0.95)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div className="container py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/60 hover:text-white text-base font-medium transition-colors"
                  onClick={selectSection}
                >
                  {link.label}
                </a>
              ))}
              <a 
                href="https://wa.me/917048669917" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-fit mt-2"
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
