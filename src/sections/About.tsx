import { useRef } from 'react'
import portrait from '@/assets/piyush-portrait.webp'
import { ParticleHeading } from '@/components/specimen/ParticleHeading'
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap'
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
  const portraitRef = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      const portraitEl = portraitRef.current
      let portraitTween: gsap.core.Tween | null = null
      if (portraitEl) {
        portraitTween = gsap.fromTo(
          portraitEl,
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power4.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: portraitEl,
              start: 'top 84%',
              once: true,
            },
          },
        )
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
        ScrollTrigger.refresh()
      })

      return () => {
        disposed = true
        portraitTween?.kill()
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
      {/* Maps black to Ultramarine #1F2BE0 and white to Bone #EFEBE1. */}
      <svg aria-hidden="true" width={0} height={0} className="about-duotone-svg">
        <defs>
          <filter id="about-duotone" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.1216 0.9373" />
              <feFuncG type="table" tableValues="0.1686 0.9216" />
              <feFuncB type="table" tableValues="0.8784 0.8824" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div className="about-grid">
        <div className="about-gutter">
          <span className="about-mono">§ 02 About</span>
        </div>

        <div className="about-heading-slot">
          <ParticleHeading id="about-heading" text="ABOUT" />
        </div>

        <p ref={statementRef} className="about-statement">
          I’m a third-year Electronics &amp; Telecommunication Engineering student at TCET who keeps
          drifting toward <em className="about-em about-em--marked">software</em>,{' '}
          <em className="about-em">the web</em> and the screen.
        </p>

        <div className="about-copy-col">
          <div className="about-body-col">
            <p className="about-body-copy">
              I’m studying Electronics &amp; Telecommunication Engineering at TCET, and somewhere
              along the way the screen became more interesting to me than the circuit. I build for
              the web with React, TypeScript and Tailwind CSS, and I use C++ for data structures,
              algorithms and problem-solving.
            </p>
            <p className="about-body-copy">
              What pulls me most is the place where engineering meets design: UI/UX and creative
              coding. This portfolio is my attempt to work that way, treating a website as something
              to be designed and built with equal care.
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
        </div>

        <figure className="about-figure">
          <img
            ref={portraitRef}
            src={portrait}
            width={900}
            height={1200}
            alt="Piyush Chaudhari standing with arms crossed on a beach"
            loading="lazy"
            decoding="async"
            className="about-portrait"
          />
          <figcaption className="about-mono about-figcaption">
            Fig. 01 · Piyush Chaudhari
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
