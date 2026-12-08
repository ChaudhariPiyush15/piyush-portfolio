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
                  <dt className="plate-dialog-mono plate-dialog-muted">Category</dt>
                  <dd className="plate-dialog-mono plate-dialog-kv-val">{plate.category}</dd>
                </div>

                {plate.status && (
                  <div className="plate-dialog-kv-item">
                    <dt className="plate-dialog-mono plate-dialog-muted">Status</dt>
                    <dd className="plate-dialog-mono plate-dialog-kv-val">{plate.status}</dd>
                  </div>
                )}

                {plate.stack && plate.stack.length > 0 && (
                  <div className="plate-dialog-kv-item">
                    <dt className="plate-dialog-mono plate-dialog-muted">Stack</dt>
                    <dd className="plate-dialog-mono plate-dialog-kv-val">
                      {plate.stack.join(' · ')}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="plate-dialog-blocks">
                <section aria-label="Details">
                  <p className="plate-dialog-mono plate-dialog-muted mb-3">{plate.caption}</p>
                  <ul className="plate-dialog-points">
                    {plate.points.map((point) => (
                      <li key={point} className="plate-dialog-prose">
                        {point}
                      </li>
                    ))}
                  </ul>
                </section>

                {plate.callouts && plate.callouts.length > 0 && (
                  <section aria-label="References">
                    <p className="plate-dialog-mono plate-dialog-muted mb-3">References</p>
                    <ol className="plate-dialog-callouts">
                      {plate.callouts.map((callout) => (
                        <li key={callout.index} className="plate-dialog-callout">
                          <span className="plate-dialog-mono plate-dialog-muted">
                            {callout.index}
                          </span>
                          <span className="plate-dialog-prose">{callout.label}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}
