import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import '@/components/specimen/DownloadButton.css'

export interface DownloadButtonProps {
  readonly className?: string
}

export function DownloadButton({ className = '' }: DownloadButtonProps) {
  const [started, setStarted] = useState(false)
  const linkRef = useRef<HTMLAnchorElement>(null)
  const defaultRef = useRef<HTMLSpanElement>(null)
  const statusRef = useRef<HTMLSpanElement>(null)
  const prevStartedRef = useRef(false)
  const resetTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  useGSAP(
    () => {
      const defaultEl = defaultRef.current
      const statusEl = statusRef.current
      if (!defaultEl || !statusEl) return

      const wasStarted = prevStartedRef.current
      prevStartedRef.current = started

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!wasStarted && !started) {
        gsap.set(defaultEl, { yPercent: 0 })
        gsap.set(statusEl, { yPercent: 100 })
        return
      }

      if (reduced) {
        gsap.set(defaultEl, { yPercent: started ? -100 : 0 })
        gsap.set(statusEl, { yPercent: started ? 0 : 100 })
        return
      }

      if (started && !wasStarted) {
        gsap.fromTo(
          defaultEl,
          { yPercent: 0 },
          { yPercent: -100, duration: 0.5, ease: 'power4.out', overwrite: 'auto' },
        )
        gsap.fromTo(
          statusEl,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.5, ease: 'power4.out', overwrite: 'auto' },
        )
      } else if (!started && wasStarted) {
        gsap.fromTo(
          statusEl,
          { yPercent: 0 },
          { yPercent: -100, duration: 0.5, ease: 'power4.out', overwrite: 'auto' },
        )
        gsap.fromTo(
          defaultEl,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.5, ease: 'power4.out', overwrite: 'auto' },
        )
      }
    },
    { scope: linkRef, dependencies: [started] },
  )

  const handleClick = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }

    setStarted(true)
    resetTimerRef.current = window.setTimeout(() => {
      setStarted(false)
      resetTimerRef.current = null
    }, 2000)
  }

  return (
    <>
      <a
        ref={linkRef}
        href="/Piyush_Chaudhari_Resume.pdf"
        download="Piyush_Chaudhari_Resume.pdf"
        onClick={handleClick}
        className={className ? `download-btn ${className}` : 'download-btn'}
      >
        <span className="download-btn-mask">
          <span ref={defaultRef} className="download-btn-line">
            <span>Download resume</span>
            <span className="download-btn-arrow-box" aria-hidden="true">
              <span className="download-btn-arrow download-btn-arrow--out">{'\u2193'}</span>
              <span className="download-btn-arrow download-btn-arrow--in">{'\u2193'}</span>
            </span>
          </span>
          <span ref={statusRef} aria-hidden="true" className="download-btn-line">
            <span className="download-btn-mark" aria-hidden="true" />
            <span>Download started</span>
          </span>
        </span>
      </a>

      <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {started ? 'Resume download started' : ''}
      </span>
    </>
  )
}
