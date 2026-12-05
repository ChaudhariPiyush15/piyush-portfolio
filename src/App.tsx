import { CircleMenu } from '@/components/layout/CircleMenu'
import { Footer } from '@/components/layout/Footer'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { About } from '@/sections/About'
import { CharacterSet } from '@/sections/CharacterSet'
import { Contact } from '@/sections/Contact'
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
        <Contact />
      </main>

      <Footer />
    </SmoothScroll>
  )
}

export default App
