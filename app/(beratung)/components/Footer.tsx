import Link from "next/link"
import { Wordmark } from "./Header"

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame footer-inner">
        <div><Link aria-label="SEPANA – Startseite" href="/"><Wordmark /></Link>
          <p>Finanzierungsberatung in der Region Hannover</p>
        </div>
        <nav aria-label="Fußnavigation">
          <Link href="/kontakt">Kontakt</Link>
          <Link href="/login">Kundenlogin</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <Link href="/agb">AGB</Link>
        </nav>
      </div>
      <div className="frame colophon"><span>© {new Date().getFullYear()} SEPANA</span><a href="https://www.justbedigital.de/">Website von JustBeDigital</a></div>
    </footer>
  )
}
