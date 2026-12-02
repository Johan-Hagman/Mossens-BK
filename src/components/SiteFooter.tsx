import clubLogotype from '../assets/mossen-logo.png'
import type { Translation } from '../locales'

export function SiteFooter({ copy }: { copy: Translation }) {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#home">
        <img src={clubLogotype} alt="" />
        <span>{copy.brand.footerLabel}</span>
      </a>
      <p>{copy.footer.motto}</p>
      <span className="footer-location">{copy.footer.location}</span>
    </footer>
  )
}
