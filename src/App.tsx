import { CircleMenu } from '@/components/layout/CircleMenu'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { About } from '@/sections/About'
import { Hero } from '@/sections/Hero'

interface StubSection {
  readonly id: string
  readonly name: string
  readonly surface: 'ink' | 'bone' | 'ultramarine'
  readonly className: string
}

const STUB_SECTIONS: readonly StubSection[] = [
  {
    id: 'plates',
    name: 'Plates',
    surface: 'ink',
    className: 'relative z-[1] bg-ink text-ash px-3 pb-5 pt-21 md:px-5 md:pb-8',
  },
  {
    id: 'character-set',
    name: 'Character Set',
    surface: 'ink',
    className: 'bg-ink text-ash p-3 md:p-5',
  },
  {
    id: 'editions',
    name: 'Editions',
    surface: 'bone',
    className: 'bg-bone text-graphite p-3 md:p-5',
  },
  {
    id: 'contact',
    name: 'Contact',
    surface: 'ultramarine',
    className: 'bg-ultramarine text-bone p-3 md:p-5',
  },
]

function App() {
  return (
    <SmoothScroll>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <CircleMenu />

      <main id="main" tabIndex={-1}>
        <Hero />
        <About />

        {STUB_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            data-surface={section.surface}
            className={`min-h-[100svh] ${section.className}`}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.08em]">
              [SECTION: {section.name}, built in a later step]
            </p>
          </section>
        ))}
      </main>
    </SmoothScroll>
  )
}

export default App
