import { Fragment, useRef, type MouseEvent, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { scrollTo } from '@/lib/lenis'
import '@/components/layout/MeadowRiseFooter.css'

export interface MeadowLink {
  readonly label: string
  readonly href?: string
}

export interface MeadowColumn {
  readonly title: string
  readonly links: readonly MeadowLink[]
}

export type MeadowSocialIcon = 'github' | 'linkedin'

export interface MeadowSocial {
  readonly icon: MeadowSocialIcon
  readonly href?: string
  readonly label?: string
}

export interface MeadowRiseFooterProps {
  readonly name: string
  readonly brandHref?: string
  readonly logo?: ReactNode
  /** Wrap words in *asterisks* for the serif italic accent; "\n" breaks the line. */
  readonly heading?: string
  readonly subheading?: string
  readonly cta?: { readonly label: string; readonly href?: string } | null
  readonly tagline?: string
  readonly columns?: readonly MeadowColumn[]
  readonly socialTitle?: string
  readonly socials?: readonly MeadowSocial[]
  readonly copyright?: string
  readonly legal?: readonly MeadowLink[]
  readonly className?: string
}

interface HeadingWord {
  readonly text: string
  readonly accent: boolean
}

function parseHeading(src: string): readonly (readonly HeadingWord[])[] {
  return src.split('\n').map((line) => {
    const words: HeadingWord[] = []
    line.split('*').forEach((seg, index) => {
      for (const word of seg.split(/\s+/)) {
        if (word) {
          words.push({ text: word, accent: index % 2 === 1 })
        }
      }
    })
    return words
  })
}

const SOCIAL_NAMES: Record<MeadowSocialIcon, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
}

const SOCIAL_ICONS: Record<MeadowSocialIcon, ReactNode> = {
  github: (
    <path
      fill="currentColor"
      d="M12 2.2A9.8 9.8 0 0 0 8.9 21.3c.49.09.67-.21.67-.47v-1.66c-2.73.59-3.31-1.16-3.31-1.16-.45-1.13-1.09-1.43-1.09-1.43-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.88 1.5 2.3 1.07 2.86.82.09-.63.34-1.07.62-1.31-2.18-.25-4.47-1.09-4.47-4.85 0-1.07.38-1.95 1.01-2.64-.1-.25-.44-1.25.1-2.6 0 0 .82-.26 2.7 1.01a9.4 9.4 0 0 1 4.92 0c1.88-1.27 2.7-1.01 2.7-1.01.54 1.35.2 2.35.1 2.6.63.69 1.01 1.57 1.01 2.64 0 3.77-2.3 4.6-4.49 4.84.35.31.67.91.67 1.84v2.73c0 .26.18.57.68.47A9.8 9.8 0 0 0 12 2.2Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M5 3.6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.2 9.4h3.6V20.6H3.2V9.4Zm5.9 0h3.45v1.53h.05c.48-.9 1.66-1.85 3.41-1.85 3.65 0 4.32 2.4 4.32 5.52v6H16.7v-5.32c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81v5.41H9.1V9.4Z"
    />
  ),
}

export default function MeadowRiseFooter({
  name,
  brandHref = '#hero',
  logo,
  heading,
  subheading,
  cta = null,
  tagline,
  columns = [],
  socialTitle = 'Elsewhere',
  socials = [],
  copyright,
  legal = [],
  className = '',
}: MeadowRiseFooterProps) {
  const rootRef = useRef<HTMLElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!reduced) {
        if (heroRef.current) {
          gsap.from('.mrf-wi', {
            yPercent: 100,
            duration: 0.6,
            stagger: 0.04,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top 88%',
              once: true,
            },
          })
        }

        if (gridRef.current) {
          gsap.from('.mrf-link-text', {
            yPercent: 100,
            duration: 0.6,
            stagger: 0.04,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 92%',
              once: true,
            },
          })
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
    { scope: rootRef },
  )

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href?: string) => {
    if (!href || !href.startsWith('#')) return
    event.preventDefault()
    scrollTo(href)
  }

  const lines = heading ? parseHeading(heading) : []
  const copyrightText = copyright ?? `© 2026 ${name}.`

  return (
    <footer
      ref={rootRef}
      data-surface="ultramarine"
      className={className ? `mrf-root ${className}` : 'mrf-root'}
    >
      {(lines.length > 0 || subheading || cta) && (
        <div ref={heroRef} className="mrf-hero">
          {lines.length > 0 && (
            <h2 className="mrf-h">
              {lines.map((words, lineIndex) => (
                <span key={lineIndex} className="mrf-line">
                  {words.map((word, wordIndex) => (
                    <Fragment key={`${lineIndex}-${wordIndex}`}>
                      {wordIndex > 0 ? ' ' : null}
                      <span className={word.accent ? 'mrf-w mrf-acc' : 'mrf-w'}>
                        <span className="mrf-wi">{word.text}</span>
                      </span>
                    </Fragment>
                  ))}
                </span>
              ))}
            </h2>
          )}

          {subheading ? <p className="mrf-sub">{subheading}</p> : null}

          {cta ? (
            <div className="mrf-cta-wrap">
              <a
                href={cta.href ?? '#'}
                onClick={(event) => handleLinkClick(event, cta.href)}
                className="mrf-cta"
              >
                {cta.label}
              </a>
            </div>
          ) : null}
        </div>
      )}

      <div className="mrf-wrap">
        <div ref={gridRef} className="mrf-grid">
          <div className="mrf-brand">
            <a
              href={brandHref}
              onClick={(event) => handleLinkClick(event, brandHref)}
              className="mrf-logo"
            >
              {logo ?? null}
              <span>{name}</span>
            </a>
            {tagline ? <p className="mrf-tag">{tagline}</p> : null}
          </div>

          <nav className="mrf-cols" aria-label="Footer">
            {columns.map((col) => (
              <div key={col.title} className="mrf-col">
                <h3 className="mrf-col-title">{col.title}</h3>
                <ul className="mrf-col-list">
                  {col.links.map((link) => {
                    const isExternal = Boolean(link.href?.startsWith('http'))
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href ?? '#'}
                          onClick={(event) => handleLinkClick(event, link.href)}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="mrf-link"
                        >
                          <span className="mrf-link-mask">
                            <span className="mrf-link-text">{link.label}</span>
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}

            {socials.length > 0 && (
              <div className="mrf-col">
                {socialTitle ? <h3 className="mrf-col-title">{socialTitle}</h3> : null}
                <ul className="mrf-social">
                  {socials.map((social, index) => {
                    const isExternal = Boolean(social.href?.startsWith('http'))
                    const label = social.label ?? SOCIAL_NAMES[social.icon]
                    return (
                      <li key={`${social.icon}-${index}`}>
                        <a
                          href={social.href ?? '#'}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          aria-label={label}
                          className="mrf-icon"
                        >
                          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                            {SOCIAL_ICONS[social.icon]}
                          </svg>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </nav>
        </div>

        <div className="mrf-bottom">
          <p className="mrf-copyright">{copyrightText}</p>
          {legal.length > 0 && (
            <ul className="mrf-legal">
              {legal.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href ?? '#'}
                    onClick={(event) => handleLinkClick(event, item.href)}
                    className="mrf-link"
                  >
                    <span className="mrf-link-mask">
                      <span className="mrf-link-text">{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <p className="mrf-bookend" aria-hidden="true">
        {name.toUpperCase()}
      </p>
    </footer>
  )
}
