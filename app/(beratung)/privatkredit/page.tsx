import type { Metadata } from "next"
import { TopicPage } from "../components/Consultation"

export const metadata: Metadata = {
  title: "Privatkredit in der Region Hannover",
  description: "Privatkredit oder Umschuldung persönlich besprechen. SEPANA in der Region Hannover berät zu Kreditbetrag, Laufzeit und Monatsrate.",
  alternates: { canonical: "/privatkredit" },
}

export default function PrivatkreditPage() {
  return <TopicPage topic={{
    slug: "privatkredit",
    title: "Privatkredit",
    intro: "Ein Auto, eine neue Küche oder eine größere Rechnung – wir besprechen mit Ihnen, wie sich Ihr Vorhaben finanzieren lässt und welche Rate in Ihren Monat passt.",
    heading: "Worauf kommt es Ihnen an?",
    points: [
      { title: "Eine Anschaffung finanzieren", text: "Gemeinsam klären wir, wie viel Geld Sie benötigen, was Sie selbst einbringen möchten und wie viel Reserve Sie behalten wollen." },
      { title: "Rate und Laufzeit abwägen", text: "Wir besprechen, wie sich unterschiedliche Laufzeiten auf Ihre monatliche Belastung und die Gesamtkosten auswirken." },
      { title: "Bestehende Kredite ablösen", text: "Bei einer Umschuldung schauen wir auf die offenen Beträge, die verbleibenden Raten und mögliche Ablösekosten. So können Sie die Angebote miteinander vergleichen." },
    ],
    preparation: "Für den Einstieg helfen der gewünschte Kreditbetrag und eine Monatsrate, mit der Sie sich wohlfühlen. Bei bestehenden Krediten sind die aktuellen Raten und Restbeträge hilfreich.",
  }} />
}
