import { useRef } from 'react'
import { ParticleHeading } from '@/components/specimen/ParticleHeading'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import '@/sections/About.css'

const FACTS = [
  {
    key: 'Studying',
    value: 'Electronics & Telecommunication Engineering, TCET',
  },
  {
    key: 'Year',
    value: 'Third',
  },
  {
    key: 'Interests',
    value: 'Software development · Web development · UI/UX · Creative coding',
  },
] as const

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const statementRef = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      const statementEl = statementRef.current
      if (!statementEl) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      let disposed = false
      let revealed = false
      let split: SplitText | null = null
      let tween: gsap.core.Tween | null = null

      void document.fonts.ready.then(() => {
        if (disposed || !statementRef.current) return

        split = SplitText.create(statementRef.current, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) => {
            tween?.kill()
            if (revealed) return

            tween = gsap.from(self.lines, {
              yPercent: 100,
              duration: 0.6,
              stagger: 0.05,
              ease: 'power4.out',
              onComplete: () => {
                revealed = true
              },
              scrollTrigger: {
                trigger: statementRef.current,
                start: 'top 84%',
                once: true,
              },
            })
          },
        })
      })

      return () => {
        disposed = true
        tween?.kill()
        split?.revert()
      }
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="about"
      data-surface="bone-deep"
      aria-labelledby="about-heading"
      className="about-section bg-bone-deep text-ink"
    >
      <div className="about-grid">
        <div className="about-gutter">
          <span className="about-mono">§ 02 About</span>
          <span className="about-mono">Fig. 01</span>
        </div>

        <div className="about-heading-slot">
          <ParticleHeading id="about-heading" text="ABOUT" />
        </div>

        <p ref={statementRef} className="about-statement">
          I’m a third-year Electronics &amp; Telecommunication Engineering student at TCET who keeps
          drifting toward <em className="about-em about-em--marked">software</em>,{' '}
          <em className="about-em">the web</em> and the screen.
        </p>

        <div className="about-body-col">
          <p className="about-body-copy">
            [COPY: First short paragraph about engineering foundations and how software and
            interface design intersect in your work.]
          </p>
          <p className="about-body-copy">
            [COPY: Second short paragraph about creative coding, typographic craft, and what you are
            currently exploring.]
          </p>
        </div>

        <dl className="about-facts-col">
          {FACTS.map((fact) => (
            <div key={fact.key} className="about-fact-row">
              <dt className="about-fact-key">{fact.key}</dt>
              <dd className="about-fact-val">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="about-p-plate" aria-hidden="true">
          <span className="about-p-glyph">P</span>
        </div>
      </div>
    </section>
  )
}
