import { CONTACT } from '@/data/contact'
import '@/components/layout/Footer.css'

export function Footer() {
  return (
    <footer data-surface="ultramarine" className="site-footer">
      <p className="site-footer-colophon">{CONTACT.colophon}</p>
      <p className="site-footer-bookend" aria-hidden="true">
        PIYUSH CHAUDHARI
      </p>
    </footer>
  )
}
