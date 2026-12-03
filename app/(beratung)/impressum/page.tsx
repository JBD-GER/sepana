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
      <section>
        <h2>Bildnachweise</h2>
        <p>Neues Rathaus am Maschteich: Raycer, <a href="https://commons.wikimedia.org/wiki/File:Neues_Rathaus_Hannover,_Nacht.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Die Webfassung ist komprimiert und wird im Ausschnitt gezeigt. Für sie gilt dieselbe Lizenz.</p>
        <p>Wohnhaus: <a href="https://www.pexels.com/photo/modern-residential-house-facade-in-countryside-7031405/">Max Vakhtbovych</a>. Küche: <a href="https://www.pexels.com/photo/modern-open-space-kitchen-with-an-island-6303113/">Get Lost Mike</a>. Beide Fotografien über Pexels.</p>
      </section>
    </div>
  )
}
