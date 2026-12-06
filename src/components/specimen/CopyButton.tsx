import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import '@/components/specimen/CopyButton.css'

export interface CopyButtonProps {
  readonly text: string
  readonly label?: string
  readonly copiedLabel?: string
  readonly className?: string
}

type CopyState = 'idle' | 'copied' | 'failed'

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall back to hidden textarea + execCommand.
  }

  const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'
  textarea.style.top = '0'
  textarea.style.opacity = '0'

  try {
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()
    textarea.setSelectionRange(0, text.length)
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    if (textarea.parentNode) {
      textarea.parentNode.removeChild(textarea)
    }
    prevFocus?.focus({ preventScroll: true })
  }
}

export function CopyButton({
  text,
  label = 'Copy email',
  copiedLabel = 'Copied',
  className = '',
}: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle')
  const buttonRef = useRef<HTMLButtonElement>(null)
  const defaultRef = useRef<HTMLSpanElement>(null)
  const statusRef = useRef<HTMLSpanElement>(null)
  const prevActiveRef = useRef(false)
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

      const isActive = state !== 'idle'
      const wasActive = prevActiveRef.current
      prevActiveRef.current = isActive

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!wasActive && !isActive) {
        gsap.set(defaultEl, { yPercent: 0 })
        gsap.set(statusEl, { yPercent: 100 })
        return
      }

      if (reduced) {
        gsap.set(defaultEl, { yPercent: isActive ? -100 : 0 })
        gsap.set(statusEl, { yPercent: isActive ? 0 : 100 })
        return
      }

      if (isActive && !wasActive) {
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
      } else if (!isActive && wasActive) {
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
    { scope: buttonRef, dependencies: [state] },
  )

  const handleClick = async () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }

    const ok = await copyText(text)
    setState(ok ? 'copied' : 'failed')

    resetTimerRef.current = window.setTimeout(() => {
      setState('idle')
      resetTimerRef.current = null
    }, 2000)
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        className={className ? `copy-btn ${className}` : 'copy-btn'}
      >
        <span className="copy-btn-mask">
          <span ref={defaultRef} className="copy-btn-line">
            {label}
          </span>
          <span ref={statusRef} aria-hidden="true" className="copy-btn-line copy-btn-line--status">
            {state === 'copied' && <span className="copy-btn-mark" aria-hidden="true" />}
            <span>{state === 'failed' ? 'Copy failed' : copiedLabel}</span>
          </span>
        </span>
      </button>

      <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {state === 'copied' ? 'Email copied to clipboard' : ''}
        {state === 'failed' ? 'Copy failed' : ''}
      </span>
    </>
  )
}
