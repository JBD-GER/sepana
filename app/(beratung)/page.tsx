import Image from "next/image"
import Link from "next/link"
import { ContactBand, topicPhotos } from "./components/Consultation"

const services = [
  { slug: "baufinanzierung", name: "Baufinanzierung", text: "Sie möchten kaufen, bauen oder Ihr Darlehen verlängern? Gemeinsam bringen wir Eigenkapital, Monatsrate und Zinsbindung zusammen." },
  { slug: "privatkredit", name: "Privatkredit", text: "Für eine neue Küche, ein Auto oder die Ablösung bestehender Kredite. Wir schauen mit Ihnen auf Betrag, Laufzeit und Gesamtkosten." },
] as const

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <Image src="/bilder/hannover-am-maschteich.webp" alt="Das beleuchtete Neue Rathaus in Hannover spiegelt sich im Maschteich." fill priority sizes="100vw" className="hero-photo" />
        <div className="frame hero-inner">
          <p className="eyebrow hero-location">Finanzierungsberatung in der Region Hannover</p>
          <h1>Was haben<br />Sie <em>vor?</em></h1>
          <p className="hero-description">Vom eigenen Zuhause bis zur neuen Küche. Wir beraten Sie persönlich zu Baufinanzierung und Privatkredit.</p>
          <div className="hero-actions"><Link className="button gold" href="/kontakt">Beratung anfragen <span aria-hidden="true">↗</span></Link>
            <a className="hero-secondary" href="#beratung">Beratung entdecken <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>
      <section className="frame services" id="beratung" aria-labelledby="services-title">
        <h2 id="services-title">Wobei können wir Sie beraten?</h2>
        <div className="service-cards">
          {services.map(service => (
            <Link key={service.slug} className="service-card" href={'/' + service.slug}>
              <div className="service-photo"><Image src={topicPhotos[service.slug].src} alt={topicPhotos[service.slug].alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1300px) 45vw, 580px" /></div>
              <div className="service-copy"><h3>{service.name}</h3><span aria-hidden="true" className="card-arrow">↗</span><p>{service.text}</p></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="paper-section">
        <div className="frame process">
          <div className="process-intro"><h2>So läuft die <br />Beratung ab.</h2><p>Sie können sich schon melden, wenn Ihr Vorhaben noch am Anfang steht.</p></div>
          <ol className="process-list">
            <li><div><h3>Erst einmal kennenlernen</h3><p>Was möchten Sie finanzieren? Wir besprechen Ihren Zeitplan und die Fragen, die Sie mitbringen.</p></div></li>
            <li><div><h3>Den finanziellen Rahmen klären</h3><p>Wir betrachten Einnahmen, Ausgaben und Rücklagen. So lässt sich einschätzen, welche Rate zu Ihrem Alltag passt.</p></div></li>
            <li><div><h3>In Ruhe entscheiden</h3><p>Wir erklären die Möglichkeiten und ihre Kosten. Sie entscheiden, ob Sie ein konkretes Angebot anfragen möchten.</p></div></li>
          </ol>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
