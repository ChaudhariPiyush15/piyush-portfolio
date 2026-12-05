import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type RefObject,
  type SyntheticEvent,
} from 'react'
import type { Plate } from '@/data/projects'
import { gsap } from '@/lib/gsap'
import { getLenis } from '@/lib/lenis'
import '@/components/specimen/PlateSheetDialog.css'

interface PlateSheetDialogProps {
  readonly plates: readonly Plate[]
  readonly activeIndex: number | null
  readonly openerRef: RefObject<HTMLButtonElement | null>
  readonly onSelectIndex: (index: number) => void
  readonly onClose: () => void
}

export function PlateSheetDialog({
  plates,
  activeIndex,
  openerRef,
  onSelectIndex,
  onClose,
}: PlateSheetDialogProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const backdropDownRef = useRef(false)
  const isClosingRef = useRef(false)
  const prevOverflowRef = useRef('')

  const isOpen = activeIndex !== null
  const plate = activeIndex !== null ? (plates[activeIndex] ?? plates[0]) : null

  const restoreScroll = useCallback(() => {
    document.documentElement.style.overflow = prevOverflowRef.current
    getLenis()?.start()
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    const sheet = sheetRef.current
    if (!isOpen || !dialog || !sheet) return

    prevOverflowRef.current = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    getLenis()?.stop()
    isClosingRef.current = false

    if (!dialog.open) {
      dialog.showModal()
    }
    sheet.scrollTop = 0

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(sheet, { yPercent: 0 })
    } else {
      gsap.fromTo(sheet, { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: 'power3.inOut' })
    }

    return () => {
      gsap.killTweensOf(sheet)
      restoreScroll()
      if (dialog.open) {
        dialog.close()
      }
    }
  }, [isOpen, restoreScroll])

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current
    const sheet = sheetRef.current
    if (isClosingRef.current || !dialog) return
    isClosingRef.current = true

    const finishClose = () => {
      isClosingRef.current = false
      restoreScroll()
      if (dialog.open) {
        dialog.close()
      }
      onClose()
      openerRef.current?.focus()
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !sheet) {
      finishClose()
      return
    }

    gsap.killTweensOf(sheet)
    gsap.to(sheet, {
      yPercent: 100,
      duration: 0.6,
      ease: 'power3.inOut',
      onComplete: finishClose,
    })
  }, [onClose, openerRef, restoreScroll])

  const handleStep = (delta: -1 | 1) => {
    if (activeIndex === null) return
    const nextIndex = (activeIndex + delta + plates.length) % plates.length
    const content = contentRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || !content) {
      onSelectIndex(nextIndex)
      if (sheetRef.current) sheetRef.current.scrollTop = 0
      return
    }

    gsap.killTweensOf(content)
    gsap.to(content, {
      opacity: 0,
      duration: 0.15,
      ease: 'power3.inOut',
      onComplete: () => {
        onSelectIndex(nextIndex)
        if (sheetRef.current) sheetRef.current.scrollTop = 0
        gsap.to(content, {
          opacity: 1,
          duration: 0.15,
          ease: 'power3.inOut',
        })
      },
    })
  }

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    requestClose()
  }

  const handlePointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    backdropDownRef.current = event.target === dialogRef.current
  }

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    const shouldClose = backdropDownRef.current && event.target === dialogRef.current
    backdropDownRef.current = false
    if (shouldClose) {
      requestClose()
    }
  }

  const displayIndex = activeIndex !== null ? activeIndex + 1 : 1
  const formattedCounter = `Plate ${String(displayIndex).padStart(2, '0')} / ${String(plates.length).padStart(2, '0')}`

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-surface={plate?.surface ?? 'bone'}
      onCancel={handleCancel}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className="plate-dialog"
    >
      <div ref={sheetRef} data-lenis-prevent className="plate-dialog-sheet">
        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {isOpen ? `Plate ${displayIndex} of ${plates.length}` : ''}
        </div>

        {plate && (
          <div className="plate-dialog-inner">
            <div className="plate-dialog-topbar">
              <div className="plate-dialog-nav">
                <button
                  type="button"
                  onClick={requestClose}
                  className="plate-dialog-mono plate-dialog-btn"
                >
                  Close
                </button>
                <span className="plate-dialog-mono plate-dialog-muted tabular-nums">
                  {formattedCounter}
                </span>
              </div>

              <div className="plate-dialog-nav">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  className="plate-dialog-mono plate-dialog-btn"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="plate-dialog-mono plate-dialog-btn"
                >
                  Next
                </button>
              </div>
            </div>

            <div ref={contentRef} className="plate-dialog-content">
              <h2 id={titleId} className="plate-dialog-title">
                {plate.title}
              </h2>

              <dl className="plate-dialog-kv">
                <div className="plate-dialog-kv-item">
                  <dt className="plate-dialog-mono plate-dialog-muted">Role</dt>
                  <dd className="plate-dialog-mono plate-dialog-kv-val">
                    {plate.role ?? '[ROLE]'}
                  </dd>
                </div>
                <div className="plate-dialog-kv-item">
                  <dt className="plate-dialog-mono plate-dialog-muted">Stack</dt>
                  <dd className="plate-dialog-mono plate-dialog-kv-val">
                    {plate.stack?.join(' · ') ?? '[STACK]'}
                  </dd>
                </div>
                <div className="plate-dialog-kv-item">
                  <dt className="plate-dialog-mono plate-dialog-muted">Year</dt>
                  <dd className="plate-dialog-mono plate-dialog-kv-val">{plate.year}</dd>
                </div>
                <div className="plate-dialog-kv-item">
                  <dt className="plate-dialog-mono plate-dialog-muted">Status</dt>
                  <dd className="plate-dialog-mono plate-dialog-kv-val">
                    {plate.status ?? '[STATUS]'}
                  </dd>
                </div>
                <div className="plate-dialog-kv-item">
                  <dt className="plate-dialog-mono plate-dialog-muted">Links</dt>
                  <dd className="plate-dialog-mono plate-dialog-kv-val">
                    {plate.links && plate.links.length > 0
                      ? plate.links.map((item, idx) => (
                          <span key={item.label}>
                            {idx > 0 && ' · '}
                            <a
                              href={item.href}
                              onClick={
                                item.href.startsWith('#')
                                  ? (e) => {
                                      e.preventDefault()
                                      requestClose()
                                    }
                                  : undefined
                              }
                              target={item.href.startsWith('http') ? '_blank' : undefined}
                              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="plate-dialog-link"
                            >
                              {item.label}
                            </a>
                          </span>
                        ))
                      : '[NONE]'}
                  </dd>
                </div>
              </dl>

              <div className="plate-dialog-blocks">
                {/* Block 01: Two-column Problem + Full-bleed Figure */}
                <section aria-label="Problem">
                  <p className="plate-dialog-mono plate-dialog-muted mb-3">01 / Problem</p>
                  <div className="plate-dialog-two-col">
                    <p className="plate-dialog-prose">{plate.problem ?? '[COPY: problem]'}</p>
                    <p className="plate-dialog-prose">{plate.summary}</p>
                  </div>
                  <figure className="plate-dialog-figure">
                    <div className="plate-dialog-figure-box">
                      <span className="plate-dialog-mono plate-dialog-muted">[FIGURE]</span>
                    </div>
                    <figcaption className="plate-dialog-mono plate-dialog-muted">
                      {plate.figures?.[0]?.caption ?? 'Fig. 1 — [COPY: figure caption]'}
                    </figcaption>
                  </figure>
                </section>

                {/* Block 02: Asymmetric Pull-quote Approach */}
                <section aria-label="Approach" className="plate-dialog-approach">
                  <blockquote className="plate-dialog-quote">
                    {plate.approach ?? '[COPY: approach]'}
                  </blockquote>
                  <div>
                    <p className="plate-dialog-mono plate-dialog-muted mb-2">02 / Approach</p>
                    <p className="plate-dialog-mono plate-dialog-muted">
                      {plate.figures?.[1]?.caption ?? 'Fig. 2 — [COPY: detail note]'}
                    </p>
                  </div>
                </section>

                {/* Block 03: Ruled Result Statement */}
                <section aria-label="Result" className="plate-dialog-result">
                  <p className="plate-dialog-mono plate-dialog-muted">03 / Result</p>
                  <p className="plate-dialog-statement">{plate.result ?? '[COPY: result]'}</p>
                </section>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}
