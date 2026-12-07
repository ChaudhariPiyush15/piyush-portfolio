import { useRef, useState } from 'react'
import { Shoal, type ShoalHandle } from '@/components/specimen/Shoal'
import '@/sections/Hero.css'

const WORDS = ['PIYUSH\nCHAUDHARI', 'SOFTWARE', 'WEB', 'UI/UX', 'CREATIVE\nCODING'] as const

const WORD_LABELS = [
  'Piyush Chaudhari',
  'Software',
  'Web',
  'UI/UX',
  'Creative coding',
] as const

export function Hero() {
  const shoalRef = useRef<ShoalHandle>(null)
  const [wordIndex, setWordIndex] = useState(0)

  const currentLabel = WORD_LABELS[wordIndex] ?? WORD_LABELS[0]

  return (
    <section
      id="hero"
      aria-label="Hero specimen"
      data-surface="ultramarine"
      className="hero-section bg-bone"
    >
      <h1 className="sr-only">Piyush Chaudhari</h1>

      <Shoal ref={shoalRef} words={WORDS} weight={900} onWordChange={setWordIndex} />

      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        Specimen plate word: {currentLabel}
      </div>

      <div className="hero-apparatus">
        <div className="hero-apparatus-meta">
          <span>Specimen No. 01</span>
          <span>Edition 2026</span>
          <span>Third-year Electronics &amp; Telecommunication student, building for the web.</span>
          <span>Software · Web · UI/UX · Creative coding</span>
        </div>

        <button
          type="button"
          className="hero-next-button"
          onClick={() => shoalRef.current?.next()}
        >
          Next word
        </button>
      </div>
    </section>
  )
}
