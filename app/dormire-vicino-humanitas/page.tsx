import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import GuideAnchor from './GuideAnchor'
import './guide.css'
const TITLE =
  'Dormire vicino a Humanitas Rozzano – A 140 m | Casa Ania'
const DESCRIPTION =
  'Camere con bagno privato da 70 € a notte, a circa 2 minuti a piedi dalla palazzina 8 di Humanitas. Parcheggio pubblico gratuito a 150 m e transfer su richiesta.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/dormire-vicino-humanitas' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: 'it_IT',
    type: 'article',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

// Le FAQ visibili in pagina: lo stesso array alimenta il FAQ structured data,
// così schema e contenuto reale non possono divergere.
const faqs: { q: string; a: string[] }[] = [
  {
    q: 'Quanto dista Casa Ania da Humanitas?',
    a: [
      'Casa Ania si trova a circa 140 metri dalla palazzina 8 di Humanitas, circa due minuti a piedi.',
    ],
  },
  {
    q: 'Quanto tempo prima conviene prenotare?',
    a: [
      'Se conosci già le date di una visita, un intervento o un ricovero, ti consiglio di verificare la disponibilità appena possibile.',
      'Casa Ania ha solamente quattro camere, quindi in alcuni periodi possono riempirsi rapidamente.',
      "Se hai bisogno di una camera all'ultimo momento, scrivimi comunque: controllo subito la disponibilità.",
    ],
  },
  {
    q: "Posso arrivare in treno o in aereo senza noleggiare un'auto?",
    a: [
      'Sì. Puoi raggiungere Humanitas con i mezzi pubblici oppure chiedermi informazioni sul servizio transfer su richiesta da aeroporti, stazioni e terminal bus.',
    ],
  },
  {
    q: 'Casa Ania è accessibile in carrozzina?',
    a: [
      "L'ingresso è superabile con una rampa mobile e l'appartamento è raggiungibile con ascensore.",
      "Le camere sono accessibili; il bagno privato della camera Amelia è l'unica eccezione e non è accessibile in carrozzina.",
      'Se utilizzi una carrozzina, scrivimi prima della prenotazione così possiamo scegliere insieme la sistemazione più adatta.',
    ],
  },
  {
    q: 'Cerchi un B&B vicino a Humanitas Rozzano?',
    a: [
      'Casa Ania è un affittacamere senza colazione, in via Liguria 26 a Fizzonasco di Pieve Emanuele, proprio al confine con Rozzano.',
      'L’ingresso della palazzina 8 di Humanitas è a circa 140 metri, due minuti a piedi.',
    ],
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.join(' ') },
  })),
}

