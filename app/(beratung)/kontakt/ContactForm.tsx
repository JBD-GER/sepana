"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useSubmitInquiry } from "@/lib/website/useSubmitInquiry"
import InquiryReceived from "../components/InquiryReceived"


export default function ContactForm({ initialProduct }: { initialProduct?: "Baufinanzierung" | "Privatkredit" }) {
  const submitInquiry = useSubmitInquiry()
  const [status, setStatus] = useState<"ready" | "sending" | "received">("ready")
  const [error, setError] = useState("")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status !== "ready") return
    const values = new FormData(event.currentTarget)
    const product = values.get("product")
    if (product !== "Privatkredit" && product !== "Baufinanzierung") {
      setError("Bitte wählen Sie die Finanzierungsart.")
      return
    }
    setError("")
    setStatus("sending")
    try {
      await submitInquiry(product, {
        name: values.get("name"),
        email: values.get("email"),
        phone: values.get("phone"),
        message: values.get("message"),
        website: values.get("website"),
        privacyAccepted: values.has("privacyAccepted"),
      })
      setStatus("received")
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Bitte versuchen Sie es erneut.")
      setStatus("ready")
    }
  }

  if (status === "received") return <InquiryReceived />

  return (
    <form onSubmit={submit} method="post" action="/anfragen" className="contact-form">
      <fieldset disabled={status === "sending"} className="form-stack">
        <fieldset>
          <legend>Finanzierungsart</legend>
          <div className="form-options">
            {(["Baufinanzierung", "Privatkredit"] as const).map(product => (
              <label key={product}>
                <input type="radio" name="product" value={product} required defaultChecked={initialProduct === product} />
                {product}
              </label>
            ))}
          </div>
        </fieldset>
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={150} />
        </label>
        <div className="form-row">
          <label>
            E-Mail-Adresse
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label>
            Telefon (optional)
            <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
          </label>
        </div>
        <label>
          Ihr Vorhaben (optional)
          <textarea name="message" rows={3} maxLength={4000} placeholder="Was möchten Sie finanzieren?" />
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" hidden aria-label="Website" />
        <label className="terms">
          <input type="checkbox" name="privacyAccepted" required />
          <span>Ich habe die <Link href="/datenschutz" target="_blank" rel="noreferrer">Datenschutzhinweise</Link> gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage zu.</span>
        </label>
        {error && <p role="alert" className="form-error">{error}</p>}
        <button type="submit" className="button">
          {status === "sending" ? "Anfrage wird gesendet …" : "Anfrage senden"}
        </button>
      </fieldset>
    </form>
  )
}
