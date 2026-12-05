import { CONTACT } from '@/data/contact'
import { Contact } from '@/sections/Contact'
import '@/components/layout/Footer.css'

export function Footer() {
  return (
    <footer
      id="contact"
      data-surface="ultramarine"
      aria-labelledby="contact-heading"
      className="site-footer"
    >
      <Contact />
      <p className="site-footer-colophon">{CONTACT.colophon}</p>
      <p className="site-footer-bookend" aria-hidden="true">
        PIYUSH CHAUDHARI
      </p>
    </footer>
  )
}
