const PRELOADER_STORAGE_KEY = 'preloader-seen'

let resolveHeroReady: (() => void) | null = null

export const heroReady = new Promise<void>((resolve) => {
  resolveHeroReady = resolve
})

export function markHeroReady(): void {
  resolveHeroReady?.()
  resolveHeroReady = null
}

export function hasSeenPreloader(): boolean {
  if (typeof window === 'undefined') return true
  try {
    return window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function markPreloaderSeen(): void {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, '1')
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}
