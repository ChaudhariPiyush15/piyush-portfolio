import { useCallback, useRef, useState } from 'react'
import { EDITIONS } from '@/data/editions'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import '@/sections/Editions.css'

export function Editions() {
  const sectionRef = useRef<HTMLElement>(null)
  const reelRef = useRef<HTMLDivElement>(null)
  const rowRefs = useRef<Array<HTMLElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(0)

  const activate = useCallback((index: number) => {
    setActiveIndex(index)
    const reel = reelRef.current
    if (!reel) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.to(reel, {
      yPercent: -(index * 100) / EDITIONS.length,
      duration: 0.6,
      ease: 'power4.out',
      overwrite: 'auto',
    })
  }, [])

  useGSAP(
    () => {
      let disposed = false
      const triggers: ScrollTrigger[] = []

      void document.fonts.ready.then(() => {
        if (disposed) return

        ScrollTrigger.refresh()

        const centerY = window.innerHeight / 2
        let nearestIndex = 0
        let minDistance = Number.POSITIVE_INFINITY

        rowRefs.current.forEach((row, index) => {
          if (!row) return
          const rect = row.getBoundingClientRect()
          const rowCenter = rect.top + rect.height / 2
          const dist = Math.abs(rowCenter - centerY)
          if (dist < minDistance) {
            minDistance = dist
            nearestIndex = index
          }
        })

        setActiveIndex(nearestIndex)
        if (reelRef.current) {
          gsap.set(reelRef.current, {
            yPercent: -(nearestIndex * 100) / EDITIONS.length,
          })
        }

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          rowRefs.current.forEach((row, index) => {
            if (!row) return
            const trigger = ScrollTrigger.create({
              trigger: row,
              start: 'top center',
              end: 'bottom center',
              onEnter: () => activate(index),
              onEnterBack: () => activate(index),
            })
            triggers.push(trigger)
          })
        }
      })

      return () => {
        disposed = true
        for (const trigger of triggers) {
          trigger.kill()
        }
      }
    },
    { scope: sectionRef, dependencies: [activate] },
  )

  const activeEdition = EDITIONS[activeIndex] ?? EDITIONS[0]

  return (
    <section
      ref={sectionRef}
      id="editions"
      data-surface="bone"
      aria-labelledby="editions-heading"
      className="editions-section"
    >
      <header className="editions-header">
        <span className="editions-mono">§ 05 Editions</span>
        <h2 id="editions-heading" className="editions-heading">
          Editions
        </h2>
      </header>

      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        Edition {activeEdition.editionLetter}, {activeEdition.year}: {activeEdition.title}
      </div>

      <div className="editions-layout">
        <div className="editions-sticky-col" aria-hidden="true">
          <div className="editions-year-mask">
            <div ref={reelRef} className="editions-year-reel">
              {EDITIONS.map((entry) => (
                <span key={entry.id} className="editions-year-item">
                  {entry.year}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="editions-list">
          {EDITIONS.map((entry, index) => (
            <article
              key={entry.id}
              ref={(el) => {
                rowRefs.current[index] = el
              }}
              tabIndex={0}
              onFocus={() => activate(index)}
              className="editions-row"
            >
              <div className="editions-row-meta">
                <span className="editions-row-year">{entry.year}</span>
                <span className="editions-mono">
                  Edition {entry.editionLetter} · {entry.typeTag}
                </span>
              </div>
              <h3 className="editions-row-title">{entry.title}</h3>
              <p className="editions-row-detail">{entry.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
