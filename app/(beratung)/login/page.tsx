import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Kundenlogin",
  robots: { index: false, follow: false },
  alternates: { canonical: "/login" },
}

export default function LoginPage() {
  return (
    <section className="access-area">
      <div className="frame access-grid">
        <div className="access-intro">
          <Link className="back-link" href="/">← Startseite</Link>
          <p className="eyebrow"><span className="marker" /> Kundenportal</p>
          <h1>Ihr Login.</h1>
          <p className="intro">Sie haben Fragen zu Ihrer Finanzierung? Unser Beratungsteam ist persönlich für Sie erreichbar.</p>
          <Link className="button" href="/kontakt">Kontakt aufnehmen <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="access-card">
          <h2 id="login-title">Anmelden</h2>
          <p id="login-status" className="access-note">Der Kundenlogin ist derzeit offline.</p>
          <fieldset className="access-form" disabled aria-labelledby="login-title" aria-describedby="login-status">
            <label>E-Mail-Adresse<input type="email" autoComplete="off" /></label>
            <label>Passwort<input type="password" autoComplete="off" /></label>
            <button type="button" className="button">Einloggen</button>
          </fieldset>
        </div>
      </div>
    </section>
  )
}
