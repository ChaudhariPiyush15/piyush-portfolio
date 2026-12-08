import { useId, type CSSProperties } from 'react'

import { cn } from '@/lib/utils'

import styles from './GooLoader.module.css'

/**
 * Gooey three-dots loader: three balls move on their own, merge into one blob,
 * spin together, then split again. Structure and the SVG "goo" filter follow
 * the "3 dots loader" component by theutkarshmail on 21st.dev; the animation
 * CSS in GooLoader.module.css is a rebuild from its preview.
 */

type GooStyle = CSSProperties & {
  '--goo-size': string
  '--dot-1': string
  '--dot-2': string
  '--dot-3': string
}

export type GooLoaderProps = {
  /** Square size in px. */
  size?: number
  /** Colours of the three dots: top, bottom-left, bottom-right. */
  colors?: readonly [string, string, string]
  /** Text announced to screen readers. */
  label?: string
  className?: string
}

export function GooLoader({
  size = 160,
  colors = ['#ff1818', '#0055ff', '#ffc400'],
  label = 'Loading',
  className,
}: GooLoaderProps) {
  const id = `goo-${useId().replace(/:/g, '')}`
  const style: GooStyle = {
    '--goo-size': `${size}px`,
    '--dot-1': colors[0],
    '--dot-2': colors[1],
    '--dot-3': colors[2],
  }

  return (
    <output className={cn(styles.root, className)} style={style} aria-live="polite">
      <span className="sr-only">{label}</span>
      <span className={styles.stage} aria-hidden="true" style={{ filter: `url(#${id})` }}>
        <span className={cn(styles.dot, styles.dot1)} />
        <span className={cn(styles.dot, styles.dot2)} />
        <span className={cn(styles.dot, styles.dot3)} />
      </span>
      <svg className={styles.defs} width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id={id} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={size / 16} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -7"
            />
          </filter>
        </defs>
      </svg>
    </output>
  )
}
