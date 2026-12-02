import { ImpressumContent } from "@/app/(beratung)/components/legal/LegalContent"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum der SEPANA-Website (Flaaq Holding GmbH).",
  alternates: { canonical: "/impressum" },
  robots: { index: false, follow: false },
}

export default function ImpressumPage() {
  return (
    <div className="frame legal-page">
      <ImpressumContent />
    </div>
  )
}
