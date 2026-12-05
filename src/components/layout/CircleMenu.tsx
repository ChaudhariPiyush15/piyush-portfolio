import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { scrollTo } from '@/lib/lenis'
import '@/components/layout/CircleMenu.css'

type SurfaceTone = 'light' | 'dark'

interface MenuSectionItem {
  readonly id: string
  readonly numeral: string
  readonly label: string
  readonly labelPos: 'left' | 'top'
}

const MENU_ITEMS: readonly MenuSectionItem[] = [
  { id: 'about', numeral: '01', label: 'About', labelPos: 'left' },
  { id: 'plates', numeral: '02', label: 'Plates', labelPos: 'left' },
  { id: 'character-set', numeral: '03', label: 'Character Set', labelPos: 'left' },
  { id: 'editions', numeral: '04', label: 'Editions', labelPos: 'left' },
  { id: 'contact', numeral: '05', label: 'Contact', labelPos: 'top' },
]

const OBSERVED_IDS = ['hero', ...MENU_ITEMS.map((item) => item.id)] as const

function pointOnQuarterArc(index: number, total: number, radius: number): { x: number; y: number } {
  // Quarter arc from due left (pi) to due top (3pi / 2) around the bottom-right trigger.
  const theta = Math.PI + (Math.PI / 2) * (index / Math.max(1, total - 1))
  return {
    x: Math.round(radius * Math.cos(theta)),
    y: Math.round(radius * Math.sin(theta)),
  }
}

function toneForSurface(surface: string | undefined): SurfaceTone {
  if (surface === 'bone' || surface === 'bone-deep') return 'light'
  return 'dark'
}

export function CircleMenu() {
  const menuListId = useId()
  const navRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([])
  const wasOpenRef = useRef(false)
  const hasAnimatedOnceRef = useRef(false)
  const closeReasonRef = useRef<'escape' | 'other'>('other')

  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('hero')
  const [tone, setTone] = useState<SurfaceTone>('dark')

  // Track which section or stacked plate sits underneath the trigger so circle colours flip cleanly.
  useEffect(() => {
    let rafPending = 0

    const updateTone = () => {
      const trigger = triggerRef.current
      const nav = navRef.current
      if (!trigger) return

      const rect = trigger.getBoundingClientRect()
      const probeX = rect.left + rect.width / 2
      const probeY = rect.top + rect.height / 2
      const stack = document.elementsFromPoint(probeX, probeY)

      for (const el of stack) {
        if (nav?.contains(el)) continue
        const surfaceHost = el instanceof Element ? el.closest<HTMLElement>('[data-surface]') : null
        if (surfaceHost) {
          setTone(toneForSurface(surfaceHost.dataset.surface))
          return
        }
      }
    }

    const scheduleToneUpdate = () => {
      if (rafPending) return
      rafPending = window.requestAnimationFrame(() => {
        rafPending = 0
        updateTone()
      })
    }

    scheduleToneUpdate()
    window.addEventListener('scroll', scheduleToneUpdate, { passive: true })
    window.addEventListener('resize', scheduleToneUpdate, { passive: true })

    return () => {
      if (rafPending) window.cancelAnimationFrame(rafPending)
      window.removeEventListener('scroll', scheduleToneUpdate)
      window.removeEventListener('resize', scheduleToneUpdate)
    }
  }, [])

  // Track the currently dominant section via IntersectionObserver for aria-current.
  useEffect(() => {
    const ratios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        let bestId = ''
        let bestRatio = 0
        for (const id of OBSERVED_IDS) {
          const ratio = ratios.get(id) ?? 0
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }

        if (bestId) {
          setActiveId(bestId)
        }
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8] },
    )

    for (const id of OBSERVED_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  // Handle Escape and outside pointer clicks while open, plus focus handoff.
  useEffect(() => {
    const wasOpen = wasOpenRef.current
    wasOpenRef.current = isOpen

    if (isOpen && !wasOpen) {
      const frame = window.requestAnimationFrame(() => {
        linkRefs.current[0]?.focus()
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (!isOpen && wasOpen && closeReasonRef.current === 'escape') {
      closeReasonRef.current = 'other'
      triggerRef.current?.focus()
    }
    return undefined
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeReasonRef.current = 'escape'
        setIsOpen(false)
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      const nav = navRef.current
      if (nav && event.target instanceof Node && !nav.contains(event.target)) {
        closeReasonRef.current = 'other'
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isOpen])

  // Animate arc open/close via GSAP with a scoped context.
  useGSAP(
    () => {
      const links = linkRefs.current.filter((el): el is HTMLAnchorElement => el !== null)
      if (links.length === 0) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const radius = window.innerWidth < 768 ? 152 : 188

      gsap.killTweensOf(links)

      if (!hasAnimatedOnceRef.current) {
        hasAnimatedOnceRef.current = true
        if (!isOpen) {
          gsap.set(links, { x: 0, y: 0, opacity: 0, visibility: 'hidden' })
          return
        }
      }

      if (isOpen) {
        if (reduced) {
          links.forEach((link, index) => {
            const { x, y } = pointOnQuarterArc(index, MENU_ITEMS.length, radius)
            gsap.set(link, { x, y, opacity: 1, visibility: 'visible' })
          })
          return
        }

        gsap.set(links, { visibility: 'visible' })
        gsap.fromTo(
          links,
          { x: 0, y: 0, opacity: 0 },
          {
            x: (index: number) => pointOnQuarterArc(index, MENU_ITEMS.length, radius).x,
            y: (index: number) => pointOnQuarterArc(index, MENU_ITEMS.length, radius).y,
            opacity: 1,
            duration: 0.6,
            stagger: 0.04,
            ease: 'power4.out',
          },
        )
      } else {
        if (reduced) {
          gsap.set(links, { x: 0, y: 0, opacity: 0, visibility: 'hidden' })
          return
        }

        gsap.to(links, {
          x: 0,
          y: 0,
          opacity: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(links, { visibility: 'hidden' })
          },
        })
      }
    },
    { scope: navRef, dependencies: [isOpen] },
  )

  const handleToggle = () => {
    closeReasonRef.current = 'other'
    setIsOpen((prev) => !prev)
  }

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    closeReasonRef.current = 'other'
    setIsOpen(false)
    scrollTo(`#${id}`)
  }

  return (
    <nav
      ref={navRef}
      aria-label="Sections"
      data-tone={tone}
      data-open={isOpen}
      className="circle-menu"
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuListId}
        aria-label={isOpen ? 'Close section navigation' : 'Open section navigation'}
        onClick={handleToggle}
        className="circle-menu-trigger"
      >
        <span className="circle-menu-trigger-lines" aria-hidden="true">
          <span className="circle-menu-line circle-menu-line-top" />
          <span className="circle-menu-line circle-menu-line-bottom" />
        </span>
      </button>

      <ul id={menuListId} inert={!isOpen} className="circle-menu-list">
        {MENU_ITEMS.map((item, index) => (
          <li key={item.id} className="circle-menu-item">
            <a
              ref={(el) => {
                linkRefs.current[index] = el
              }}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? 'location' : undefined}
              data-label-pos={item.labelPos}
              onClick={(event) => handleNavigate(event, item.id)}
              className="circle-menu-link"
            >
              <span className="circle-menu-numeral" aria-hidden="true">
                {item.numeral}
              </span>
              <span className="circle-menu-label">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
