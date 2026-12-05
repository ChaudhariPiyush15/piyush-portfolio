import { useRef, type MouseEvent } from 'react'
import { CONTACT } from '@/data/contact'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { scrollTo } from '@/lib/lenis'
import '@/components/layout/Footer.css'

interface FooterNavItem {
  readonly id: string
  readonly label: string
}

const INDEX_LINKS: readonly FooterNavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'plates', label: 'Plates' },
  { id: 'character-set', label: 'Character Set' },
  { id: 'editions', label: 'Editions' },
  { id: 'contact', label: 'Contact' },
]

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!reduced) {
        gsap.from('.site-footer-link-text', {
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
    { scope: footerRef },
  )

  const handleIndexClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollTo(`#${id}`)
  }

  const handleBackToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollTo(0, { immediate: reduced })
  }

  return (
    <footer ref={footerRef} data-surface="ultramarine" className="site-footer">
      <div ref={gridRef} className="site-footer-grid">
        <nav aria-label="Specimen index" className="site-footer-col site-footer-col--index">
          <h2 className="site-footer-heading">Index</h2>
          <ul className="site-footer-list">
            {INDEX_LINKS.map((item) => (
              <li key={item.id} className="site-footer-list-item">
                <a
                  href={`#${item.id}`}
                  onClick={(event) => handleIndexClick(event, item.id)}
                  className="site-footer-link"
                >
                  <span className="site-footer-link-mask">
                    <span className="site-footer-link-text">{item.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer-col site-footer-col--elsewhere">
          <h2 className="site-footer-heading">Elsewhere</h2>
          <ul className="site-footer-list">
            {CONTACT.links.map((link) => (
              <li key={link.label} className="site-footer-list-item">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer-link"
                >
                  <span className="site-footer-link-mask">
                    <span className="site-footer-link-text">{link.label}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="site-footer-list-item">
              <a href={`mailto:${CONTACT.email}`} className="site-footer-link site-footer-email-link">
                <span className="site-footer-link-mask">
                  <span className="site-footer-link-text">{CONTACT.email}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div className="site-footer-col site-footer-col--edition">
          <h2 className="site-footer-heading">Edition</h2>
          <div className="site-footer-edition-meta">
            <p className="site-footer-mono">Specimen No. 01</p>
            <p className="site-footer-mono">Edition 2026</p>
            <p className="site-footer-colophon">{CONTACT.colophon}</p>
          </div>
        </div>
      </div>

      <div className="site-footer-bar">
        <p className="site-footer-mono">© 2026 Piyush Chaudhari</p>
        <button type="button" onClick={handleBackToTop} className="site-footer-top-btn">
          Back to top
        </button>
      </div>

      <p className="site-footer-bookend" aria-hidden="true">
        PIYUSH CHAUDHARI
      </p>
    </footer>
  )
}
