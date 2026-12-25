import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import './info.css'

const TITLE = 'Informazioni per il suo soggiorno · Casa Ania'
const DESCRIPTION =
  'Tutte le informazioni utili per il tuo soggiorno: come arrivare, orari di check-in e check-out, contatto WhatsApp.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/info' },
  robots: { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: 'it_IT',
    type: 'website',
    images: [{ url: '/og-info-avorio-v8.jpg', width: 1730, height: 909 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-info-avorio-v8.jpg'],
  },
}

export default function Info() {
  return (
    <div className="stayInfo">
      <header>
        <Link href="/">← Indietro</Link>
        <strong>
          Casa Ania<small>AFFITTACAMERE</small>
        </strong>
        <a href="https://wa.me/393427004354">WhatsApp ↗</a>
      </header>
      <main>
        <article>
          <div>
            <h1>
              Il tuo soggiorno
              <br />
              <span>a Casa Ania</span>
            </h1>
            <p>
              <b>Via Liguria 26</b> · Fizzonasco, Pieve Emanuele (MI)
              <br />A 140 metri dalla palazzina 8 di Humanitas.
            </p>
            <a
              className="btn"
              href="https://maps.google.com/?q=Via+Liguria+26+Pieve+Emanuele+Milano"
            >
              Apri in Google Maps ↗
            </a>
          </div>
          <Image
            priority
            width={1160}
            height={650}
            sizes="(max-width:780px) 90vw, 560px"
            alt="Camera Ambra di Casa Ania"
            src="/home-ania/fb91281a126654.webp"
          />
        </article>
        <div className="grid">
          <div className="times">
            <h2>
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              Gli orari
            </h2>
            <div className="row">
              <div>
                Check-in<b>15:00 – 20:00</b>
              </div>
              <div>
                Check-out<b>Entro le 10:00</b>
              </div>
            </div>
            <p>
              <b>Il giorno prima dell’arrivo</b> scrivimi a che ora pensi di
              arrivare, così posso organizzarmi per accoglierti.
            </p>
            <p>
              Vuoi arrivare prima delle 15:00 o dopo le 20:00? Scrivimi e
              troviamo insieme l’orario giusto.
            </p>
            <a href="https://wa.me/393427004354?text=Ciao%20Ania%2C%20penso%20di%20arrivare%20alle%20">
              Comunica l’orario su WhatsApp ↗
            </a>
          </div>
          <div className="route">
            <section>
              <h2>
                <svg viewBox="0 0 24 24">
                  <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Come arrivare
              </h2>
              <p>
                Nella guida trovi le indicazioni per arrivare in auto, treno,
                aereo o autobus e i consigli su dove parcheggiare.
              </p>
              <Link href="/dormire-vicino-humanitas">
                Consulta la guida completa →
              </Link>
            </section>
            <section>
              <h2>
                <svg viewBox="0 0 24 24">
                  <path d="M2 17v-6l3-7h14l3 7v6H2Zm0-6h20M6 14h2m8 0h2M4 17v3h3v-3m10 0v3h3v-3" />
                </svg>
                Servizio navetta
              </h2>
              <p>
                Possiamo organizzare il trasferimento con autisti di fiducia.
                Scrivimi data, orario e punto di arrivo per conoscere il prezzo.
              </p>
              <a href="https://wa.me/393427004354?text=Ciao%20Ania%2C%20vorrei%20informazioni%20sulla%20navetta.">
                Chiedi informazioni sulla navetta ↗
              </a>
            </section>
          </div>
        </div>
      </main>
      <footer>
        <div>
          <b>Hai bisogno di aiuto?</b>
          <br />
          Per i bagagli o altre richieste, contattami direttamente.
        </div>
        <a href="tel:+393427004354">342 700 4354</a>
        <a className="btn" href="https://wa.me/393427004354">
          Scrivimi su WhatsApp ↗
        </a>
        <Link href="/">Torna alla home</Link>
      </footer>
    </div>
  )
}
