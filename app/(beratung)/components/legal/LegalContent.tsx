function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  )
}

export function ImpressumContent() {
  return (
    <div>
      <section>

        <h1>Impressum</h1>
        <p>
          Anbieter und Kontaktmöglichkeiten der SEPANA-Website.
        </p>
      </section>

      <Section title="Anbieter">
        <p>Flaaq Holding GmbH</p>
        <p>Dammstr. 6G</p>
        <p>30890 Barsinghausen</p>
      </Section>

      <Section title="Kontakt">
        <p>E-Mail: info@sepana.de</p>
        <p>Telefon: +49 5761 8429660</p>
      </Section>

      <Section title="Umsatzsteuer-Identifikationsnummer">
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: DE352217621</p>
      </Section>

      <Section title="Zusammenarbeit mit Kreditvermittlern">
        <p>
          Wir arbeiten eng mit anderen Kreditvermittlern zusammen, die über eine entsprechende IHK-Erlaubnis verfügen.
        </p>
      </Section>

      <Section title="Haftungshinweis">
        <p>
          Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für
          den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
        </p>
      </Section>

    </div>
  )
}

export function DatenschutzContent() {
  return (
    <div>
      <section>

        <h1>Datenschutzerklärung</h1>
        <p>
          Für bestehende Kundenkonten und Kreditanträge gelten zusätzlich die <a href="/portal-datenschutz" className="underline">Datenschutzhinweise zum Portal</a>. Diese Hinweise informieren Sie über Art, Umfang und Zweck der Verarbeitung personenbezogener Daten auf
          unserer Website und bei Anfragen zu Baufinanzierung und Privatkredit.
        </p>
      </section>

      <Section title="1. Verantwortlicher">
        <p>Flaaq Holding GmbH, Dammstr. 6G, 30890 Barsinghausen</p>
        <p>E-Mail: info@sepana.de</p>
        <p>Telefon: +49 5761 8429660</p>
      </Section>

      <Section title="2. Verarbeitete Daten">
        <p>
          Im Kontaktformular erfassen wir die Finanzierungsart, Ihren Namen und Ihre E-Mail-Adresse. Telefonnummer und Angaben zum Vorhaben sind freiwillig. Mit der Anfrage speichern wir den Eingangszeitpunkt und Ihre Datenschutzbestätigung.
        </p>
      </Section>

      <Section title="3. Zwecke und Rechtsgrundlagen">
        <p>
          Wir nutzen Ihre Angaben, um Ihre Anfrage zu bearbeiten und Sie zu kontaktieren. Technische Verbindungsdaten dienen dem Betrieb und Schutz der Website.
        </p>
        <p>
          Rechtsgrundlagen sind insbesondere Art. 6 Abs. 1 lit. b DSGVO (Vertrag/vertragsähnliche Maßnahmen), Art. 6
          Abs. 1 lit. c DSGVO (rechtliche Verpflichtung), Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse) sowie
          bei erteilter Einwilligung Art. 6 Abs. 1 lit. a DSGVO (Einwilligung).
        </p>
      </Section>

      <Section title="4. Empfänger und Dienstleister">
        <p>
          Die Website wird bei Vercel betrieben. Nach dem Absenden wird Ihre Anfrage in einem privaten Speicherbereich bei Vercel in Frankfurt am Main gespeichert. Unser Team nutzt die Angaben, um Ihre Anfrage zu bearbeiten und Sie zu kontaktieren.
        </p>
      </Section>

      <Section title="5. Speicherdauer">
        <p>
          Wir speichern personenbezogene Daten nur so lange, wie es für die genannten Zwecke erforderlich ist oder
          gesetzliche Aufbewahrungsfristen bestehen.
        </p>
      </Section>

      <Section title="6. Ihre Rechte">
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit sowie Widerspruch gegen bestimmte Verarbeitungen. Erteilte Einwilligungen können Sie
          jederzeit widerrufen.
        </p>
        <p>Zudem haben Sie ein Beschwerderecht bei einer zuständigen Datenschutzaufsichtsbehörde.</p>
      </Section>


    </div>
  )
}
