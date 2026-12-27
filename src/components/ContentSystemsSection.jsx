import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const projects = [
  { id: 'apple-motion-landscape', title: 'Apple Style Motion Graphics', tag: 'Motion Design', aspect: '16/9' },
  { id: 'siddhartha-storytelling', title: 'Siddhartha Confidence Storytelling', tag: 'Storytelling', aspect: '9/16' },
  { id: 'vibe-hocco-reel', title: 'Vibe Creative Hocco Reel', tag: 'Creative · Client', aspect: '9/16' },
  { id: 'intro-landscape', title: 'Intro Reel', tag: 'Showreel · Featured', aspect: '16/9' },
  { id: 'good-gasolina-promo', title: 'Good Gasolina Promo Work', tag: 'Promo · Client', aspect: '9/16' },
  { id: 'editor-thought-process', title: 'Video Editor Thought Process', tag: 'Behind the Scenes', aspect: '9/16' },
  { id: 'workly-landscape', title: 'Workly Final', tag: 'Brand Film', aspect: '16/9' },
  { id: 'bounc-brand-identity', title: 'Bounc Brand Identity', tag: 'Brand Identity', aspect: '4/5' },
]

// Pair each landscape with a portrait. Mobile follows the original project order.
const columns = [[1, 6], [0, 4], [3, 5], [7, 2]]

function VideoCard({ project, order, onOpen }) {
  const { id, title, tag, aspect } = project
  const reducedMotion = useReducedMotion()
  const timer = useRef()
  const [preview, setPreview] = useState(false)

  useEffect(() => () => clearTimeout(timer.current), [])

  function startPreview(event) {
    if (event.pointerType !== 'mouse' || reducedMotion || navigator.connection?.saveData) return
    timer.current = setTimeout(() => setPreview(true), 160)
  }

  function stopPreview() {
    clearTimeout(timer.current)
    setPreview(false)
  }

  return (
    <motion.button
      type="button"
      aria-label={`Play ${title}`}
      aria-haspopup="dialog"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '80px' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="project-card group relative w-full overflow-hidden rounded-2xl text-left bg-white/5"
      style={{ aspectRatio: aspect, '--mobile-order': order }}
      data-aspect={aspect}
      onPointerEnter={startPreview}
      onPointerLeave={stopPreview}
      onPointerCancel={stopPreview}
      onClick={() => { stopPreview(); onOpen(project) }}
    >
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src={`/posters/${id}.webp`}
        loading="lazy" decoding="async" alt=""
      />
      {preview && (
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-200"
          src={`/previews/${id}.mp4`}
          onPlaying={event => { event.currentTarget.style.opacity = 1 }}
          onError={stopPreview}
          autoPlay muted playsInline loop aria-hidden="true"
        />
      )}
      <span className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15 group-hover:ring-cyan-400/70"
        style={{ background: 'linear-gradient(0deg, rgba(0,0,0,.94), rgba(0,0,0,.58) 3.5rem, transparent 7rem)' }}
      />
      <span className="absolute top-2.5 right-2.5 flex items-center justify-center w-8 h-8 rounded-full bg-black/45 border border-white/40 group-hover:bg-cyan-400 group-hover:text-black transition-colors">
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 1.5l8 4.5-8 4.5V1.5z" fill="currentColor"/>
        </svg>
      </span>
      <span className="absolute bottom-0 inset-x-0 p-3 sm:p-4">
        <span className="block text-[10px] font-bold tracking-wider uppercase text-cyan-300 mb-0.5">{tag}</span>
        <span className="block font-semibold text-[13px] sm:text-sm leading-snug">{title}</span>
      </span>
    </motion.button>
  )
}

function VideoModal({ project, onClose }) {
  const dialog = useRef(null)

  useLayoutEffect(() => {
    const element = dialog.current
    const previousOverflow = document.documentElement.style.overflow
    element.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = previousOverflow
      element.close()
    }
  }, [])

  return (
    <dialog
      ref={dialog} aria-label={project.title} className="project-player"
      data-aspect={project.aspect}
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
    >
      <div className="flex gap-2 items-center justify-between pb-2 text-sm font-semibold">
        {project.title}
        <button type="button" onClick={onClose} aria-label="Close video"
          className="w-10 h-10 shrink-0 rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20">
          ×
        </button>
      </div>
      <video
        className="block w-full rounded-xl bg-black object-contain"
        style={{ aspectRatio: project.aspect }}
        src={`/videos/${project.id}.mp4`}
        poster={`/posters/${project.id}.webp`}
        autoPlay playsInline controls loop
      />
    </dialog>
  )
}

export default function ContentSystemsSection() {
  const [openVideo, setOpenVideo] = useState(null)
  return (
    <section id="content-systems" className="section">
      <div className="container">
        <div className="mb-8 md:mb-10 max-w-lg">
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-cyan-400/80 mb-3.5 block">
            Content Systems
          </span>
          <h2 className="font-black text-white mb-3 leading-none"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', letterSpacing: '-0.04em' }}>
            Content that<br /><span className="text-gradient">performs.</span>
          </h2>
          <p className="text-white/65 text-sm leading-relaxed mt-3">
            <span className="preview-hint">Hover to preview. </span>Choose a project to play the full video.
          </p>
        </div>
        <div className="project-grid">
          {columns.map(column => (
            <div className="project-column" key={column[0]}>
              {column.map(index => (
                <VideoCard key={projects[index].id} project={projects[index]} order={index} onOpen={setOpenVideo} />
              ))}
            </div>
          ))}
        </div>
      </div>
      {openVideo && <VideoModal project={openVideo} onClose={() => setOpenVideo(null)} />}
    </section>
  )
}
