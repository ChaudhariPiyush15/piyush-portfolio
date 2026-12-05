import { CircleMenu } from '@/components/layout/CircleMenu'
import MeadowRiseFooter from '@/components/layout/MeadowRiseFooter'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { CONTACT } from '@/data/contact'
import { About } from '@/sections/About'
import { CharacterSet } from '@/sections/CharacterSet'
import { Contact } from '@/sections/Contact'
import { Editions } from '@/sections/Editions'
import { Hero } from '@/sections/Hero'
import { Plates } from '@/sections/Plates'

const FOOTER_COLUMNS = [
  {
    title: 'Index',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Plates', href: '#plates' },
      { label: 'Character Set', href: '#character-set' },
      { label: 'Editions', href: '#editions' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Edition',
    links: [
      { label: 'Specimen No. 01', href: '#hero' },
      { label: 'Edition 2026', href: '#editions' },
    ],
  },
] as const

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

      <MeadowRiseFooter
        name="Piyush Chaudhari"
        brandHref="#hero"
        heading={'[COPY: closing *specimen*\nheading.]'}
        subheading="[COPY: short editorial closing note.]"
        cta={{ label: CONTACT.email, href: `mailto:${CONTACT.email}` }}
        tagline="[COPY: short editorial bio line.]"
        columns={FOOTER_COLUMNS}
        socialTitle="Elsewhere"
        socials={[
          { icon: 'github', href: CONTACT.links[0].href, label: CONTACT.links[0].label },
          { icon: 'linkedin', href: CONTACT.links[1].href, label: CONTACT.links[1].label },
        ]}
        copyright={CONTACT.colophon}
        legal={[]}
      />
    </SmoothScroll>
  )
}

export default App
