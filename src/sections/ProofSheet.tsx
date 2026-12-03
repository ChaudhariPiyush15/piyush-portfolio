import { useEffect, useState } from 'react'
import '@/sections/ProofSheet.css'

type BreakpointKey = 'base' | 'md' | 'xl'

interface SwatchSpec {
  readonly name: string
  readonly hex: string
  readonly bgClass: string
  readonly textClass: string
  readonly borderClass?: string
}

interface ContrastRow {
  readonly pair: string
  readonly fgHex: string
  readonly bgHex: string
  readonly ratio: string
  readonly aaNormal: 'PASS' | 'FAIL'
  readonly aaLarge: 'PASS' | 'FAIL'
  readonly previewClass: string
}

const SWATCHES: readonly SwatchSpec[] = [
  { name: 'bone', hex: '#EFEBE1', bgClass: 'bg-bone', textClass: 'text-ink', borderClass: 'border border-rule' },
  { name: 'bone-deep', hex: '#E3DECF', bgClass: 'bg-bone-deep', textClass: 'text-ink', borderClass: 'border border-rule' },
  { name: 'rule', hex: '#CFC9BB', bgClass: 'bg-rule', textClass: 'text-ink' },
  { name: 'pencil', hex: '#6B665C', bgClass: 'bg-pencil', textClass: 'text-bone' },
  { name: 'graphite', hex: '#3A3733', bgClass: 'bg-graphite', textClass: 'text-bone' },
  { name: 'ink', hex: '#121110', bgClass: 'bg-ink', textClass: 'text-bone' },
  { name: 'ink-soft', hex: '#1E1C1A', bgClass: 'bg-ink-soft', textClass: 'text-bone' },
  { name: 'ash', hex: '#A8A296', bgClass: 'bg-ash', textClass: 'text-ink' },
  { name: 'ultramarine', hex: '#1F2BE0', bgClass: 'bg-ultramarine', textClass: 'text-bone' },
  { name: 'vermilion', hex: '#FF4A1C', bgClass: 'bg-vermilion', textClass: 'text-ink' },
]

const CONTRAST_ROWS: readonly ContrastRow[] = [
  { pair: 'ink on bone', fgHex: '#121110', bgHex: '#EFEBE1', ratio: '15.84:1', aaNormal: 'PASS', aaLarge: 'PASS', previewClass: 'bg-bone text-ink border border-rule' },
  { pair: 'pencil on bone', fgHex: '#6B665C', bgHex: '#EFEBE1', ratio: '4.79:1', aaNormal: 'PASS', aaLarge: 'PASS', previewClass: 'bg-bone text-pencil border border-rule' },
  { pair: 'graphite on bone', fgHex: '#3A3733', bgHex: '#EFEBE1', ratio: '9.94:1', aaNormal: 'PASS', aaLarge: 'PASS', previewClass: 'bg-bone text-graphite border border-rule' },
  { pair: 'vermilion on bone', fgHex: '#FF4A1C', bgHex: '#EFEBE1', ratio: '2.82:1', aaNormal: 'FAIL', aaLarge: 'FAIL', previewClass: 'bg-bone text-vermilion border border-rule' },
  { pair: 'vermilion on ink', fgHex: '#FF4A1C', bgHex: '#121110', ratio: '5.61:1', aaNormal: 'PASS', aaLarge: 'PASS', previewClass: 'bg-ink text-vermilion' },
  { pair: 'ash on ink', fgHex: '#A8A296', bgHex: '#121110', ratio: '7.43:1', aaNormal: 'PASS', aaLarge: 'PASS', previewClass: 'bg-ink text-ash' },
  { pair: 'bone on ink', fgHex: '#EFEBE1', bgHex: '#121110', ratio: '15.84:1', aaNormal: 'PASS', aaLarge: 'PASS', previewClass: 'bg-ink text-bone' },
  { pair: 'bone on ultramarine', fgHex: '#EFEBE1', bgHex: '#1F2BE0', ratio: '7.11:1', aaNormal: 'PASS', aaLarge: 'PASS', previewClass: 'bg-ultramarine text-bone' },
  { pair: 'ink on ultramarine', fgHex: '#121110', bgHex: '#1F2BE0', ratio: '2.23:1', aaNormal: 'FAIL', aaLarge: 'FAIL', previewClass: 'bg-ultramarine text-ink' },
]

