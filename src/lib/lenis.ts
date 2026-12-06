import type Lenis from 'lenis'
import type { ScrollToOptions } from 'lenis'

let lenisInstance: Lenis | null = null
let lenisPaused = false

export function setLenis(instance: Lenis | null): void {
  lenisInstance = instance
  if (instance && lenisPaused) {
    instance.stop()
  }
}

export function getLenis(): Lenis | null {
  return lenisInstance
}

export function pauseLenis(): void {
  lenisPaused = true
  lenisInstance?.stop()
}

export function resumeLenis(): void {
  lenisPaused = false
  lenisInstance?.start()
}

export function scrollTo(
  target: string | HTMLElement | number,
  options?: ScrollToOptions,
): void {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      ...options,
      immediate: reducedMotion ? true : options?.immediate,
    })
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: reducedMotion || options?.immediate ? 'auto' : 'smooth',
    })
    return
  }

  const element =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target

  element?.scrollIntoView({
    behavior: reducedMotion || options?.immediate ? 'auto' : 'smooth',
  })
}
