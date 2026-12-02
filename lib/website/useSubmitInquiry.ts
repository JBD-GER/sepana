"use client"

import { useRef } from "react"

export function useSubmitInquiry() {
  const attempt = useRef<{ body: string; id: string } | null>(null)

  return async function submitInquiry(product: "Baufinanzierung" | "Privatkredit", fields: Record<string, unknown>) {
    const body = JSON.stringify({ product, page: window.location.pathname, fields })
    if (attempt.current?.body !== body) {
      attempt.current = { body, id: crypto.randomUUID() }
    }

    let response: Response
    try {
      response = await fetch("/anfragen", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.id },
        body,
      })
    } catch {
      throw new Error("Bitte prüfen Sie Ihre Internetverbindung und senden Sie die Anfrage erneut.")
    }
    const result = await response.json().catch(() => null)
    if (!response.ok || result?.ok !== true) {
      throw new Error(result?.error || "Der Eingang konnte nicht bestätigt werden. Bitte versuchen Sie es erneut.")
    }
    attempt.current = null
  }
}
