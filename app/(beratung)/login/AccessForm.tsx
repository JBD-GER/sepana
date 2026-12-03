"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { createBrowserSupabaseClient } from "@/lib/supabase/browser"

function authError(message: string) {
  const text = message.toLowerCase()
  if (text.includes("invalid login credentials")) return "E-Mail-Adresse oder Passwort ist falsch."
  if (text.includes("email not confirmed")) return "Bitte bestätigen Sie zuerst Ihre E-Mail-Adresse."
  if (text.includes("rate limit") || text.includes("too many")) return "Zu viele Versuche. Bitte warten Sie kurz."
  return "Der Anmeldedienst ist gerade nicht erreichbar. Bitte versuchen Sie es später erneut."
}

export default function AccessForm({ available, reset, next }: { available: boolean; reset: boolean; next: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!available || busy) return
    const values = new FormData(event.currentTarget)
    const email = String(values.get("email") ?? "").trim()
    setBusy(true)
    setError("")
    try {
      const { auth } = createBrowserSupabaseClient()
      if (reset) {
        const { error } = await auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/auth/confirm?mode=reset" })
        if (error) throw error
        setSent(true)
      } else {
        const { error } = await auth.signInWithPassword({ email, password: String(values.get("password") ?? "") })
        if (error) throw error
        router.replace(next)
        router.refresh()
      }
    } catch (failure) {
      setError(authError(failure instanceof Error ? failure.message : ""))
    } finally {
      setBusy(false)
    }
  }

  if (sent) return <p role="status">Wenn ein Konto zu dieser Adresse besteht, erhalten Sie einen Link per E-Mail.</p>
  return (
    <form onSubmit={submit} method="post" className="access-form">
      <label>E-Mail-Adresse<input type="email" name="email" autoComplete="email" required disabled={!available || busy} /></label>
      {!reset && <div><label htmlFor="access-password">Passwort</label>
        <div className="password-field">
          <input id="access-password" type={visible ? "text" : "password"} name="password" autoComplete="current-password" required disabled={!available || busy} />
          <button type="button" aria-controls="access-password" aria-pressed={visible} disabled={!available} onClick={() => setVisible(!visible)}>{visible ? "Verbergen" : "Anzeigen"}</button>
        </div>
      </div>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button" type="submit" disabled={!available || busy}>{busy ? "Bitte warten …" : reset ? "Link anfordern" : "Einloggen"}</button>
    </form>
  )
}