const WIDTH_STEPS = [
  { label: '50', stretchClass: 'proof-stretch-50', wdthClass: 'proof-wdth-50' },
  { label: '100', stretchClass: 'proof-stretch-100', wdthClass: 'proof-wdth-100' },
  { label: '150', stretchClass: 'proof-stretch-150', wdthClass: 'proof-wdth-150' },
] as const

const SPACING_VALUES = [
  { multiplier: 1, px: 8 },
  { multiplier: 2, px: 16 },
  { multiplier: 3, px: 24 },
  { multiplier: 5, px: 40 },
  { multiplier: 8, px: 64 },
  { multiplier: 13, px: 104 },
  { multiplier: 21, px: 168 },
  { multiplier: 34, px: 272 },
] as const

const GRID_COLUMNS = Array.from({ length: 12 }, (_, index) => {
  const tier = index < 4 ? 'base' : index < 8 ? 'md' : 'xl'
  return { id: `col-${index + 1}`, tier }
})

function resolveBreakpoint(width: number): BreakpointKey {
  if (width >= 1200) return 'xl'
  if (width >= 768) return 'md'
  return 'base'
}

export function ProofSheet() {
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  )
  const [gridVisible, setGridVisible] = useState(false)
  const [activeSurfaceTest, setActiveSurfaceTest] = useState<string>('none')

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return
      }
      if (event.key === 'g' || event.key === 'G') {
        setGridVisible((prev) => !prev)
      }
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const breakpoint = resolveBreakpoint(viewportWidth)

  return (
    <>
      <a className="skip-link" href="#proof-main">
        Skip to specimen
      </a>

      {gridVisible && (
        <div className="proof-grid-overlay" aria-hidden="true">
          {GRID_COLUMNS.map((col) => (
            <div key={col.id} className="proof-grid-col" data-tier={col.tier} />
          ))}
        </div>
      )}

      <div className="proof-page bg-bone text-ink">
        <div className="proof-container">
          <header className="border-b border-rule pb-5 mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="proof-mono-label text-pencil mb-2">
                Fig. 00 — Foundation Proof Sheet (Temporary)
              </p>
              <h1 className="proof-display-sample proof-w-900 proof-stretch-100 text-ink">
                Specimen Tokens &amp; Axes
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="border border-rule bg-bone-deep px-2 py-1">
                <span className="proof-mono-label text-pencil">Viewport: </span>
                <span className="proof-mono-label-medium text-ink tabular-nums">
                  {viewportWidth}px · {breakpoint}
                </span>
              </div>
              <button
                type="button"
                aria-pressed={gridVisible}
                onClick={() => setGridVisible((prev) => !prev)}
                className="proof-mono-label-medium border border-ink bg-bone text-ink px-2 py-1 cursor-pointer"
              >
                Grid [G]: {gridVisible ? 'ON' : 'OFF'}
              </button>
            </div>
          </header>

          <main id="proof-main" tabIndex={-1} className="flex flex-col gap-13">
            {/* 01. COLOUR */}
            <section aria-labelledby="proof-colour-heading" className="border-b border-rule pb-8">
              <p className="proof-mono-label text-pencil mb-2">01 / Colour</p>
              <h2 id="proof-colour-heading" className="proof-statement text-ink mb-5">
                Ten flat palette tokens, WCAG contrast verification, and shadcn variable mapping.
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
                {SWATCHES.map((swatch) => (
                  <div key={swatch.name} className="flex flex-col gap-1">
                    <div
                      className={`h-8 w-full p-2 flex items-end ${swatch.bgClass} ${swatch.textClass} ${swatch.borderClass ?? ''}`}
                    >
                      <span className="proof-mono-label-medium">{swatch.hex}</span>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="proof-mono-label text-ink">{swatch.name}</span>
                      <span className="proof-mono-label text-pencil">{swatch.hex}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-card text-card-foreground border border-border p-3 mb-8">
                <p className="proof-mono-label-medium text-muted-foreground mb-1">
                  shadcn variable mapping
                </p>
                <p className="proof-body">
                  Rendered via <code>bg-card text-card-foreground border border-border</code>{' '}
                  resolved through <code>@theme inline</code>.
                </p>
              </div>

              <p className="proof-mono-label text-pencil mb-2">Contrast Matrix (WCAG 2.1)</p>
              <div className="proof-table-wrap">
                <table className="proof-table">
                  <thead>
                    <tr>
                      <th className="proof-mono-label text-pencil">Pair</th>
                      <th className="proof-mono-label text-pencil">Sample</th>
                      <th className="proof-mono-label text-pencil">Ratio</th>
                      <th className="proof-mono-label text-pencil">AA Normal</th>
                      <th className="proof-mono-label text-pencil">AA Large</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CONTRAST_ROWS.map((row) => (
                      <tr key={row.pair}>
                        <td className="proof-mono-label text-ink">{row.pair}</td>
                        <td>
                          <span className={`inline-block px-2 py-1 proof-mono-label-medium ${row.previewClass}`}>
                            Aa 11px
                          </span>
                        </td>
                        <td className="proof-mono-label-medium text-ink tabular-nums">{row.ratio}</td>
                        <td className="proof-mono-label text-graphite">{row.aaNormal}</td>
                        <td className="proof-mono-label text-graphite">{row.aaLarge}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 02. TYPE */}
            <section aria-labelledby="proof-type-heading" className="border-b border-rule pb-8">
              <p className="proof-mono-label text-pencil mb-2">02 / Typography</p>
              <h2 id="proof-type-heading" className="proof-statement text-ink mb-5">
                Anybody (100 &amp; 900 only, width axis via font-stretch and font-variation-settings),
                Newsreader optical sizing, and IBM Plex Mono labels.
              </h2>

              <div className="flex flex-col gap-5 mb-8">
                {([100, 900] as const).map((weight) => (
                  <div key={weight} className="border border-rule bg-bone-deep p-3 flex flex-col gap-3">
                    <p className="proof-mono-label-medium text-pencil">
                      Anybody Variable · Weight {weight}
                    </p>

                    <div className="flex flex-col gap-2">
                      <p className="proof-mono-label text-pencil">A. CSS font-stretch</p>
                      {WIDTH_STEPS.map((step) => (
                        <div key={`stretch-${weight}-${step.label}`} className="border-t border-rule pt-2">
                          <span className="proof-mono-label text-pencil block mb-1">
                            font-stretch: {step.label}%
                          </span>
                          <p
                            className={`proof-display-sample ${
                              weight === 100 ? 'proof-w-100' : 'proof-w-900'
                            } ${step.stretchClass} text-ink`}
                          >
                            Piyush Chaudhari
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2 pt-2 border-t border-rule">
                      <p className="proof-mono-label text-pencil">
                        B. font-variation-settings &quot;wdth&quot;
                      </p>
                      {WIDTH_STEPS.map((step) => (
                        <div key={`wdth-${weight}-${step.label}`} className="border-t border-rule pt-2">
                          <span className="proof-mono-label text-pencil block mb-1">
                            &quot;wdth&quot; {step.label}
                          </span>
                          <p
                            className={`proof-display-sample ${
                              weight === 100 ? 'proof-w-100' : 'proof-w-900'
                            } ${step.wdthClass} text-ink`}
                          >
                            Piyush Chaudhari
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                <div className="border border-rule p-3 flex flex-col gap-2">
                  <p className="proof-mono-label-medium text-pencil">Newsreader · 18px</p>
                  <p className="proof-body font-light text-ink">
                    300 — A specimen of Piyush Chaudhari, third-year student at TCET.
                  </p>
                  <p className="proof-body font-normal text-ink">
                    400 — Body composition set in Newsreader with automatic optical sizing.
                  </p>
                  <p className="proof-body font-normal italic text-ink">
                    400 italic — Emphasis marked in the italic cut, never faux-oblique.
                  </p>
                </div>

                <div className="border border-rule p-2 md:p-3 flex flex-col gap-2">
                  <p className="proof-mono-label-medium text-pencil">
                    Newsreader · 72px (Optical Size)
                  </p>
                  <p className="proof-optical-72 font-light text-ink">Specimen</p>
                  <p className="proof-optical-72 font-normal text-ink">Specimen</p>
                  <p className="proof-optical-72 font-normal italic text-ink">Specimen</p>
                </div>
              </div>

              <div className="border border-rule p-3 flex flex-col gap-2">
                <p className="proof-mono-label-medium text-pencil">IBM Plex Mono · 11px</p>
                <p className="proof-mono-label text-ink">
                  Weight 400 — Fig. 01: Marginalia index, uppercase, +0.08em tracking.
                </p>
                <p className="proof-mono-label-medium text-ink">
                  Weight 500 — Fig. 02: Key-value caption label, uppercase, +0.08em tracking.
                </p>
              </div>
            </section>

            {/* 03. SPACING */}
            <section aria-labelledby="proof-spacing-heading" className="border-b border-rule pb-8">
              <p className="proof-mono-label text-pencil mb-2">03 / Spacing Scale</p>
              <h2 id="proof-spacing-heading" className="proof-statement text-ink mb-5">
                Eight allowed values (base 8px × 1, 2, 3, 5, 8, 13, 21, 34).
              </h2>

              <div className="flex flex-col gap-2">
                {SPACING_VALUES.map((item) => (
                  <div key={item.px} className="flex flex-col md:flex-row md:items-center gap-2">
                    <span className="proof-mono-label text-graphite tabular-nums md:w-13">
                      {item.multiplier}× · {item.px}px
                    </span>
                    <div
                      className="proof-bar bg-ink"
                      style={{ width: `${item.px}px` }}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* 04. FOCUS RINGS */}
            <section aria-labelledby="proof-focus-heading">
              <p className="proof-mono-label text-pencil mb-2">04 / Focus Ring Variants</p>
              <h2 id="proof-focus-heading" className="proof-statement text-ink mb-5">
                Tab across Bone, Ink, and Ultramarine surfaces to verify 2px focus outlines. Last
                activated: <span className="proof-mono-label-medium">{activeSurfaceTest}</span>.
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-bone border border-rule p-3 flex flex-col gap-2">
                  <span className="proof-mono-label text-pencil">Surface: Bone</span>
                  <button
                    type="button"
                    onClick={() => setActiveSurfaceTest('bone')}
                    className="proof-mono-label-medium border border-ink bg-bone text-ink px-2 py-2 text-left cursor-pointer"
                  >
                    Focus Control (Ink Ring)
                  </button>
                </div>

                <div data-surface="ink" className="bg-ink text-bone p-3 flex flex-col gap-2">
                  <span className="proof-mono-label text-ash">Surface: Ink (data-surface=&quot;ink&quot;)</span>
                  <button
                    type="button"
                    onClick={() => setActiveSurfaceTest('ink')}
                    className="proof-mono-label-medium border border-ash bg-ink text-bone px-2 py-2 text-left cursor-pointer"
                  >
                    Focus Control (Bone Ring)
                  </button>
                </div>

                <div
                  data-surface="ultramarine"
                  className="bg-ultramarine text-bone p-3 flex flex-col gap-2"
                >
                  <span className="proof-mono-label text-bone">
                    Surface: Ultramarine (data-surface=&quot;ultramarine&quot;)
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSurfaceTest('ultramarine')}
                    className="proof-mono-label-medium border border-bone bg-ultramarine text-bone px-2 py-2 text-left cursor-pointer"
                  >
                    Focus Control (Bone Ring)
                  </button>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  )
}
