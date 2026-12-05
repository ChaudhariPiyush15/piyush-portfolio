import { useEffect, useRef, useState } from 'react'
import { CONTACT } from '@/data/contact'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import '@/sections/Contact.css'

type CopyStatus = 'idle' | 'copied' | 'fallback'

const MAX_SWELL_CHARS = 40
const SWELL_RADIUS = 130

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const probeRef = useRef<HTMLSpanElement>(null)
  const visualRef = useRef<HTMLSpanElement>(null)
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([])
  const charRefs = useRef<Array<HTMLSpanElement | null>>([])
  const baseStretchRef = useRef(100)
  const resetTimerRef = useRef<number | null>(null)

  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')

  // Clear pending status reset timer on unmount.
  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  // Size the two-line email address to fit container width after fonts load.
  useEffect(() => {
    const buttonEl = buttonRef.current
    const probeEl = probeRef.current
    if (!buttonEl || !probeEl) return

    let disposed = false

    const measure = () => {
      if (disposed) return
      const avail = buttonEl.clientWidth * 0.94
      if (avail <= 0) return

      probeEl.style.fontStretch = '100%'
      const w100 = Math.max(1, probeEl.getBoundingClientRect().width)
      const idealSize = Math.min(136, (avail * 100) / w100)

      let size = idealSize
      let stretch = 100

      if (idealSize < 32) {
        probeEl.style.fontStretch = '60%'
        const w60 = Math.max(1, probeEl.getBoundingClientRect().width)
        const widthAt32Stretch100 = (w100 * 32) / 100
        const widthAt32Stretch60 = (w60 * 32) / 100

        if (widthAt32Stretch60 <= avail) {
          const span = Math.max(1, widthAt32Stretch100 - widthAt32Stretch60)
          const t = Math.max(0, Math.min(1, (avail - widthAt32Stretch60) / span))
          stretch = Math.round(60 + t * 40)
          size = 32
        } else {
          stretch = 60
          size = Math.max(18, (avail * 100) / w60)
        }
      }

      baseStretchRef.current = stretch
      buttonEl.style.setProperty('--email-size', `${size.toFixed(2)}px`)
      buttonEl.style.setProperty('--email-stretch', String(stretch))
    }

    const ro = new ResizeObserver(measure)

    void document.fonts.ready.then(() => {
      if (disposed) return
      measure()
      ro.observe(buttonEl)
      ScrollTrigger.refresh()
    })

    return () => {
      disposed = true
      ro.disconnect()
    }
  }, [])

  // Masked entry animation for the two email lines.
  useGSAP(
    () => {
      const lines = lineRefs.current.filter((el): el is HTMLSpanElement => el !== null)
      if (lines.length === 0) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from(lines, {
        yPercent: 100,
        duration: 0.52,
        stagger: 0.05,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: buttonRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    },
    { scope: sectionRef },
  )

  // Desktop pointer-fine hover swell using quickSetter on animation frames.
  useEffect(() => {
    const buttonEl = buttonRef.current
    if (!buttonEl) return

    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    const chars = charRefs.current
      .filter((el): el is HTMLSpanElement => el !== null)
      .slice(0, MAX_SWELL_CHARS)

    if (chars.length === 0) return

    const items = chars.map((el) => ({
      el,
      setWdth: gsap.quickSetter(el, '--char-wdth'),
      setWght: gsap.quickSetter(el, '--char-wght'),
      setScale: gsap.quickSetter(el, 'scale'),
      current: 0,
      target: 0,
      cx: 0,
      cy: 0,
    }))

    const refreshCenters = () => {
      for (const item of items) {
        const r = item.el.getBoundingClientRect()
        item.cx = r.left + r.width / 2
        item.cy = r.top + r.height / 2
      }
    }

    let rafId = 0
    let active = false

    const tick = () => {
      const baseStretch = baseStretchRef.current
      const maxBoost = Math.max(20, 150 - baseStretch)
      let anyMoving = false

      for (const item of items) {
        item.current += (item.target - item.current) * 0.22
        if (Math.abs(item.target - item.current) > 0.005) {
          anyMoving = true
        } else {
          item.current = item.target
        }

        const wdth = baseStretch + item.current * maxBoost
        item.setWdth(wdth.toFixed(2))
        item.setWght(900)
        item.setScale(1 + item.current * 0.08)
      }

      if (anyMoving || active) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const startTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      refreshCenters()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      active = true
      refreshCenters()

      for (const item of items) {
        const dist = Math.hypot(event.clientX - item.cx, event.clientY - item.cy)
        item.target = dist < SWELL_RADIUS ? Math.pow(1 - dist / SWELL_RADIUS, 2) : 0
      }
      startTick()
    }

    const onPointerLeave = () => {
      active = false
      for (const item of items) {
        item.target = 0
      }
      startTick()
    }

    buttonEl.addEventListener('pointerenter', onPointerEnter)
    buttonEl.addEventListener('pointermove', onPointerMove)
    buttonEl.addEventListener('pointerleave', onPointerLeave)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      buttonEl.removeEventListener('pointerenter', onPointerEnter)
      buttonEl.removeEventListener('pointermove', onPointerMove)
      buttonEl.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  const scheduleReset = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
      resetTimerRef.current = null
    }, 2400)
  }

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable')
      }
      await navigator.clipboard.writeText(CONTACT.email)
      setCopyStatus('copied')
      scheduleReset()
    } catch {
      const selection = window.getSelection()
      if (selection && visualRef.current) {
        selection.removeAllRanges()
        const range = document.createRange()
        range.selectNodeContents(visualRef.current)
        selection.addRange(range)
      }
      setCopyStatus('fallback')
      scheduleReset()
    }
  }

  const longestLine =
    CONTACT.emailLines[0].length >= CONTACT.emailLines[1].length
      ? CONTACT.emailLines[0]
      : CONTACT.emailLines[1]

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-surface="ultramarine"
      aria-labelledby="contact-heading"
      className="contact-section"
    >
      <header className="contact-header">
        <span className="contact-mono">§ 06 Contact</span>
        <h2 id="contact-heading" className="contact-heading">
          Contact
        </h2>
      </header>

      <div className="contact-main">
        <span aria-hidden="true" className="contact-email-probe-wrap">
          <span ref={probeRef} className="contact-email-probe">
            {longestLine}
          </span>
        </span>

        <button
          ref={buttonRef}
          type="button"
          onClick={handleCopy}
          aria-label={`Copy email address ${CONTACT.email}`}
          className="contact-email-btn"
        >
          <span className="sr-only">{CONTACT.email}</span>
          <span ref={visualRef} aria-hidden="true" className="contact-email-visual">
            {CONTACT.emailLines.map((line, lineIndex) => (
              <span key={line} className="contact-email-line-mask">
                <span
                  ref={(el) => {
                    lineRefs.current[lineIndex] = el
                  }}
                  className="contact-email-line"
                >
                  {Array.from(line).map((char, idx) => {
                    const globalIndex = (lineIndex === 0 ? 0 : CONTACT.emailLines[0].length) + idx
                    return (
                      <span
                        key={`${lineIndex}-${idx}`}
                        ref={(el) => {
                          charRefs.current[globalIndex] = el
                        }}
                        className="contact-email-char"
                      >
                        {char}
                      </span>
                    )
                  })}
                </span>
              </span>
            ))}
          </span>
        </button>

        <div className="contact-actions">
          <span className="contact-mono contact-copy-status">
            {copyStatus === 'copied' && (
              <>
                <span className="contact-vermilion-mark" aria-hidden="true" />
                <span>Copied</span>
              </>
            )}
            {copyStatus === 'fallback' && <span>Press Ctrl+C</span>}
            {copyStatus === 'idle' && <span>Click email to copy</span>}
          </span>

          <a href={`mailto:${CONTACT.email}`} className="contact-mono contact-link">
            Open in mail app
          </a>
        </div>

        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {copyStatus === 'copied' && 'Email address copied to clipboard.'}
          {copyStatus === 'fallback' && 'Clipboard unavailable. Email selected; press Ctrl+C to copy.'}
        </div>
      </div>

      <div className="contact-social">
        {CONTACT.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-mono contact-link"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  )
}