export default function DormireVicinoHumanitas() {
  return (
    <div className="aniaGuide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <GuideAnchor />
      <header>
        <Link href="/">← Indietro</Link>
        <b>
          Casa Ania<small>AFFITTACAMERE</small>
        </b>
        <a href="https://wa.me/393427004354">WhatsApp ↗</a>
      </header>
      <main>
        <article>
          <div>
            <h1>
              Dormire vicino
              <br />
              <span>a Humanitas</span>
            </h1>
            <div className="facts">
              <div>
                <b>140 metri</b>dalla palazzina 8
              </div>
              <div>
                <b>2 minuti</b>circa a piedi
              </div>
              <div>
                <b>da 70 €</b>a notte
              </div>
            </div>
            <p>
              Se vieni a Rozzano per una visita o per accompagnare un familiare,
              da Casa Ania puoi raggiungere la palazzina 8 di Humanitas a piedi
              e tornare in camera tra un appuntamento e l’altro.
            </p>
            <Link className="btn" href="/prenota">
              Chiedi disponibilità →
            </Link>
          </div>
          <figure>
            <Image
              alt="Vista dal balcone di Casa Ania verso Humanitas"
              fill
              priority
              sizes="(max-width:800px) 90vw,540px"
              src="/home-ania/7dba9696425ef9.webp"
            />
            <svg
              className="marker"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 560 420"
              aria-label="Ospedale Humanitas"
            >
              <defs>
                <filter
                  id="badgeShadow"
                  x="-20%"
                  y="-30%"
                  width="140%"
                  height="170%"
                >
                  <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3"
                    floodColor="#122c27"
                    floodOpacity=".22"
                  />
                </filter>
              </defs>
              <path d="M151 74V108" stroke="#006949" strokeWidth="1.25" />
              <rect
                x="66"
                y="18"
                width="170"
                height="57"
                rx="8"
                fill="white"
                fillOpacity=".95"
                filter="url(#badgeShadow)"
              />
              <g fill="#00664e" fontFamily="Times New Roman,serif">
                <text x="75" y="58" fontSize="32">
                  I
                </text>
                <text x="82" y="50" fontSize="31">
                  C
                </text>
                <text x="84" y="63" fontSize="31">
                  H
                </text>
                <g textAnchor="middle">
                  <text
                    x="169"
                    y="36"
                    fontFamily="Arial,sans-serif"
                    fontSize="10.7"
                    letterSpacing=".55"
                  >
                    OSPEDALE
                  </text>
                  <text
                    x="169"
                    y="54"
                    fontSize="19"
                    fontWeight="bold"
                    textLength="111"
                    lengthAdjust="spacingAndGlyphs"
                  >
                    HUMANITAS
                  </text>
                  <rect x="114" y="57" width="110" height="6.8" />
                  <text
                    x="169"
                    y="62.4"
                    fontFamily="Arial,sans-serif"
                    fontSize="5.8"
                    letterSpacing=".35"
                    fill="white"
                  >
                    ROZZANO · MILANO
                  </text>
                </g>
              </g>
            </svg>
          </figure>
        </article>
        <h2 id="camere">Le camere di Casa Ania</h2>
        <div className="rooms">
          <Link href="/camere/ambra">
            <Image
              alt=""
              width={540}
              height={350}
              sizes="(max-width:800px) 43vw,270px"
              src="/home-ania/fb91281a126654.webp"
            />
            <span>Ambra →</span>
            <div className="spec">
              1–3 ospiti
              <br />
              Bagno in camera
            </div>
            <b className="cost">da 80 € / notte</b>
          </Link>
          <Link href="/camere/lena">
            <Image
              alt=""
              width={540}
              height={350}
              sizes="(max-width:800px) 43vw,270px"
              src="/home-ania/a0a276e46a8467.webp"
            />
            <span>Lena →</span>
            <div className="spec">
              1–4 ospiti
              <br />
              Bagno privato esterno
            </div>
            <b className="cost">da 80 € / notte</b>
          </Link>
          <Link href="/camere/allegra">
            <Image
              alt=""
              width={540}
              height={350}
              sizes="(max-width:800px) 43vw,270px"
              src="/home-ania/027a47fbf0253f.webp"
            />
            <span>Allegra →</span>
            <div className="spec">
              1–3 ospiti
              <br />
              Bagno in camera
            </div>
            <b className="cost">da 80 € / notte</b>
          </Link>
          <Link href="/camere/singola">
            <Image
              alt=""
              width={540}
              height={350}
              sizes="(max-width:800px) 43vw,270px"
              src="/home-ania/ce4d63cbf78bc6.webp"
            />
            <span>Amelia →</span>
            <div className="spec">
              1–2 ospiti
              <br />
              Bagno in camera
            </div>
            <b className="cost">da 70 € / notte</b>
          </Link>
        </div>

        <div className="places">
          <div>
            <b>Casa Ania</b>
            <p>Via Liguria 26, Fizzonasco · Pieve Emanuele</p>
            <a href="https://maps.google.com/?q=Via+Liguria+26+Pieve+Emanuele+Milano">
              Apri Casa Ania su Maps ↗
            </a>
          </div>
          <div>
            <b>Humanitas</b>
            <p>Via Manzoni 56, Rozzano</p>
            <a href="https://maps.google.com/?q=Humanitas+Via+Manzoni+56+Rozzano">
              Apri l’ospedale su Maps ↗
            </a>
          </div>
        </div>
        <p className="note">
          Prima di partire, controlla la palazzina indicata sul foglio
          dell’appuntamento. I tempi a piedi cambiano in base all’ingresso.
        </p>
        <div className="life">
          <section>
            <h2>Se accompagni un familiare</h2>
            <p>
              Quando un familiare è ricoverato a Humanitas, può capitare di
              avere qualche ora libera tra una visita e l’altra. Puoi rientrare
              a Casa Ania per riposarti, fare una doccia o cambiarti e poi
              tornare in ospedale a piedi.
            </p>
            <p>
              Se arrivate in due e preferite letti separati, scrivimi prima di
              prenotare. Ti aiuterò a scegliere la camera più adatta.
            </p>
            <a href="#camere">Confronta le camere ↑</a>
          </section>
          <section>
            <h2>A Humanitas senza auto</h2>
            <p>
              Da Milano puoi prendere la metropolitana verde M2 fino a Piazza
              Abbiategrasso e proseguire con il bus 230 fino alla fermata Via
              Manzoni (Ospedale).
            </p>
            <p>
              Se arrivi in treno o in aereo e preferisci un trasferimento
              diretto, scrivimi da dove parti e a che ora arrivi. Ti farò sapere
              disponibilità e prezzo.
            </p>
            <a href="#via1">Vedi il percorso con i mezzi ↓</a>
          </section>
        </div>
        <div className="split">
          <div>
            <h2>Come arrivare</h2>
            <details id="via0">
              <summary>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-car text-green-700 md:text-[#007954] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
                  <circle cx="7" cy="17" r="2"></circle>
                  <path d="M9 17h6"></path>
                  <circle cx="17" cy="17" r="2"></circle>
                </svg>
                <span>In auto</span>
              </summary>
              <div className="copy">
                <p>
                  Humanitas si trova in <strong>Via Manzoni 56, Rozzano</strong>
                  .
                </p>
                <p>
                  Dalle principali autostrade si raggiunge attraverso la
                  Tangenziale Ovest; tra i percorsi di accesso indicati da
                  Humanitas c&#x27;è l&#x27;uscita{' '}
                  <strong>
                    Quinto de&#x27; Stampi / Via dei Missaglia (7 bis)
                  </strong>
                  , seguendo poi le indicazioni per l&#x27;ospedale.
                </p>
                <p>
                  Quando avrai confermato la prenotazione, potrai utilizzare
                  direttamente l&#x27;indirizzo di Casa Ania:
                </p>
                <p>
                  <strong>
                    Via Liguria 26, Fizzonasco – Pieve Emanuele (MI)
                  </strong>
                  .
                </p>
              </div>
            </details>
            <details id="via1">
              <summary>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-bus text-green-700 md:text-[#007954] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M8 6v6"></path>
                  <path d="M15 6v6"></path>
                  <path d="M2 12h19.6"></path>
                  <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"></path>
                  <circle cx="7" cy="18" r="2"></circle>
                  <path d="M9 18h5"></path>
                  <circle cx="16" cy="18" r="2"></circle>
                </svg>
                <span>Con i mezzi da Milano</span>
              </summary>
              <div className="copy">
                <p>Uno dei collegamenti più semplici è:</p>
                <p>
                  <strong>
                    Metropolitana M2 → Abbiategrasso → autobus 230 → fermata Via
                    Manzoni (Ospedale)
                  </strong>
                  .
                </p>
                <p>
                  La linea 230 collega il capolinea della M2 di Piazza
                  Abbiategrasso con Humanitas.
                </p>
                <p>
                  Dal centro di Milano è possibile utilizzare anche il{' '}
                  <strong>tram 15</strong> fino a Rozzano; dalla zona Via
                  Grandi/Via Buozzi restano circa{' '}
                  <strong>15 minuti a piedi</strong> per raggiungere
                  l&#x27;ospedale.
                </p>
                <p>
                  Per arrivare direttamente davanti all&#x27;ospedale, quindi,
                  la combinazione M2 + 230 è generalmente più pratica.
                </p>
              </div>
            </details>
            <details id="via2">
              <summary>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-train-front text-green-700 md:text-[#007954] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"></path>
                  <path d="m9 15-1-1"></path>
                  <path d="m15 15 1-1"></path>
                  <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"></path>
                  <path d="m8 19-2 3"></path>
                  <path d="m16 19 2 3"></path>
                </svg>
                <span>In treno</span>
              </summary>
              <div className="copy">
                <p>
                  Se arrivi a <strong>Milano Centrale</strong> o{' '}
                  <strong>Milano Rogoredo</strong>, puoi proseguire verso
                  Humanitas con i mezzi pubblici, in taxi oppure chiedermi
                  informazioni sul servizio transfer.
                </p>
                <p>
                  Per chi viaggia con valigie, arriva molto presto o molto
                  tardi, oppure preferisce evitare diversi cambi, posso
                  organizzare il trasferimento con uno dei nostri autisti di
                  fiducia.
                </p>
              </div>
            </details>
            <details id="via3">
              <summary>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-plane text-green-700 md:text-[#007954] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path>
                </svg>
                <span>In aereo</span>
              </summary>
              <div className="copy">
                <p>
                  Casa Ania può organizzare su richiesta il trasferimento da:
                </p>
                <p>
                  <strong>
                    Milano Linate, Milano Malpensa e Orio al Serio
                  </strong>
                  .
                </p>
                <p>
                  Per conoscere disponibilità e prezzo, scrivimi su WhatsApp
                  indicando aeroporto, data e orario di arrivo.
                </p>
                <p>
                  Se puoi, contattami con{' '}
                  <strong>qualche giorno di anticipo</strong>: è più facile
                  organizzare il servizio e garantirti la disponibilità
                  dell&#x27;autista.
                </p>
              </div>
            </details>
            <details id="via4">
              <summary>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-bus text-green-700 md:text-[#007954] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M8 6v6"></path>
                  <path d="M15 6v6"></path>
                  <path d="M2 12h19.6"></path>
                  <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"></path>
                  <circle cx="7" cy="18" r="2"></circle>
                  <path d="M9 18h5"></path>
                  <circle cx="16" cy="18" r="2"></circle>
                </svg>
                <span>In autobus</span>
              </summary>
              <div className="copy">
                <p>
                  Se il tuo viaggio termina ai terminal di{' '}
                  <strong>San Donato</strong> o <strong>Lampugnano</strong>,
                  puoi chiedermi anche in questo caso informazioni sul transfer
                  fino a Casa Ania.
                </p>
              </div>
            </details>
            <p>
              <a href="https://wa.me/393427004354?text=Ciao%20Ania%2C%20vorrei%20informazioni%20sulla%20navetta.">
                Chiedi informazioni sulla navetta ↗
              </a>
            </p>
          </div>
          <div>
            <h2>Il soggiorno</h2>
            <details id="info4">
              <summary>
                <span>Dove parcheggiare</span>
              </summary>
              <div className="copy">
                <p>
                  Humanitas dispone di diversi parcheggi a pagamento per
                  pazienti e familiari.
                </p>
                <p>
                  Le tariffe possono cambiare nel tempo, quindi per gli
                  aggiornamenti è sempre meglio consultare Humanitas.
                </p>
                <p>
                  Se preferisci lasciare l&#x27;auto gratuitamente, a circa{' '}
                  <strong>150 metri</strong> da Casa Ania ci sono{' '}
                  <strong>due aree di sosta pubblica gratuita</strong>, una su
                  ciascun lato della strada.
                </p>
                <p>
                  Sono parcheggi pubblici non custoditi e i posti non sono
                  riservabili.
                </p>
                <p>
                  Anche nelle strade residenziali della zona sono presenti altri
                  posti auto gratuiti.
                </p>
              </div>
            </details>
            <details id="info2">
              <summary>
                <span>Tariffe per notte</span>
              </summary>
              <div className="copy">
                <p>
                  I prezzi sono chiari e dipendono dalla camera e dal numero di
                  persone:
                </p>
                <ul>
                  <li>
                    • Amelia per una persona: <strong>70 €</strong> a notte
                  </li>
                  <li>
                    • Amelia per due persone: <strong>75 €</strong> a notte
                  </li>
                  <li>
                    • Camera matrimoniale: <strong>80 €</strong> a notte
                  </li>
                  <li>
                    • 3 persone: <strong>90 €</strong> a notte
                  </li>
                  <li>
                    • 4 persone: <strong>100 €</strong> a notte
                  </li>
                </ul>
                <p>
                  La prenotazione avviene direttamente con Casa Ania, senza
                  commissioni di portali esterni.
                </p>
              </div>
            </details>
            <details id="info5">
              <summary>
                <span>Cosa trovi a Casa Ania</span>
              </summary>
              <div className="copy">
                <p>
                  Casa Ania è un affittacamere con quattro camere.
                  L&#x27;ambiente è semplice, tranquillo e pensato soprattutto
                  per chi ha bisogno di avere Humanitas molto vicino.
                </p>
                <p>In camera trovi:</p>
                <ul>
                  <li>• aria condizionata e riscaldamento</li>
                  <li>• Wi-Fi gratuito</li>
                  <li>• TV</li>
                  <li>• piccolo frigorifero</li>
                  <li>• biancheria e asciugamani</li>
                  <li>• phon</li>
                </ul>
                <p>
                  A disposizione degli ospiti ci sono inoltre un forno a
                  microonde e una macchina del caffè.
                </p>
                <p>Preferisco essere chiara anche su ciò che non c&#x27;è:</p>
                <p>
                  <strong>non c&#x27;è una cucina</strong> a disposizione degli
                  ospiti, <strong>non serviamo la colazione</strong> e{' '}
                  <strong>non c&#x27;è una lavatrice</strong> utilizzabile dagli
                  ospiti.
                </p>
                <p>
                  Per soggiorni di più notti, lenzuola e asciugamani vengono
                  cambiati <strong>ogni quattro notti</strong>, insieme alla
                  pulizia completa della camera.
                </p>
              </div>
            </details>
            <details id="accessibilita">
              <summary>
                <span>Se utilizzi una carrozzina</span>
              </summary>
              <div className="copy">
                <p>
                  L&#x27;ingresso del palazzo presenta alcuni gradini che
                  possono essere superati utilizzando una{' '}
                  <strong>rampa mobile</strong>.
                </p>
                <p>
                  La rampa non è motorizzata e serve quindi una persona che
                  aiuti a spingere la carrozzina.
                </p>
                <p>
                  Se mi comunichi l&#x27;orario di arrivo{' '}
                  <strong>il giorno precedente</strong>, posso organizzarmi per
                  assisterti all&#x27;ingresso.
                </p>
                <p>
                  L&#x27;appartamento si trova al quarto piano ed è
                  raggiungibile con l&#x27;ascensore. All&#x27;interno, la
                  carrozzina può muoversi nel corridoio e nelle camere.
                </p>
                <p>
                  C&#x27;è però un&#x27;importante eccezione: la camera Amelia è
                  accessibile, ma{' '}
                  <strong>
                    il suo bagno privato non è accessibile in carrozzina
                  </strong>
                  .
                </p>
                <p>
                  Se hai esigenze particolari di mobilità, scrivimi prima di
                  prenotare: posso aiutarti a capire quale camera è più adatta.
                </p>
              </div>
            </details>
            <details id="info7">
              <summary>
                <span>Check-in e check-out</span>
              </summary>
              <div className="copy">
                <p>
                  <strong>Check-in dalle 15:00 alle 20:00.</strong>{' '}
                  L&#x27;orario di check-in è dalle 15:00 e quello di check-out
                  è alle 10:00. Entrambi gli orari sono flessibili, su richiesta
                  e in base alla disponibilità.
                </p>
                <p>
                  <strong>Arrivo dopo le 20:00?</strong>
                </p>
                <p>
                  Nessun problema, avvisaci in anticipo e ci organizziamo per
                  accoglierti.
                </p>
              </div>
            </details>
          </div>
        </div>
        <div className="faq">
          <h2>Domande frequenti</h2>
          {faqs.map(({ q, a }, i) => (
            <details key={q} id={'faq' + i}>
              <summary>
                <span>{q}</span>
              </summary>
              <div className="copy">
                {a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </main>
      <footer>
        <Link href="/recensioni">Leggi le recensioni →</Link>
        <a href="tel:+393427004354">342 700 4354</a>
        <a href="https://wa.me/393427004354">WhatsApp ↗</a>
        <Link className="btn" href="/prenota">
          Chiedi disponibilità →
        </Link>
      </footer>
    </div>
  )
}
