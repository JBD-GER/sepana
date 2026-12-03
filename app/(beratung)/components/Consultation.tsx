import Image from "next/image"
import Link from "next/link"

export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="frame contact-band-inner">
        <div><p className="eyebrow">Persönlicher Kontakt</p><h2>Erzählen Sie uns von<br /><em>Ihrem Vorhaben.</em></h2></div>
        <div className="band-details">
          <a href="tel:+4957618429660" className="contact-number">05761 8429660</a>
          <a href="mailto:info@sepana.de" className="band-email">info@sepana.de</a>
          <Link className="button light" href="/kontakt">Beratung anfragen <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  )
}

export const topicPhotos = {
  baufinanzierung: { src: "/bilder/eigenheim.webp", alt: "Moderne Wohnhausfassade aus Holz und Stein mit großen Fenstern." },
  privatkredit: { src: "/bilder/kueche.webp", alt: "Eine helle, offene Küche mit Kochinsel und Holzboden." },
}

export type AdviceTopic = {
  slug: keyof typeof topicPhotos
  title: string
  intro: string
  heading: string
  points: { title: string; text: string }[]
  preparation: string
}

export function TopicPage({ topic }: { topic: AdviceTopic }) {
  return (
    <>
      <section className="frame topic-head">
        <div className="topic-intro">
        <Link className="back-link" href="/">← Startseite</Link>
        <p className="eyebrow"><span className="marker" /> Beratung in der Region Hannover</p>
        <h1>{topic.title}</h1>
        <p className="intro">{topic.intro}</p>
        <Link className="button" href={'/kontakt?thema=' + topic.slug}>Beratung anfragen <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="topic-cover"><Image src={topicPhotos[topic.slug].src} alt={topicPhotos[topic.slug].alt} fill priority sizes="(max-width: 780px) 92vw, 45vw" /></div>
      </section>
      <section className="paper-section">
        <div className="frame topic-grid">
          <h2>{topic.heading}</h2>
          <div className="point-list">{topic.points.map(point => (
            <article key={point.title}><h3>{point.title}</h3><p>{point.text}</p></article>
          ))}</div>
        </div>
      </section>
      <section className="frame preparation"><h2>Für das erste Gespräch</h2><p>{topic.preparation}</p></section>
      <ContactBand />
    </>
  )
}
