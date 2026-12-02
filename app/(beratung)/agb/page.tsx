import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AGB",
  description: "Allgemeine Geschäftsbedingungen der SEPANA-Website.",
  alternates: { canonical: "/agb" },
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  )
}

export default function AgbPage() {
  return (
    <div className="frame legal-page">
      <section>

        <h1>Allgemeine Geschäftsbedingungen</h1>
        <p>
          Diese AGB gelten für die Nutzung der SEPANA-Website und ihres Kontaktformulars für Baufinanzierung und Privatkredit.
        </p>
      </section>

      <Section title="1. Anbieter">
        <p>Flaaq Holding GmbH, Dammstr. 6G, 30890 Barsinghausen</p>
        <p>E-Mail: info@sepana.de</p>
        <p>Telefon: +49 5761 8429660</p>
      </Section>

      <Section title="2. Geltungsbereich">
        <p>
          Diese Bedingungen regeln die Nutzung der Website und des Kontaktformulars.
        </p>
      </Section>

      <Section title="3. Leistungen">
        <p>
          SEPANA stellt Informationen und ein Kontaktformular für Baufinanzierung und Privatkredit bereit. Ein konkreter Vertragsabschluss mit
          Finanzierungspartnern erfolgt ausschließlich auf Basis gesonderter Vereinbarungen.
        </p>
      </Section>

      <Section title="4. Mitwirkungspflichten des Nutzers">
        <p>
          Nutzer sind verpflichtet, Angaben vollständig und wahrheitsgemäß zu machen und Änderungen relevanter Daten mitzuteilen.
        </p>
      </Section>

      <Section title="5. Verfügbarkeit und Änderungen">
        <p>
          Wir bemühen uns um eine hohe Verfügbarkeit der Website. Temporäre Einschränkungen, Wartungsfenster oder
          funktionale Weiterentwicklungen bleiben vorbehalten.
        </p>
      </Section>

      <Section title="6. Haftung">
        <p>
          Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder
          Gesundheit. Im Übrigen haften wir bei einfacher Fahrlässigkeit nur bei Verletzung wesentlicher Vertragspflichten
          und beschränkt auf den typischerweise vorhersehbaren Schaden.
        </p>
      </Section>

      <Section title="7. Datenschutz">
        <p>
          Es gilt ergänzend die <a href="/datenschutz" className="font-medium text-slate-900 underline underline-offset-4">Datenschutzerklärung</a> in der jeweils aktuellen Fassung.
        </p>
      </Section>

      <Section title="8. Schlussbestimmungen">
        <p>
          Es gilt deutsches Recht. Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, bleibt die
          Wirksamkeit der übrigen Bestimmungen unberührt.
        </p>
      </Section>


    </div>
  )
}


