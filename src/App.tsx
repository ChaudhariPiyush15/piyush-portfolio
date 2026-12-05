import { CircleMenu } from '@/components/layout/CircleMenu'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { About } from '@/sections/About'
import { CharacterSet } from '@/sections/CharacterSet'
import { Editions } from '@/sections/Editions'
import { Hero } from '@/sections/Hero'
import { Plates } from '@/sections/Plates'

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
        <Plates />
        <CharacterSet />
        <Editions />

        <section
          id="contact"
          data-surface="ultramarine"
          className="min-h-[100svh] bg-ultramarine text-bone p-3 md:p-5"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.08em]">
            [SECTION: Contact, built in a later step]
          </p>
        </section>
      </main>
    </SmoothScroll>
  )
}

export default App
