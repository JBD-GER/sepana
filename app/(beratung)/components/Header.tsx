import Image from "next/image"
import Link from "next/link"

export function Wordmark() {
  return <Image src="/og.png" alt="SEPANA" width={132} height={33} className="brand" unoptimized />
}

export default function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <div className="frame header-inner">
        <Link className="brand-link" href="/" aria-label="SEPANA – Startseite"><Wordmark /></Link>
        <nav className="header-topics" aria-label="Beratungsthemen">
          <Link href="/baufinanzierung">Baufinanzierung</Link>
          <Link href="/privatkredit">Privatkredit</Link>
        </nav>
        <nav className="header-actions" aria-label="Kontakt und Zugang">
          <Link className="nav-login" href="/login">Login</Link>
          <Link className="nav-contact" href="/kontakt">Kontakt <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  )
}
