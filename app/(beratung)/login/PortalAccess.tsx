import Link from "next/link"
import AccessForm from "./AccessForm"

async function isAuthAvailable() {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!base || !key) return false
  try {
    const response = await fetch(new URL("/auth/v1/settings", base), {
      headers: { apikey: key }, cache: "no-store", signal: AbortSignal.timeout(3500),
    })
    return response.ok
  } catch {
    return false
  }
}

export default async function PortalAccess({ reset = false, next = "/app" }: { reset?: boolean; next?: string }) {
  const available = await isAuthAvailable()
  return (
    <section className="access-area"><div className="frame access-grid">
      <div className="access-intro">
        <Link className="back-link" href="/">← Startseite</Link>
        <p className="eyebrow"><span className="marker" /> Kundenportal</p>
        <h1>{reset ? "Passwort vergessen?" : "Ihr Login."}</h1>
        <p className="intro">{reset ? "Geben Sie die E-Mail-Adresse Ihres bestehenden Kontos ein, um ein neues Passwort zu setzen." : "Melden Sie sich mit den Zugangsdaten an, die Sie für Ihr SEPANA-Konto erhalten haben."}</p>
      </div>
      <div className="access-card">
        <h2>{reset ? "Passwort zurücksetzen" : "Anmelden"}</h2>
        {!available && <div className="access-note" role="status">Das Kundenportal ist momentan nicht erreichbar. Bitte versuchen Sie es später erneut. Bei Fragen erreichen Sie uns über den <Link href="/kontakt">Kontakt</Link>.</div>}
        <AccessForm available={available} reset={reset} next={next} />
        <p className="access-links">{reset ? <Link href="/login">Zurück zum Login</Link> : <Link href="/passwort-vergessen">Passwort vergessen?</Link>}</p>
      </div>
    </div></section>
  )
}
