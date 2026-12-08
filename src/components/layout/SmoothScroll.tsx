import Lenis from 'lenis'
import { useEffect, type ReactNode } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { setLenis } from '@/lib/lenis'

interface SmoothScrollProps {
  readonly children: ReactNode
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null
    let tickCallback: ((time: number) => void) | null = null

    const teardown = () => {
      if (tickCallback) {
        gsap.ticker.remove(tickCallback)
        tickCallback = null
      }
      if (lenis) {
        lenis.destroy()
        lenis = null
      }
      setLenis(null)
    }

    const setup = () => {
      teardown()
      if (mediaQuery.matches) {
        ScrollTrigger.refresh()
        return
      }

      const instance = new Lenis({
        autoRaf: false,
        respectReducedMotion: true,
      })
      lenis = instance
      setLenis(instance)

      instance.on('scroll', ScrollTrigger.update)

      const onTick = (time: number) => {
        instance.raf(time * 1000)
      }
      tickCallback = onTick
      gsap.ticker.add(onTick)
      gsap.ticker.lagSmoothing(0)
    }

    setup()
    mediaQuery.addEventListener('change', setup)

    return () => {
      mediaQuery.removeEventListener('change', setup)
      teardown()
    }
  }, [])

  return <>{children}</>
}
