import { DatenschutzContent } from "@/app/(beratung)/components/legal/LegalContent"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzhinweise zur Nutzung der SEPANA-Website und ihres Kontaktformulars.",
  alternates: { canonical: "/datenschutz" },
  robots: { index: false, follow: false },
}

export default function DatenschutzPage() {
  return (
    <div className="frame legal-page">
      <DatenschutzContent />
    </div>
  )
}
