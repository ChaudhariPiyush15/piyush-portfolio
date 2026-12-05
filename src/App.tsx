import { CircleMenu } from '@/components/layout/CircleMenu'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { Hero } from '@/sections/Hero'

interface StubSection {
  readonly id: string
  readonly name: string
  readonly surface: 'bone-deep' | 'ink' | 'bone' | 'ultramarine'
  readonly className: string
}

const STUB_SECTIONS: readonly StubSection[] = [
  {
    id: 'about',
    name: 'About',
    surface: 'bone-deep',
    className: 'bg-bone-deep text-graphite',
  },
  {
    id: 'plates',
    name: 'Plates',
    surface: 'ink',
    className: 'bg-ink text-ash',
  },
  {
    id: 'character-set',
    name: 'Character Set',
    surface: 'ink',
    className: 'bg-ink text-ash',
  },
  {
    id: 'editions',
    name: 'Editions',
    surface: 'bone',
    className: 'bg-bone text-graphite',
  },
  {
    id: 'contact',
    name: 'Contact',
    surface: 'ultramarine',
    className: 'bg-ultramarine text-bone',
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

        {STUB_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            data-surface={section.surface}
            className={`min-h-[100svh] p-3 md:p-5 ${section.className}`}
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
