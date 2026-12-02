import type { Metadata } from "next"
import { TopicPage } from "../components/Consultation"

export const metadata: Metadata = {
  title: "Baufinanzierung in der Region Hannover",
  description: "Persönliche Beratung zu Immobilienkauf, Neubau und Anschlussfinanzierung mit SEPANA aus Barsinghausen in der Region Hannover.",
  alternates: { canonical: "/baufinanzierung" },
}

export default function BaufinanzierungPage() {
  return <TopicPage topic={{
    slug: "baufinanzierung",
    title: "Baufinanzierung",
    intro: "Ob das erste Eigenheim oder die nächste Zinsbindung ansteht – wir besprechen, wie viel Spielraum Sie haben und welche Fragen vor der Entscheidung offen sind.",
    heading: "Was planen Sie?",
    points: [
      { title: "Eine Immobilie kaufen", text: "Wir betrachten Kaufpreis, Nebenkosten und Ihr Eigenkapital gemeinsam. Daraus ergibt sich, welchen Betrag Sie finanzieren möchten und welche Rate sich gut tragen lässt." },
      { title: "Ein Haus bauen", text: "Wir gehen Grundstück, Baukosten, Zeitplan und Reserven mit Ihnen durch. Dabei besprechen wir auch, wann welche Zahlungen anstehen." },
      { title: "Ein Darlehen weiterfinanzieren", text: "Wann endet Ihre Zinsbindung und wie hoch ist die Restschuld? Gemeinsam besprechen wir Laufzeit, Tilgung und die gewünschte Monatsrate für die Anschlussfinanzierung." },
    ],
    preparation: "Eine grobe Vorstellung vom Kaufpreis oder Baubudget genügt für den Einstieg. Bei einer Anschlussfinanzierung helfen die voraussichtliche Restschuld und das Ende der Zinsbindung.",
  }} />
}
