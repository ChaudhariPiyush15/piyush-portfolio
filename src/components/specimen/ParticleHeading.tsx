// Adapted from "Particle Text" from 000h by Cojeev, MIT licence
// Source: https://cojeev.com/ui/docs/particle-text/ (21st.dev id 37510, author luv-jeri_c92deb60)
// Kept: alpha-mask sampling, 1.8s cubic gather, pointer repel (desktop only).
// Replaced useReferenceText with local IntersectionObserver, reduced-motion, and visibility tracking.

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import '@/components/specimen/ParticleHeading.css'

interface ParticleHeadingProps {
  readonly id?: string
  readonly text: string
  readonly density?: number
  readonly particleSize?: number
  readonly repelRadius?: number
  readonly paused?: boolean
  readonly className?: string
}

interface Particle {
  x: number
  y: number
  tx: number
  ty: number
  seed: number
}

const MAX_PARTICLES = 2500

function bounded(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback
}

export function ParticleHeading({
  id,
  text,
  density = 5,
  particleSize = 1.5,
  repelRadius = 70,
  paused = false,
  className = '',
}: ParticleHeadingProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef<{ x: number; y: number } | null>(null)
  const sizeRef = useRef<{ w: number; h: number }>({ w: 1, h: 1 })

  const [inView, setInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true,
  )

  useEffect(() => {
    const el = hostRef.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setInView(entry.isIntersecting)
        }
      },
      { threshold: 0.1 },
    )
    io.observe(el)

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches)
    }
    mq.addEventListener('change', onMotionChange)

    const onVisibilityChange = () => {
      setTabVisible(document.visibilityState === 'visible')
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      io.disconnect()
      mq.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  const running = inView && !reducedMotion && tabVisible && !paused

  useEffect(() => {
    const el = hostRef.current
    const surface = canvasRef.current
    if (!el || !surface || !running) return

    const ctx = surface.getContext('2d')
    if (!ctx) return

    let disposed = false
    let frame = 0
    let start = 0
    let w = 1
    let h = 1
    let dpr = 1
    let ink = ''
    let particles: Particle[] = []

    const build = () => {
      if (disposed) return
      const rect = el.getBoundingClientRect()
      w = Math.round(Math.min(1200, Math.max(1, rect.width)))
      h = Math.round(Math.min(360, Math.max(1, rect.height)))
      dpr = Math.min(2, window.devicePixelRatio || 1)
      sizeRef.current = { w, h }

      surface.width = Math.round(w * dpr)
      surface.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const style = getComputedStyle(el)
      ink = style.color

      const sample = document.createElement('canvas')
      sample.width = w
      sample.height = h
      const mask = sample.getContext('2d', { willReadFrequently: true })
      if (!mask) return

      let font = bounded(parseFloat(style.fontSize) * 1.3, 48, 220, 140)
      mask.font = `900 ${font}px ${style.fontFamily}`

      const words = text.trim().split(/\s+/)
      const lines: string[] = []
      let line = ''
      for (const word of words) {
        const next = line ? `${line} ${word}` : word
        if (line && mask.measureText(next).width > w * 0.92) {
          lines.push(line)
          line = word
        } else {
          line = next
        }
      }
      if (line) lines.push(line)

      const maxWidth = Math.max(1, ...lines.map((item) => mask.measureText(item).width))
      font *= Math.min(1, (w * 0.92) / maxWidth, (h * 0.82) / Math.max(font, lines.length * font * 1.15))

      mask.font = `900 ${font}px ${style.fontFamily}`
      mask.fillStyle = '#000'
      mask.textAlign = 'left'
      mask.textBaseline = 'middle'
      lines.forEach((l, i) => {
        mask.fillText(l, 0, h / 2 + (i - (lines.length - 1) / 2) * font * 1.15)
      })

      const alpha = mask.getImageData(0, 0, w, h).data
      const baseStep = Math.max(bounded(density, 3, 10, 5), Math.sqrt((w * h) / 4000))
      const raw: Particle[] = []
      for (let y = 0; y < h; y += baseStep) {
        for (let x = 0; x < w; x += baseStep) {
          if (alpha[(Math.floor(y) * sample.width + Math.floor(x)) * 4 + 3] > 100) {
            const seed = ((x * 13 + y * 7) % 101) / 101
            raw.push({
              tx: x,
              ty: y,
              x: w / 2 + Math.cos(seed * 16) * w * 0.6,
              y: h / 2 + Math.sin(seed * 19) * h * 0.7,
              seed,
            })
          }
        }
      }

      if (raw.length > MAX_PARTICLES) {
        const stride = raw.length / MAX_PARTICLES
        particles = Array.from({ length: MAX_PARTICLES }, (_, i) => raw[Math.floor(i * stride)])
      } else {
        particles = raw
      }

      el.dataset.ready = String(particles.length > 0)
      start = 0
    }

    const draw = (now: number) => {
      if (disposed) return
      if (!start) start = now
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ink

      const p = bounded((now - start) / 1800, 0, 1, 1)
      const gather = 1 - Math.pow(1 - p, 3)
      const radius = bounded(repelRadius, 10, 200, 70)
      const dotRadius = bounded(particleSize, 0.7, 4, 1.5)

      for (const dot of particles) {
        let x = dot.tx + (dot.x - dot.tx) * (1 - gather)
        let y = dot.ty + (dot.y - dot.ty) * (1 - gather)
        if (pointerRef.current) {
          const dx = x - pointerRef.current.x
          const dy = y - pointerRef.current.y
          const d = Math.hypot(dx, dy)
          if (d < radius && d > 0) {
            const force = (1 - d / radius) ** 2 * 34
            x += (dx / d) * force
            y += (dy / d) * force
          }
        }
        ctx.beginPath()
        ctx.arc(x, y, dotRadius, 0, Math.PI * 2)
        ctx.fill()
      }

      frame = requestAnimationFrame(draw)
    }

    let initialized = false
    const observer = new ResizeObserver(() => {
      if (initialized) build()
    })
    observer.observe(el)

    const init = async () => {
      try {
        await document.fonts.load('900 100px "Anybody Variable"', text)
        await document.fonts.ready
      } catch {
        // Safe fallback if Font Loading API rejects.
      }
      if (!disposed) {
        initialized = true
        build()
        frame = requestAnimationFrame(draw)
      }
    }
    void init()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      el.dataset.ready = 'false'
      pointerRef.current = null
    }
  }, [running, text, density, particleSize, repelRadius])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!running || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return
    const { w, h } = sizeRef.current
    pointerRef.current = {
      x: ((event.clientX - rect.left) * w) / rect.width,
      y: ((event.clientY - rect.top) * h) / rect.height,
    }
  }

  const handlePointerLeave = () => {
    pointerRef.current = null
  }

  return (
    <div
      ref={hostRef}
      data-running={running}
      className={`particle-heading ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <h2 id={id} className="particle-heading__words">
        {text}
      </h2>
      <canvas ref={canvasRef} aria-hidden="true" className="particle-heading__canvas" />
    </div>
  )
}
