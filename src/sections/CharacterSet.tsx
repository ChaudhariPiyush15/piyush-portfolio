import { Fragment, useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { PLATES, type PlateId } from '@/data/projects'
import { SKILLS } from '@/data/skills'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { scrollTo } from '@/lib/lenis'
import '@/sections/CharacterSet.css'

const PLATE_LABELS: Record<PlateId, string> = {
  'plate-01': PLATES[0].number,
  'plate-02': PLATES[1].number,
  'plate-03': PLATES[2].number,
  'plate-04': PLATES[3].number,
  'plate-05': PLATES[4].number,
}

export function CharacterSet() {
  const sectionRef = useRef<HTMLElement>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  )
  const listIdPrefix = useId()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches)
    }
    mq.addEventListener('change', onChange)
    return () => {
      mq.removeEventListener('change', onChange)
    }
  }, [])

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!reduced) {
        const selector =
          window.innerWidth >= 768
            ? '.charset-desktop-name .charset-name-text'
            : '.charset-disclosure .charset-name-text'

        gsap.from(selector, {
          yPercent: 100,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        })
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

  const handlePlateClick = (event: MouseEvent<HTMLAnchorElement>, plateId: PlateId) => {
    event.preventDefault()
    const target = document.getElementById(plateId)
    scrollTo(`#${plateId}`)
    target?.focus({ preventScroll: true })
  }

  return (
    <section
      ref={sectionRef}
      id="character-set"
      data-surface="ink"
      aria-labelledby="character-set-heading"
      className="charset-section"
    >
      <div className="charset-inner">
        <header className="charset-header">
          <span className="charset-mono">§ 04 Character Set</span>
          <h2 id="character-set-heading" className="charset-heading">
            Character Set
          </h2>
        </header>

        <ul className="charset-list">
          {SKILLS.map((skill, index) => {
            const isThin = index % 2 === 0
            const weightClass = isThin ? 'charset-name-text--thin' : 'charset-name-text--black'
            const isExpanded = expandedId === skill.id
            const panelId = `${listIdPrefix}-${skill.id}`

            return (
              <li key={skill.id} className="charset-row">
                <div className="charset-row-top">
                  <div className="charset-name-wrap">
                    {skill.topPick && (
                      <span className="charset-mono charset-top-pick">Top pick</span>
                    )}
                    <h3 className="charset-name-heading">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() =>
                          setExpandedId((prev) => (prev === skill.id ? null : skill.id))
                        }
                        className="charset-disclosure"
                      >
                        <span className="charset-name-mask">
                          <span className={`charset-name-text ${weightClass}`}>{skill.name}</span>
                        </span>
                        <span className="charset-disclosure-hint" aria-hidden="true">
                          {isExpanded ? 'Hide' : 'Refs'}
                        </span>
                      </button>

                      <span className="charset-desktop-name charset-name-mask">
                        <span className={`charset-name-text ${weightClass}`}>{skill.name}</span>
                      </span>
                    </h3>
                  </div>

                  {!skill.proofPending && <span className="charset-leader" aria-hidden="true" />}
                </div>

                <div
                  id={panelId}
                  inert={!isDesktop && !isExpanded}
                  data-collapsed={!isDesktop && !isExpanded}
                  className="charset-panel"
                >
                  <p className="charset-note">{skill.note}</p>

                  <div className="charset-refs charset-mono">
                    {skill.proofPending ? (
                      <span>Projects: to confirm</span>
                    ) : (
                      <>
                        <span>Used in:</span>
                        {skill.usedIn.map((plateId, refIndex) => (
                          <Fragment key={plateId}>
                            {refIndex > 0 && <span aria-hidden="true">,</span>}
                            <a
                              href={`#${plateId}`}
                              onClick={(event) => handlePlateClick(event, plateId)}
                              className="charset-ref-link"
                            >
                              {PLATE_LABELS[plateId]}
                            </a>
                          </Fragment>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
