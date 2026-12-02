import type { Metadata } from "next"
import Link from "next/link"
import ContactForm from "./ContactForm"

export const metadata: Metadata = {
  title: "Beratung anfragen",
  description: "Kontakt zu SEPANA in der Region Hannover. Fragen Sie eine Beratung zur Baufinanzierung oder zum Privatkredit an.",
  alternates: { canonical: "/kontakt" },
}

export default async function KontaktPage({ searchParams }: {
  searchParams: Promise<{ thema?: string | string[] }>
}) {
  const { thema } = await searchParams
  const product = thema === "baufinanzierung" ? "Baufinanzierung" : thema === "privatkredit" ? "Privatkredit" : undefined
  return (
    <div className="frame contact-layout">
      <div className="contact-head">
        <Link className="back-link" href="/">← Startseite</Link>
        <p className="eyebrow"><span className="marker" /> Kontakt</p>
        <h1>Beratung <em>anfragen.</em></h1>
        <p className="intro">Schildern Sie uns kurz Ihr Vorhaben. Wir melden uns bei Ihnen, um Ihre Fragen persönlich zu besprechen.</p>
        <div className="contact-methods">
          <h2>Direkt erreichen Sie uns unter</h2>
          <a href="tel:+4957618429660">05761 8429660</a><a href="mailto:info@sepana.de">info@sepana.de</a>
        </div>
      </div>
      <ContactForm key={product ?? "offen"} initialProduct={product} />
    </div>
  )
}
