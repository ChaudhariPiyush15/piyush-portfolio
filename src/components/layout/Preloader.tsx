import { useCallback, useEffect, useRef } from 'react'
import { RibbonFoldLoader } from '@/components/specimen/RibbonFoldLoader'
import { gsap, useGSAP } from '@/lib/gsap'
import { pauseLenis, resumeLenis, scrollTo } from '@/lib/lenis'
import { heroReady, markPreloaderSeen } from '@/lib/ready'
import '@/components/layout/Preloader.css'

const MIN_VISIBLE_MS = 1200
const MAX_VISIBLE_MS = 4000

interface PreloaderProps {
  readonly onDone: () => void
}

export function Preloader({ onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const exitingRef = useRef(false)
  const prevOverflowRef = useRef('')

  const { contextSafe } = useGSAP({ scope: rootRef })

  const restorePage = useCallback(() => {
    document.documentElement.style.overflow = prevOverflowRef.current
    resumeLenis()
  }, [])

  const startExit = useCallback(() => {
    if (exitingRef.current) return
    exitingRef.current = true
    markPreloaderSeen()

    const root = rootRef.current
    const finish = () => {
      restorePage()
      scrollTo(0, { immediate: true })
      onDone()
    }

    if (!root) {
      finish()
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const runTween = contextSafe(() => {
      if (reduced) {
        gsap.to(root, {
          opacity: 0,
          duration: 0.2,
          ease: 'none',
          onComplete: finish,
        })
      } else {
        gsap.to(root, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power3.inOut',
          onComplete: finish,
        })
      }
    })

    runTween()
  }, [contextSafe, onDone, restorePage])

  // Lock page scroll while preloader is active and listen for Escape to skip immediately.
  useEffect(() => {
    prevOverflowRef.current = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    pauseLenis()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        startExit()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      restorePage()
    }
  }, [restorePage, startExit])

  // Wait for fonts + Shoal first setup with 1200ms min floor and 4000ms hard cap.
  useEffect(() => {
    const startTime = performance.now()
    let disposed = false
    let minTimer: number | null = null

    const maxTimer = window.setTimeout(() => {
      if (!disposed) {
        startExit()
      }
    }, MAX_VISIBLE_MS)

    void Promise.all([document.fonts.ready, heroReady]).then(
      () => {
        if (disposed || exitingRef.current) return
        const elapsed = performance.now() - startTime
        const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed)

        if (remaining === 0) {
          startExit()
        } else {
          minTimer = window.setTimeout(() => {
            if (!disposed) {
              startExit()
            }
          }, remaining)
        }
      },
      () => {
        if (!disposed) {
          startExit()
        }
      },
    )

    return () => {
      disposed = true
      window.clearTimeout(maxTimer)
      if (minTimer !== null) {
        window.clearTimeout(minTimer)
      }
    }
  }, [startExit])

  return (
    <div ref={rootRef} className="preloader">
      <RibbonFoldLoader
        size={72}
        speed={1760}
        accent="var(--color-vermilion, #FF4A1C)"
        label="Loading"
      />

      <div className="preloader-hud">
        <button type="button" onClick={startExit} className="preloader-skip">
          Skip intro
        </button>

        <span className="preloader-edition">Edition 2026</span>
      </div>
    </div>
  )
}
