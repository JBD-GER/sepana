import Image from "next/image"
import Link from "next/link"

export function Wordmark() {
  return <Image src="/og.png" alt="SEPANA" width={132} height={33} className="brand" priority unoptimized />
}

export default function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <div className="frame header-inner">
        <Link href="/" aria-label="SEPANA – Startseite"><Wordmark /></Link>
        <nav aria-label="Hauptnavigation">
          <Link href="/baufinanzierung">Baufinanzierung</Link>
          <Link href="/privatkredit">Privatkredit</Link>
          <Link className="nav-contact" href="/kontakt">Kontakt <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  )
}
