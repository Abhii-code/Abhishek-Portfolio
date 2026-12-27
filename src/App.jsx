import { lazy, Suspense, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import WebGLBackground from './components/WebGLBackground'

const ContentSystemsSection    = lazy(() => import('./components/ContentSystemsSection'))
const ChatbotSection           = lazy(() => import('./components/ChatbotSection'))
const DigitalExperienceSection = lazy(() => import('./components/DigitalExperienceSection'))
const WhatIDoSection           = lazy(() => import('./components/WhatIDoSection'))
const HowIBuildSection         = lazy(() => import('./components/HowIBuildSection'))
const FinalCTA                 = lazy(() => import('./components/FinalCTA'))
const ChatbotCaseStudy         = lazy(() => import('./components/ChatbotCaseStudy'))

const Loader = () => (
  <div className="section flex items-center justify-center">
    <div className="w-5 h-5 rounded-full border-2 border-cyan-400/20 border-t-cyan-400 animate-spin" />
  </div>
)

function App() {
  const [showCaseStudy, setShowCaseStudy] = useState(false)

  /* ── Case Study view ── */
  if (showCaseStudy) {
    return (
      <Suspense fallback={<Loader />}>
        <ChatbotCaseStudy onBack={() => setShowCaseStudy(false)} />
      </Suspense>
    )
  }

  /* ── Portfolio view ── */
  return (
    <MotionConfig reducedMotion="user">
      {/* ── WebGL background — fixed behind everything ── */}
      <WebGLBackground />

      {/* ── Foreground — sits above the canvas ── */}
      <div
        className="relative min-h-screen"
        style={{
          color: '#fff',
          fontFamily: "'Inter', system-ui, sans-serif",
          zIndex: 1,
        }}
      >
        <Navbar />

        <main>
          <HeroSection />

          <Suspense fallback={<Loader />}>
            <ContentSystemsSection />
          </Suspense>

          <Suspense fallback={<Loader />}>
            <ChatbotSection onOpenCaseStudy={() => setShowCaseStudy(true)} />
          </Suspense>

          <div id="lower-page">
            <Suspense fallback={<Loader />}>
              <DigitalExperienceSection />
            </Suspense>

            <Suspense fallback={<Loader />}>
              <WhatIDoSection />
            </Suspense>

            <Suspense fallback={<Loader />}>
              <HowIBuildSection />
            </Suspense>

            <Suspense fallback={<Loader />}>
              <FinalCTA />
            </Suspense>
          </div>
        </main>
      </div>
    </MotionConfig>
  )
}

export default App

