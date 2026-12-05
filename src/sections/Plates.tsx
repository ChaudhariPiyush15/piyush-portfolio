import { Fragment, useEffect, useRef, useState } from 'react'
import { PlateSheetDialog } from '@/components/specimen/PlateSheetDialog'
import { PLATES, type Plate } from '@/data/projects'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import '@/sections/Plates.css'

interface PlateCompositionProps {
  readonly plate: Plate
  readonly onOpen: (opener: HTMLButtonElement) => void
}

function PlateComposition({ plate, onOpen }: PlateCompositionProps) {
  switch (plate.type) {
    case 'headline':
      return (
        <div className="plate-comp-headline">
          <div className="plate-headline-crop">
            <h3 className="plate-title-display plate-headline-poster text-ink">
              <button
                type="button"
                onClick={(event) => onOpen(event.currentTarget)}
                className="plate-title-trigger"
              >
                {plate.title}
              </button>
            </h3>
          </div>
          <div className="plate-headline-lower">
            <p className="plate-body-copy text-ink">{plate.summary}</p>
            <div className="plate-screenshot bg-bone-deep border border-rule">
              <span className="plate-mono plate-mono-muted">[SCREENSHOT]</span>
            </div>
          </div>
        </div>
      )

    case 'field':
      return (
        <div className="plate-comp-field">
          <div className="plate-field-text">
            <h3 className="plate-title-display plate-field-title text-bone">
              <button
                type="button"
                onClick={(event) => onOpen(event.currentTarget)}
                className="plate-title-trigger"
              >
                {plate.title}
              </button>
            </h3>
            <p className="plate-statement-copy text-bone">{plate.summary}</p>
          </div>
          <div className="plate-screenshot border border-bone">
            <span className="plate-mono text-bone">[SCREENSHOT]</span>
          </div>
        </div>
      )

    case 'scroll-window':
      return (
        <div className="plate-comp-scroll">
          <div className="plate-scroll-text">
            <h3 className="plate-title-display plate-scroll-title text-bone">
              <button
                type="button"
                onClick={(event) => onOpen(event.currentTarget)}
                className="plate-title-trigger"
              >
                {plate.title}
              </button>
            </h3>
            <p className="plate-body-copy text-ash">{plate.summary}</p>
          </div>
          <div
            className="plate-scroll-frame"
            data-lenis-prevent
            tabIndex={0}
            role="region"
            aria-label={`Scrollable frame for ${plate.title}`}
          >
            <div className="plate-scroll-sheet">
              <span className="plate-mono text-ash">[SCREENSHOT — TOP]</span>
              <span className="plate-mono text-bone">[SCREENSHOT — MIDDLE]</span>
              <span className="plate-mono text-ash">[SCREENSHOT — BOTTOM]</span>
            </div>
          </div>
        </div>
      )

    case 'diagram':
      return (
        <div className="plate-comp-diagram">
          <div className="plate-screenshot bg-bone border border-rule">
            <span className="plate-mono text-graphite">[SCREENSHOT — ANNOTATED FIGURE]</span>
          </div>
          <div>
            <h3 className="plate-title-display plate-diagram-title text-ink">
              <button
                type="button"
                onClick={(event) => onOpen(event.currentTarget)}
                className="plate-title-trigger"
              >
                {plate.title}
              </button>
            </h3>
            <p className="plate-body-copy text-ink mb-3">{plate.summary}</p>
            <ol className="plate-diagram-callouts">
              {plate.callouts?.map((callout) => (
                <li key={callout.index} className="plate-diagram-callout">
                  <span className="plate-mono text-graphite">{callout.index}</span>
                  <span className="plate-body-copy text-ink">{callout.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )

    case 'index':
      return (
        <div className="plate-comp-index">
          <div>
            <h3 className="plate-title-display plate-index-title text-ink">
              <button
                type="button"
                onClick={(event) => onOpen(event.currentTarget)}
                className="plate-title-trigger"
              >
                {plate.title}
              </button>
            </h3>
            <p className="plate-body-copy text-ink mb-3">{plate.summary}</p>
            <dl className="plate-index-table">
              {plate.indexRows?.map((row) => (
                <div key={row.key} className="plate-index-row">
                  <dt className="plate-mono text-graphite">{row.key}</dt>
                  <dd className="plate-index-val text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="plate-screenshot bg-bone-deep border border-rule">
            <span className="plate-mono text-graphite">[SCREENSHOT]</span>
          </div>
        </div>
      )
  }
}

export function Plates() {
  const sectionRef = useRef<HTMLElement>(null)
  const plateRefs = useRef<Array<HTMLElement | null>>([])
  const dimRefs = useRef<Array<HTMLDivElement | null>>([])
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useEffect(() => {
    const plates = plateRefs.current.filter((el): el is HTMLElement => el !== null)
    if (plates.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.setAttribute('data-in-view', String(entry.isIntersecting))
        }
      },
      { threshold: 0.45 },
    )

    for (const plate of plates) {
      observer.observe(plate)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!reduced) {
        for (let i = 0; i < PLATES.length - 1; i++) {
          const dimEl = dimRefs.current[i]
          const nextPlateEl = plateRefs.current[i + 1]
          if (!dimEl || !nextPlateEl) continue

          gsap.fromTo(
            dimEl,
            { opacity: 0 },
            {
              opacity: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: nextPlateEl,
                start: 'top bottom',
                end: 'top top',
                scrub: true,
              },
            },
          )
        }
      }

      let disposed = false
      void document.fonts.ready.then(() => {
        if (!disposed) {
          ScrollTrigger.refresh()
        }
      })

      return () => {
        disposed = true
      }
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="plates"
      data-surface="ink"
      aria-labelledby="plates-heading"
      className="plates-section"
    >
      <h2 id="plates-heading" className="sr-only">
        Selected Plates
      </h2>

      <div className="plates-stack">
        {PLATES.map((plate, index) => (
          <Fragment key={plate.id}>
            <div id={plate.id} tabIndex={-1} className="plate-anchor" aria-hidden="true" />
            <article
              ref={(el) => {
                plateRefs.current[index] = el
              }}
              data-surface={plate.surface}
              style={{ zIndex: index + 1 }}
              className="plate-sheet"
            >
            {index < PLATES.length - 1 && (
              <div
                ref={(el) => {
                  dimRefs.current[index] = el
                }}
                className="plate-dim"
                aria-hidden="true"
              />
            )}

            <div className="plate-frame">
              <span className="plate-crop plate-crop--tl" aria-hidden="true" />
              <span className="plate-crop plate-crop--tr" aria-hidden="true" />
              <span className="plate-crop plate-crop--bl" aria-hidden="true" />
              <span className="plate-crop plate-crop--br" aria-hidden="true" />

              <header className="plate-meta-row">
                <span className="plate-mono plate-mono-muted">{plate.number}</span>
                <span className="plate-mono plate-mono-muted">
                  {plate.year} · {plate.category}
                </span>
              </header>

              <PlateComposition
                plate={plate}
                onOpen={(opener) => {
                  openerRef.current = opener
                  setOpenIndex(index)
                }}
              />

              <footer className="plate-caption-row">
                <p className="plate-mono plate-mono-muted m-0">{plate.caption}</p>
              </footer>
            </div>
          </article>
          </Fragment>
        ))}
      </div>

      <PlateSheetDialog
        plates={PLATES}
        activeIndex={openIndex}
        openerRef={openerRef}
        onSelectIndex={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  )
}
