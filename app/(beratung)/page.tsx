import Link from "next/link"
import { ContactBand } from "./components/Consultation"

export default function HomePage() {
  return (
    <>
      <section className="frame hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="marker" /> Beratung in der Region Hannover</p>
          <h1>Baufinanzierung<br /><em>&amp; Privatkredit.</em></h1>
          <p className="intro">Sie planen einen Hauskauf oder eine größere Anschaffung? Wir besprechen mit Ihnen, welche Finanzierung zu Ihrem Alltag und Ihrem Budget passt.</p>
          <Link className="button" href="/kontakt">Beratung anfragen <span aria-hidden="true">↗</span></Link>
        </div>
        <aside className="topic-menu" aria-labelledby="topics">
          <h2 id="topics">Was haben Sie vor?</h2>
          <Link href="/baufinanzierung"><div><h3>Ein Zuhause finanzieren</h3><p>Kauf, Neubau oder Anschlussfinanzierung</p></div><span className="circle-arrow" aria-hidden="true">↗</span></Link>
          <Link href="/privatkredit"><div><h3>Einen Privatkredit planen</h3><p>Anschaffungen und Umschuldung</p></div><span className="circle-arrow" aria-hidden="true">↗</span></Link>
        </aside>
      </section>
      <section className="paper-section">
        <div className="frame process">
          <div className="process-intro"><p className="eyebrow">Der Ablauf</p><h2>So läuft die<br /><em>Beratung ab.</em></h2></div>
          <ol className="process-list">
            <li><div><h3>Ihr Vorhaben besprechen</h3><p>Was möchten Sie finanzieren und bis wann? Im ersten Gespräch klären wir Ihre Fragen und was Ihnen wichtig ist.</p></div></li>
            <li><div><h3>Den Spielraum bestimmen</h3><p>Gemeinsam schauen wir auf Einnahmen, Ausgaben und Rücklagen. So lässt sich einschätzen, welche Monatsrate für Sie passt.</p></div></li>
            <li><div><h3>Die nächsten Schritte festlegen</h3><p>Wir gehen die Möglichkeiten mit Ihnen durch. Sie entscheiden in Ruhe, ob Sie ein konkretes Angebot anfragen möchten.</p></div></li>
          </ol>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
