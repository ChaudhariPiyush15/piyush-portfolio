import { CircleMenu } from '@/components/layout/CircleMenu'
import RidgelineDitherFooter from '@/components/layout/ridgeline-dither-footer'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { CONTACT } from '@/data/contact'
import { About } from '@/sections/About'
import { CharacterSet } from '@/sections/CharacterSet'
import { Hero } from '@/sections/Hero'
import { Plates } from '@/sections/Plates'

const FOOTER_COLUMNS = [
  {
    title: 'Index',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Plates', href: '#plates' },
      { label: 'Character Set', href: '#character-set' },
    ],
  },
  {
    title: 'Contact',
    links: [{ label: CONTACT.email, href: `mailto:${CONTACT.email}` }],
  },
]

const FOOTER_SOCIALS = CONTACT.links.map((link) => ({
  icon: (link.label.toLowerCase() === 'github' ? 'github' : 'linkedin') as 'github' | 'linkedin',
  href: link.href,
  label: link.label,
}))

const FOOTER_PALETTE = {
  paper: '#EFEBE1',
  ink: '#121110',
  muted: '#3A3733',
  line: '#CFC9BB',
  tones: ['#EFEBE1', '#CCD0E1', '#A9B4E1', '#8798E1', '#647CE0', '#425FE0', '#1F2BE0'],
}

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
      </main>

      <div id="contact" className="w-full" data-surface="bone">
        <RidgelineDitherFooter
          preset="glacier"
          palette={FOOTER_PALETTE}
          seed={23}
          ridges={7}
          altimeter={false}
          maxWidth="100%"
          height="100svh"
          className="footer-bleed"
          name="Piyush Chaudhari"
          brandHref="#hero"
          tagline=""
          columns={FOOTER_COLUMNS}
          socials={FOOTER_SOCIALS}
          credit={null}
          copyright="© 2026 Piyush Chaudhari"
        />
      </div>
    </SmoothScroll>
  )
}

export default App
