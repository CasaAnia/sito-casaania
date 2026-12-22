import Link from 'next/link'
import Image from 'next/image'
import Logo from './components/Logo'
import Reveal from './components/Reveal'
import RecensioniSlider from './components/RecensioniSlider'
import BannerCarosello from './components/BannerCarosello'
import FotoCaroselloMac from './components/FotoCaroselloMac'
import ParallaxController from './components/ParallaxController'
import WhatsAppFab from './components/WhatsAppFab'
import { MapPin, MessageCircle, Footprints, Car, Bus, Accessibility, Clock, Phone } from 'lucide-react'

const PHONE = '3427004354'
const WA_LINK = `https://wa.me/39${PHONE}`
// Stesso meccanismo dei messaggi precompilati di PrenotaClient: WA_LINK + ?text= + encodeURIComponent
const WA_CHECKIN_LINK = `${WA_LINK}?text=${encodeURIComponent('Ciao Ania! Ho una prenotazione a Casa Ania e penso di arrivare dopo le 20:00. Possiamo organizzarci per il check-in? Grazie!')}`
const TEL_LINK = `tel:+39${PHONE}`

const showsFullRoomPhoto = (name: string) => ['Allegra', 'Ambra', 'Amelia', 'Lena'].includes(name)

const rooms = [
  {
    name: 'Ambra',
    desc: 'Camera matrimoniale luminosa e raccolta, dai toni caldi, pensata per un soggiorno tranquillo e confortevole.',
    prices: [
      { label: '1–2 persone', amount: 80 },
      { label: '3 persone (letto aggiuntivo)', amount: 90 },
    ],
    img: '/camere/ritocchi-20261215/ambra/foto1.jpg',
    href: '/camere/ambra',
    roomId: '6a8870ce-be2b-41d9-971e-5c833a85eb4a',
  },
  {
    name: 'Allegra',
    desc: 'Camera matrimoniale con bagno in camera e balconcino tutto per sé. Comoda, luminosa, con quel tocco di spazio in più che fa la differenza.',
    prices: [
      { label: '1–2 persone', amount: 80 },
      { label: '3 persone (letto aggiuntivo)', amount: 90 },
    ],
    img: '/camere/ritocchi-20261215/allegra/foto1.jpg',
    href: '/camere/allegra',
    roomId: 'bfe8414c-97de-4aae-96c0-c6b0225d1a05',
  },
  {
    name: 'Lena',
    desc: 'La nostra camera più spaziosa, con bagno privato esterno. Ideale anche per famiglie o piccoli gruppi, fino a 4 ospiti.',
    prices: [
      { label: '1–2 persone', amount: 80 },
      { label: '3 persone', amount: 90 },
      { label: '4 persone (letto aggiuntivo)', amount: 100 },
    ],
    img: '/camere/ritocchi-20261215/lena/foto13.jpg',
    badge: 'Bagno privato esterno',
    href: '/camere/lena',
    roomId: '19ae4611-c0a4-42ae-8530-210f9a948e9e',
  },
  {
    name: 'Amelia',
    desc: 'Camera singola accogliente e funzionale, ideale per chi viaggia da solo, con possibilità di aggiungere un secondo letto.',
    prices: [
      { label: '1 persona', amount: 70 },
      { label: '2 persone (letto aggiuntivo)', amount: 75 },
    ],
    img: '/camere/ritocchi-20261215/singola/amelia-home-b.jpg',
    href: '/camere/singola',
    roomId: 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1',
  },
]

const testimonials = [
  {
    name: 'Francesca F.',
    rating: 5,
    text: "Ottima struttura, vicino all'ospedale Humanitas. Struttura pulitissima, accogliente e proprietaria gentilissima e disponibile. Consigliatissimo.",
  },
  {
    name: 'Antonio C.',
    rating: 5,
    text: 'Ottima posizione, ho alloggiato per un lungo periodo e sono stato benissimo. Stanza pulita e confortevole. La signora Ania gentilissima.',
  },
  {
    name: 'Giovanna R.',
    rating: 5,
    text: 'Stanze perfette, pulitissime, ottimo rapporto qualità prezzo. La signora Ania gentilissima e disponibile.',
  },
  {
    name: 'Lina L.',
    rating: 5,
    text: 'Ho soggiornato diverse volte e mi son trovata sempre bene. Le camere sono spaziose, pulite, comode e confortevoli... il terrazzo è grazioso, con vista panoramica.',
  },
]

const mobileTestimonials = [
  ...testimonials,
  {
    name: 'Caterina L.',
    rating: 5,
    text: 'Disponibilità eccezionale, camere eccellenti, pulite e accoglienti. Ania persona eccezionale, disponibilissima, ci ha aiutati tantissimo nel momento di bisogno.',
  },
  {
    name: 'Irena S.',
    rating: 5,
    text: 'Bellissimo posto, ambiente pulito e profumato, ottima accoglienza da parte della gentilissima proprietaria Ania.',
  },
]

const faqs = [
  {
    q: 'Cerchi un B&B vicino a Humanitas?',
    a: "Casa Ania è un affittacamere a 140 metri dall'ospedale Humanitas di Rozzano, a circa 2 minuti a piedi. Offriamo solo il pernottamento.",
  },
  {
    q: "Quanto dista Casa Ania dall'ospedale Humanitas?",
    a: "Casa Ania si trova a 140 metri dall'ingresso della palazzina 8 dell'ospedale Humanitas di Rozzano: circa 2 minuti a piedi.",
  },
  {
    q: "C'è un parcheggio vicino a Casa Ania?",
    a: "Sì. A circa 150 metri ci sono due piazzole di sosta gratuite, su entrambi i lati della strada. In alternativa c'è il parcheggio a pagamento di Humanitas, custodito 24 ore su 24.",
  },
  {
    q: "Come arrivo a Casa Ania dall'aeroporto?",
    a: "Offriamo un servizio navetta su richiesta da Malpensa, Linate e Orio al Serio, oltre che dalle stazioni di Milano Centrale e Rogoredo e dalle autostazioni di San Donato e Lampugnano. Scrivici su WhatsApp con data e orario e ti confermiamo subito prezzo e disponibilità.",
  },
  {
    q: 'Posso tornare in camera a riposare tra una visita e l’altra?',
    a: "Certo. Con l'ospedale a 2 minuti a piedi, molti nostri ospiti tornano in camera durante la giornata: è uno dei motivi per cui le famiglie ci scelgono.",
  },
  {
    q: 'Casa Ania è a Rozzano o a Pieve Emanuele?',
    a: "L'indirizzo è Via Liguria 26, Fizzonasco di Pieve Emanuele, esattamente al confine con Rozzano: l'ospedale Humanitas, che si trova a Rozzano, è a soli 140 metri.",
  },
]

export const metadata = {
  title: 'Casa Ania – Affittacamere a 140 m da Humanitas Rozzano',
  description:
    "Casa Ania è un affittacamere a 140 metri dall'Ospedale Humanitas di Rozzano. Camere accoglienti, parcheggio gratuito e servizio transfer su richiesta.",
  alternates: { canonical: '/' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function Home() {
  return (
    <main className="min-h-screen text-[#3a3a35]" style={{backgroundColor: '#f9f6f1', fontFamily: 'var(--font-instrument), Arial, sans-serif'}}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ParallaxController />

      {/* HEADER */}
      <header className="bg-white sticky top-0 z-50" style={{boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
        {/* Header mobile: invariato */}
        <div className="md:hidden max-w-4xl mx-auto px-5 sm:px-4 py-4 flex items-center justify-between home-mobile-booking-bar">
          <Logo header taglineMobileHome />
          <Link href="/prenota"
            className="home-mobile-booking home-mobile-booking--header uppercase">
            Chiedi disponibilità
          </Link>
        </div>
        {/* Header desktop: logo · navigazione leggera · WhatsApp */}
        <div className="hidden md:flex max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 py-6 items-center justify-between gap-8">
          <Link href="/" aria-label="Casa Ania — torna all'inizio">
            <Logo taglineMobileHome accent />
          </Link>
          <nav aria-label="Navigazione principale" className="hm-serif flex items-center gap-9 text-[17px] uppercase tracking-[0.04em] text-[#1f3d2f]">
            <a href="#camere" className="transition-colors duration-150 hover:text-green-700 py-2">Camere</a>
            <Link href="/recensioni" className="transition-colors duration-150 hover:text-green-700 py-2">Recensioni</Link>
            <a href="#dove-siamo" className="transition-colors duration-150 hover:text-green-700 py-2">Dove siamo</a>
            <Link href="/info" className="transition-colors duration-150 hover:text-green-700 py-2">Info utili</Link>
          </nav>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] transition active:scale-[0.97] text-white font-semibold px-5 py-2.5 rounded-full text-sm whitespace-nowrap">
            <MessageCircle size={17} strokeWidth={2} aria-hidden="true" /> Scrivi ad Ania
          </a>
        </div>
      </header>

      {/* HERO MOBILE (carosello foto + testo sovrapposto): invariato, solo sotto md */}
      <BannerCarosello />

      {/* HERO DESKTOP: composizione editoriale a due colonne — testo su crema
          a sinistra, fotografia reale a destra, benefit in coda alla hero. */}
      <section className="hidden md:block">
        <div className="max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 pt-24 pb-9 hero-in">
          {/* Testo ~40% · fotografia ~60%: la foto è la presenza principale */}
          <div className="grid grid-cols-[2fr_3fr] gap-12 lg:gap-14 items-center">
            <div className="pt-[72px]">
              <div className="home-m">
                <p className="hm-lab" style={{ marginBottom: '14px', fontSize: '17px' }}>Casa Ania · Rozzano</p>
                <h1 className="hm-serif" style={{ fontSize: '54px', lineHeight: 1.05, letterSpacing: '-0.04em', color: '#1f3d2f', margin: 0 }}>
                  Vicino a chi ami
                  <span className="block mt-2" style={{ color: '#007954' }}>Come a casa</span>
                </h1>
                <p className="mt-6 max-w-[46ch]" style={{ fontSize: '20px', lineHeight: 1.4, color: '#2f2f2a' }}>
                  Una casa accogliente e tranquilla dove sentirti vicino a chi ami, proprio quando ne hai più bisogno.
                </p>
              </div>
              <div className="mt-32">
                <Link href="/prenota"
                  style={{ backgroundColor: '#ffffff', borderColor: '#007954', color: '#007954' }}
                  className="home-desktop-hero-booking h-[50px]">
                  CHIEDI DISPONIBILITÀ
                </Link>
                <p className="home-m flex items-center gap-[12px] mt-[18px]" style={{ fontSize: '16px', color: '#3a3a35' }}>
                  oppure chiama
                  <a href={TEL_LINK} className="hm-serif inline-flex items-center gap-[10px]" style={{ fontSize: '28px', letterSpacing: '-0.02em', color: '#007954', WebkitTextStroke: '0.7px #007954' }}>
                    <Phone size={22} strokeWidth={2} aria-hidden="true" /> 342 700 4354
                  </a>
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
              <FotoCaroselloMac />
            </div>
          </div>
          {/* Punto forte: «140 metri» da solo, grande; sotto le tre comodità (link) */}
          <div className="mt-12 pt-8 border-t text-center" style={{ borderColor: '#e7e2d6' }}>
            <p className="italic text-[50px] leading-[1.1]" style={{ fontFamily: 'Georgia, serif', color: '#b3261e', fontWeight: 600 }}>
              140 metri da Humanitas
            </p>
            <p className="inline-flex items-center gap-2 mt-2 text-[20px]" style={{ color: '#df1515' }}>
              <MapPin size={20} strokeWidth={2} aria-hidden="true" /> un percorso pedonale comodo e diretto
            </p>
            <div className="mt-20 grid grid-cols-3 gap-6">
              {[
                { Icon: Car, label: 'Parcheggio gratuito', href: '#dove-siamo' },
                { Icon: Bus, label: 'Navetta su richiesta', href: '#navetta-card' },
                { Icon: Accessibility, label: 'Ascensore e accesso senza barriere', href: '#accessibilita-card' },
              ].map(({ Icon, label, href }) => (
                <a key={label} href={href} className="flex items-center justify-center gap-3 text-[#3a3a35]">
                  <span className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#e8f0ea' }}>
                    <Icon size={19} strokeWidth={2} style={{ color: '#007954' }} aria-hidden="true" />
                  </span>
                  <span className="text-[15px] font-semibold leading-snug underline underline-offset-4" style={{ textDecorationColor: 'rgba(0,121,84,0.5)' }}>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RECENSIONI MOBILE (versione «D») */}
      <section className="md:hidden home-m" style={{ padding: '38px 0 30px' }}>
        <div className="px-[18px]">
          <p className="hm-lab">Le recensioni</p>
          <p className="hm-p">
            <span style={{ color: '#2d6a4f', letterSpacing: '2px' }}>★★★★★</span> <b>5,0 su Google</b>
          </p>
        </div>
        <div className="scrollbar-none flex gap-[10px] overflow-x-auto snap-x snap-mandatory pt-1 pb-2 px-[18px]" style={{ scrollPaddingLeft: '18px' }}>
          {mobileTestimonials.map((t) => (
            <figure key={t.name} className="m-0 shrink-0 snap-start w-[82%] rounded-[14px] bg-white p-4 text-[15.5px]" style={{ color: '#3a3a35' }}>
              <blockquote className="m-0">«{t.text}»</blockquote>
              <figcaption className="mt-2 text-[14px] font-bold" style={{ color: '#2f2f2a' }}>{t.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="px-[18px] text-[15px]">
          <p className="hm-p">
            <a className="hm-link" href="https://maps.google.com/?cid=12687762198889638693" target="_blank" rel="noopener noreferrer">
              Leggi tutte le recensioni su Google
            </a>
            <br />
            <Link className="hm-link" href="/recensioni">
              Recensioni anche su TripAdvisor →
            </Link>
          </p>
        </div>
      </section>

      {/* LA CASA MOBILE (versione «D») */}
      <section className="md:hidden home-m px-[18px] pb-[30px]">
        {/* FOTO CASA: qui andrà la foto dell'ingresso/facciata, formato 16:10 a tutta larghezza */}
        <p className="hm-lab">La casa</p>
        <h2 className="font-display text-center italic font-bold" style={{ color: "#2d6a4f", fontSize: "23px", lineHeight: 1.15, margin: "0 0 8px" }}>Non un albergo. Una casa.</h2>
        <p className="hm-lead" style={{ paddingLeft: '12px', borderLeft: '3px solid #b07a52' }}>
          Qui trovi la tranquillità di un ambiente curato, la libertà di sentirti a tuo agio e soprattutto una persona su cui poter contare.
        </p>
        <p className="hm-p">
          Perché quando sei lontano da casa per stare vicino a chi ami, anche le piccole attenzioni fanno la differenza.
        </p>
      </section>

      {/* LE CAMERE MOBILE (versione «D») */}
      <section className="md:hidden home-m" style={{ padding: '6px 18px 36px' }}>
        <p className="hm-lab">Le camere</p>
        <h2 className="hm-h2">Le nostre camere</h2>
        <p className="hm-lead">Quattro camere, ognuna diversa. Scegli quella più adatta al tuo soggiorno.</p>
        <div className="grid gap-[18px] mt-3">
          {rooms.map((room) => (
            <div key={room.name} className="overflow-hidden rounded-2xl bg-white" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <Link href={room.href} className="relative block aspect-[4/3] bg-gray-100">
                <Image src={room.img} alt={room.name} fill sizes="100vw" className="object-cover" />
              </Link>
              <div className="px-[14px] pt-[14px] pb-4">
                <h3 className="hm-serif flex items-center justify-between" style={{ fontSize: '21px', letterSpacing: '-0.03em', color: '#2d6a4f', margin: '0 0 4px' }}>
                  {room.name}
                  {room.badge && (
                    <span className="ml-2 shrink-0 rounded-full px-[9px] py-[3px] text-[12px] font-bold" style={{ background: '#e4efe6', color: '#2d6a4f', fontFamily: 'var(--font-instrument), Arial, sans-serif', letterSpacing: 0 }}>
                      {room.badge}
                    </span>
                  )}
                </h3>
                <p className="hm-p" style={{ fontSize: '16px' }}>{room.desc}</p>
                <p className="hm-p">
                  <Link className="hm-link" href={room.href}>Dettagli camera →</Link>
                </p>
                <div>
                  {room.prices.map((p, j) => (
                    <div key={j} className="flex items-baseline justify-between gap-2 py-[7px] text-[14px]" style={{ borderTop: j === 0 ? 0 : '1px solid #e7e2d6', color: '#3a3a35' }}>
                      <span className="min-w-0">{p.label}</span>
                      <b className="shrink-0 whitespace-nowrap text-[17px] font-bold tabular-nums" style={{ color: '#2d6a4f' }}>
                        €{p.amount} <span className="text-[12px] font-normal" style={{ color: '#7a6a58' }}>/ notte</span>
                      </b>
                    </div>
                  ))}
                </div>
                <div className="mt-[14px] text-center">
                  <Link href={`/prenota?room=${room.roomId}`} className="home-mobile-booking">
                    VERIFICA DISPONIBILITÀ
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FASCIA VERDE MOBILE (versione «D») */}
      <section className="md:hidden home-m" style={{ background: '#1f3d2f', padding: '68px 18px' }}>
        <p className="hm-serif text-center text-white" style={{ fontSize: '21px', lineHeight: 1.25, letterSpacing: '-0.03em', margin: 0 }}>
          Quando desideri stare vicino a chi ami nei momenti difficili.
        </p>
      </section>

      {/* CAMERE DESKTOP: subito dopo hero e benefit — il visitatore vede
          subito cosa può prenotare. Griglia editoriale con le 4 camere reali. */}
      {/* BLOCCO EMOZIONALE (solo desktop): grafica del telefono */}
      <section className="hidden md:block home-m">
        <div className="max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 pt-[134px] pb-28 grid grid-cols-[2fr_3fr] gap-12 lg:gap-14 items-start">
          <div>
            <p className="hm-lab" style={{ fontSize: '19px', marginBottom: '8px' }}>La casa</p>
            <h2 className="font-display italic font-bold text-[40px] leading-[1.12]" style={{ color: '#007954' }}>
              Non un albergo. Una casa.
            </h2>
          </div>
          <div className="max-w-[680px]">
            <p className="hm-lead" style={{ fontSize: '22px', paddingLeft: '16px', borderLeft: '3px solid #b07a52', marginBottom: '16px' }}>
              Qui trovi la tranquillità di un ambiente curato, la libertà di sentirti a tuo agio e soprattutto una persona su cui poter contare.
            </p>
            <p className="hm-p" style={{ fontSize: '18px' }}>
              Perché quando sei lontano da casa per stare vicino a chi ami, anche le piccole attenzioni fanno la differenza.
            </p>
          </div>
        </div>
      </section>

      <section id="camere" className="hidden md:block">
        <div className="max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 pt-[60px] pb-28">
          <div className="mb-9 home-m">
            <p className="hm-lab" style={{ fontSize: '19px', marginBottom: '8px' }}>Le camere</p>
            <h2 className="hm-h2" style={{ fontSize: '42px' }}>Le nostre camere</h2>
            <p className="hm-lead" style={{ fontSize: '22px' }}>
              Quattro camere, ognuna diversa. Scegli quella più adatta al tuo soggiorno.
            </p>
          </div>
          <Reveal>
            <div className="grid grid-cols-4 gap-x-8">
              {rooms.map((room) => (
                <div key={room.name} className="grid min-w-0 home-m rounded-2xl bg-white overflow-hidden pb-4" style={{ gridRow: "span 6", gridTemplateRows: "subgrid", boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                  {/* 6/5 invece di 4/3: foto più alte e con più presenza,
                      senza appesantire le card (le foto native sono 4/3) */}
                  <Link href={room.href} className={`group relative block overflow-hidden bg-gray-100 ${showsFullRoomPhoto(room.name) ? 'aspect-[4/3]' : 'aspect-[6/5]'}`}>
                    <Image
                      // La foto verticale di Amelia nel riquadro orizzontale
                      // subirebbe un crop estremo: qui si usa la sua foto
                      // orizzontale reale, già in uso nel carosello mobile.
                      src={room.img}
                      alt={room.name}
                      fill
                      sizes="(min-width: 768px) 300px, 100vw"
                      style={showsFullRoomPhoto(room.name) ? { borderRadius: 'inherit' } : undefined}
                      className={showsFullRoomPhoto(room.name) ? 'object-contain' : "object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"}
                    />
                  </Link>
                  <div className="flex items-start justify-between gap-2 mt-4 mb-2 px-4">
                    <h3 className="hm-serif" style={{ fontSize: '24px', letterSpacing: '-0.03em', color: '#007954' }}>{room.name}</h3>
                    {room.badge && (
                      <span className="text-[11px] bg-green-100 text-[#007954] px-2 py-0.5 rounded-full font-semibold shrink-0 mt-1">{room.badge}</span>
                    )}
                  </div>
                  <div className="px-4">
                    <p className="text-[15px] leading-[1.5] text-[#3a3a35] mb-0.5">{room.desc}</p>
                    <Link href={room.href} className="inline-block w-fit py-0.5 text-[14px] font-medium text-[#007954] underline underline-offset-2">
                      Dettagli camera <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                  <div className="home-room-rate-box mt-[18px] grid px-4" style={{ gridRow: "span 3", gridTemplateRows: "subgrid" }}>
                    {room.prices.map((p, j) => (
                      <div key={j} className="flex items-start justify-between gap-2 py-2">
                        <p className="min-w-0 text-[13px] leading-tight text-ink">{p.label}</p>
                        <p className="shrink-0 whitespace-nowrap text-[17px] font-[650] leading-tight tabular-nums text-[#007954]">€{p.amount} <span className="text-xs font-normal text-clay">/ notte</span></p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="text-center mt-12">
            <Link href="/prenota"
              className="home-desktop-rooms-booking">
              VERIFICA DISPONIBILITÀ
            </Link>
          </div>
        </div>
      </section>

      {/* FASCIA DI STACCO (solo desktop): non fa parte della sezione «La casa» */}
      <section className="hidden md:block home-m">
        <div style={{ background: '#007954', padding: '68px 32px' }}>
          <p className="hm-serif text-center text-white" style={{ fontSize: '30px', lineHeight: 1.25, letterSpacing: '-0.03em', margin: 0 }}>
            Quando desideri stare vicino a chi ami nei momenti difficili.
          </p>
        </div>
      </section>

      {/* SERVIZI (solo desktop): fascia orizzontale con i servizi reali del
          sito; sotto md restano le sezioni verticali originali. Arriva dopo
          camere e blocco emozionale: prima il visitatore vede cosa prenotare. */}
      <section className="hidden md:block bg-white home-m">
        <div className="max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 py-28">
          <p className="hm-lab" style={{ fontSize: '19px', marginBottom: '8px' }}>Tutto compreso</p>
          <h2 className="hm-h2" style={{ fontSize: '42px', marginBottom: '44px' }}>I nostri servizi</h2>
          <div className="grid grid-cols-5 gap-10">
            <div className="flex flex-col items-start gap-3">
              <Clock size={22} strokeWidth={1.8} className="text-[#007954]" aria-hidden="true" />
              <h3 className="hm-serif" style={{ fontSize: '21px', letterSpacing: '-0.03em', color: '#007954' }}>Check-in flessibile</h3>
              <p className="text-[14px] leading-[1.6] text-[#3a3a35]">
                <strong style={{ fontWeight: 700 }}>Check-in dalle 15:00 alle 20:00.</strong>{' '}L&apos;orario di check-in è dalle 15:00 e quello di check-out è alle 10:00. Entrambi gli orari sono flessibili, su richiesta e in base alla disponibilità.
              </p>
              <a href={WA_CHECKIN_LINK} target="_blank" rel="noopener noreferrer"
                className="group mt-auto text-[14px] font-semibold text-[#007954] inline-flex items-center gap-1">
                Arrivo dopo le 20:00? <span className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:translate-x-1">→</span>
              </a>
            </div>
            <div id="navetta-card" className="flex flex-col items-start gap-3 scroll-mt-[140px]">
              <Bus size={22} strokeWidth={1.8} className="text-[#007954]" aria-hidden="true" />
              <h3 className="hm-serif" style={{ fontSize: '21px', letterSpacing: '-0.03em', color: '#007954' }}>Servizio navetta</h3>
              <p className="text-[14px] leading-[1.6] text-[#3a3a35]">
                Veniamo a prenderti noi — da tutti gli aeroporti di Milano, da Centrale, Rogoredo e dai terminal bus. Autisti di fiducia, prezzo in base alla tratta. Scrivici su WhatsApp con data e orario: rispondiamo subito.
              </p>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                className="group mt-auto text-[14px] font-semibold text-[#007954] inline-flex items-center gap-1">
                Scrivici su WhatsApp <span className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:translate-x-1">→</span>
              </a>
            </div>
            <div id="accessibilita-card" className="flex flex-col items-start gap-3 scroll-mt-[140px]">
              <Accessibility size={22} strokeWidth={1.8} className="text-[#007954]" aria-hidden="true" />
              <h3 className="hm-serif" style={{ fontSize: '21px', letterSpacing: '-0.03em', color: '#007954' }}>Accessibilità</h3>
              <p className="text-[14px] leading-[1.6] text-[#3a3a35]">
                Casa Ania dispone di <strong style={{ fontWeight: 700 }}>rampa di accesso</strong>{' '}e <strong style={{ fontWeight: 700 }}>ascensore</strong>. La carrozzina può accedere alle camere e ai relativi bagni, <strong style={{ fontWeight: 700 }}>ad eccezione del bagno privato della camera Amelia</strong>. Se hai esigenze specifiche di mobilità, scrivici prima del soggiorno: ti aiutiamo a scegliere la camera più adatta.
              </p>
              <Link href="/dormire-vicino-humanitas#accessibilita"
                className="group mt-auto text-[14px] font-semibold text-[#007954] inline-flex items-center gap-1">
                Tutti i dettagli <span className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:translate-x-1">→</span>
              </Link>
            </div>
            <div className="flex flex-col items-start gap-3">
              <Footprints size={22} strokeWidth={1.8} className="text-[#007954]" aria-hidden="true" />
              <h3 className="hm-serif" style={{ fontSize: '21px', letterSpacing: '-0.03em', color: '#007954' }}>Due passi da Humanitas</h3>
              <p className="text-[14px] leading-[1.6] text-[#3a3a35]">
                Casa Ania si trova a soli <strong style={{ fontWeight: 700 }}>140 metri</strong>{' '}dalla palazzina 8 di Humanitas. In circa <strong style={{ fontWeight: 700 }}>2 minuti a piedi</strong>{' '}raggiungi l&apos;ingresso, senza bisogno di auto, taxi o mezzi pubblici.
              </p>
              <a href="#dove-siamo"
                className="group mt-auto text-[14px] font-semibold text-[#007954] inline-flex items-center gap-1">
                Dove siamo <span className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:translate-x-1">→</span>
              </a>
            </div>
            <div className="flex flex-col items-start gap-3">
              <MessageCircle size={22} strokeWidth={1.8} className="text-[#007954]" aria-hidden="true" />
              <h3 className="hm-serif" style={{ fontSize: '21px', letterSpacing: '-0.03em', color: '#007954' }}>Assistenza WhatsApp</h3>
              <p className="text-[14px] leading-[1.6] text-[#3a3a35]">
                Scrivici su WhatsApp: rispondiamo subito. Oppure chiamaci al{' '}
                <a href={TEL_LINK} className="font-semibold text-[#007954] whitespace-nowrap">342 700 4354</a>.
              </p>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                className="group mt-auto text-[14px] font-semibold text-[#007954] inline-flex items-center gap-1">
                Scrivi ad Ania <span className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RECENSIONI DESKTOP: orizzontale e ariosa, separatori sottili */}
      <section className="hidden md:block">
        <div className="max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 pt-[68px] pb-28">
          <div className="mb-11 home-m">
            <p className="hm-lab" style={{ fontSize: '19px', marginBottom: '8px' }}>Le recensioni</p>
            <h2 className="hm-h2" style={{ fontSize: '42px' }}>
              Le parole dei nostri ospiti
            </h2>
            <p className="hm-lead">
              <span style={{ color: '#007954', letterSpacing: '2px' }}>★★★★★</span> 5,0 su Google
            </p>
          </div>
          <Reveal>
            <RecensioniSlider testimonials={testimonials} variant="aria" />
          </Reveal>
          <div className="text-center mt-9">
            <a href="https://maps.google.com/?cid=12687762198889638693" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border text-sm font-semibold uppercase tracking-wide bg-transparent hover:bg-green-50 transition active:scale-[0.97]"
              style={{ borderColor: '#007954', color: '#007954' }}>
              Leggi tutte le recensioni su Google
            </a>
            <p className="text-sm mt-3">
              <Link href="/recensioni" className="inline-block underline py-2" style={{ color: '#6f6a5e', textUnderlineOffset: '4px' }}>
                Recensioni anche su TripAdvisor →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* L'ARRIVO MOBILE (versione «D») */}
      <section className="md:hidden home-m" style={{ padding: '38px 18px 0' }}>
        <p className="hm-lab">L&apos;arrivo</p>
        <h2 className="hm-h2">Check-in flessibile</h2>
        <p className="hm-lead">Check-in dalle 15:00 alle 20:00</p>
        <p className="hm-p">L&apos;orario di check-in è dalle 15:00 e quello di check-out è alle 10:00. Entrambi gli orari sono flessibili, su richiesta e in base alla disponibilità.</p>
        <p className="hm-p" style={{ fontWeight: 700, color: '#2f2f2a', margin: '12px 0 2px' }}>Arrivo dopo le 20:00?</p>
        <p className="hm-p">Nessun problema, avvisaci in anticipo e ci organizziamo per accoglierti.</p>
        <p className="hm-p">
          <a className="hm-link" href={WA_CHECKIN_LINK} target="_blank" rel="noopener noreferrer">
            Arrivi dopo le 20:00? Scrivi ad Ania su WhatsApp →
          </a>
        </p>
      </section>

      {/* SERVIZIO NAVETTA MOBILE (versione «D») */}
      <section className="md:hidden home-m" style={{ padding: '38px 18px 0' }}>
        <p className="hm-lab">Dall&apos;aeroporto o dalla stazione</p>
        <h2 className="hm-h2">Servizio navetta</h2>
        <p className="hm-lead">Veniamo a prenderti noi — da tutti gli aeroporti di Milano, da Centrale, Rogoredo e dai terminal bus.</p>
        <p className="hm-p">Autisti di fiducia, prezzo in base alla tratta. Scrivici su WhatsApp con data e orario: rispondiamo subito.</p>
      </section>

      {/* DOVE SIAMO MOBILE (versione «D») */}
      <section id="dove-siamo-mobile" className="md:hidden home-m" style={{ padding: '38px 18px 0' }}>
        <p className="hm-lab">Dove siamo</p>
        <h2 className="hm-h2">A due passi da Humanitas.</h2>
        <p className="hm-lead">
          Casa Ania si trova a soli <b>140 metri</b> dalla palazzina 8 di Humanitas. In circa <b>2 minuti a piedi</b>{' '}raggiungi l&apos;ingresso, senza bisogno di auto, taxi o mezzi pubblici.
        </p>
        <div className="h-[190px] overflow-hidden rounded-[14px]">
          <iframe
            src="https://www.google.com/maps?q=Via+Liguria+26+Pieve+Emanuele+Milano&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mappa Casa Ania Rozzano"
          />
        </div>
        <p className="hm-p" style={{ marginTop: '12px' }}>
          <a className="hm-link" href="https://maps.google.com/?q=Via+Liguria+26+Pieve+Emanuele+Milano" target="_blank" rel="noopener noreferrer">
            Apri in Google Maps →
          </a>
        </p>
        <p className="hm-p">Parcheggio gratuito a circa 150 metri.</p>
        <p className="hm-p">
          <Link className="hm-link" href="/dormire-vicino-humanitas">Come arrivare a Casa Ania →</Link>
        </p>
      </section>

      {/* A DUE PASSI DA HUMANITAS (solo desktop) */}
      <section id="dove-siamo" className="hidden md:block scroll-mt-[72px] pt-[68px] pb-0 px-4 home-m">
        <div className="max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 grid grid-cols-[2fr_3fr] gap-12 lg:gap-14 items-start">
          <div>
            <p className="hm-lab" style={{ fontSize: '19px', marginBottom: '8px' }}>Dove siamo</p>
            <h2 className="hm-h2" style={{ fontSize: '40px', marginBottom: '16px' }}>A due passi da Humanitas</h2>
            <p className="text-[#3a3a35] leading-relaxed mb-4">
              Casa Ania si trova a soli <span className="font-bold text-[#007954]">140 metri</span> dalla palazzina 8 di Humanitas.
              In circa <span className="font-bold text-[#007954]">2 minuti a piedi</span> raggiungi l&apos;ingresso, senza bisogno di auto, taxi o mezzi pubblici.
            </p>
            <p className="text-[#3a3a35] leading-relaxed mb-4">Parcheggio gratuito a circa 150 metri.</p>
            <p className="mb-2">
              <a href="https://maps.google.com/?q=Via+Liguria+26+Pieve+Emanuele+Milano" target="_blank" rel="noopener noreferrer" style={{ textUnderlineOffset: '4px' }} className="text-[#007954] font-semibold underline">Apri in Google Maps →</a>
            </p>
            <p>
              <Link href="/dormire-vicino-humanitas" style={{ textUnderlineOffset: '4px' }} className="text-[#007954] font-semibold underline">Come arrivare a Casa Ania →</Link>
            </p>
          </div>
          <div className="rounded-xl overflow-hidden h-80">
            <iframe
              src="https://www.google.com/maps?q=Via+Liguria+26+Pieve+Emanuele+Milano&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mappa Casa Ania Rozzano"
            />
          </div>
        </div>
      </section>

      {/* ACCESSIBILITÀ MOBILE (versione «D»; su desktop è nella fascia servizi) */}
      <section id="accessibilita" className="md:hidden home-m" style={{ padding: '38px 18px 0' }}>
        <p className="hm-lab">Per chi ha difficoltà a camminare</p>
        <h2 className="hm-h2">Accessibilità</h2>
        <p className="hm-lead" style={{ fontWeight: 500 }}>
          Casa Ania dispone di <strong>rampa di accesso</strong> e <strong>ascensore</strong>. La carrozzina può accedere alle camere e ai relativi bagni, <strong>ad eccezione del bagno privato della camera Amelia</strong>.
        </p>
        <p className="hm-p">Se hai esigenze specifiche di mobilità, scrivici prima del soggiorno: ti aiutiamo a scegliere la camera più adatta.</p>
        <p className="hm-p">
          <Link className="hm-link" href="/dormire-vicino-humanitas#accessibilita">
            Scopri tutti i dettagli sull&apos;accessibilità →
          </Link>
        </p>
      </section>

      {/* DOMANDE FREQUENTI MOBILE (versione «D»): risposte sempre visibili */}
      <section className="md:hidden home-m" style={{ padding: '34px 18px 30px' }}>
        <p className="hm-lab">Prima di prenotare</p>
        <h2 className="hm-h2" style={{ fontSize: '26px', marginBottom: '8px' }}>Domande frequenti</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3 className="font-bold text-[17px]" style={{ color: '#2f2f2a', margin: '12px 0 2px' }}>{q}</h3>
            <p className="hm-p">{a}</p>
          </div>
        ))}
      </section>

      {/* CTA INTERMEDIA (solo desktop) */}
      <section className="hidden md:block pt-[90px] pb-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-[10px] w-[300px] max-w-full bg-[#25D366] hover:bg-[#1ebe5a] transition active:scale-[0.97] text-white font-semibold px-6 py-[15px] rounded-full text-[17px]">
            <MessageCircle size={20} strokeWidth={2} aria-hidden="true" /> Scrivici su WhatsApp
          </a>
        </div>
      </section>

      {/* FAQ (solo desktop) */}
      <section id="faq" className="hidden md:block pt-[68px] pb-28 px-4 home-m">
        <div className="max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 grid grid-cols-[2fr_3fr] gap-12 lg:gap-14 items-start">
          <div>
            <p className="hm-lab" style={{ fontSize: '19px', marginBottom: '8px' }}>Domande frequenti</p>
            <h2 className="hm-h2" style={{ fontSize: '40px' }}>Le vostre domande</h2>
          </div>
          <div className="text-left space-y-5 max-w-[680px]">
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="font-semibold text-[#2b2a25] mb-1.5">{q}</h3>
                <p className="text-[#3a3a35] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHIUSURA MOBILE (versione «D») */}
      <section className="md:hidden home-m bg-white text-center" style={{ padding: '36px 18px' }}>
        <h2 className="hm-serif" style={{ fontSize: '24px', lineHeight: 1.15, letterSpacing: '-0.03em', color: '#2d6a4f', margin: '0 0 10px' }}>
          A 140 passi da chi ami.
        </h2>
        <p className="hm-p">Quattro camere, una casa tranquilla e Humanitas a due minuti a piedi.</p>
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="home-mobile-whatsapp">
          Scrivici su WhatsApp
        </a>
        <p className="hm-p" style={{ fontSize: '15px', marginTop: '12px' }}>
          Oppure chiamaci al <a className="hm-link" href={TEL_LINK}>342 700 4354</a>
        </p>
        <hr style={{ border: 0, borderTop: '1px solid #e7e2d6', margin: '28px 0' }} />
        <p style={{ fontWeight: 700, fontSize: '18px', color: '#2f2f2a', margin: '0 0 6px' }}>Sei già stato nostro ospite?</p>
        <p className="hm-p">La tua recensione può essere utile a chi sta cercando un posto vicino a Humanitas.</p>
        <a href="https://maps.google.com/?cid=12687762198889638693" target="_blank" rel="noopener noreferrer" className="home-mobile-booking">
          Lascia una recensione su Google
        </a>
      </section>

      {/* CHIUSURA: A 140 PASSI DA CHI AMI (solo desktop) */}
      <section className="hidden md:block pt-6 pb-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="hm-serif mb-3" style={{ fontSize: '30px', lineHeight: 1.15, letterSpacing: '-0.03em', color: '#007954', WebkitTextStroke: '0.9px #007954' }}>
            A 140 passi da chi ami
          </p>
          <p className="text-[#3a3a35] leading-relaxed max-w-md mx-auto mb-6">
            Quattro camere, una casa tranquilla e Humanitas a due minuti a piedi.
          </p>
          <div className="flex flex-col gap-3 w-[300px] max-w-full mx-auto mt-12">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-[10px] bg-[#25D366] hover:bg-[#1ebe5a] transition active:scale-[0.97] text-white font-semibold px-6 py-[15px] rounded-full text-[17px]">
              <MessageCircle size={20} strokeWidth={2} aria-hidden="true" /> Scrivici su WhatsApp
            </a>
            <a href={TEL_LINK}
              style={{ borderColor: '#007954', color: '#007954' }}
              className="inline-flex items-center justify-center gap-[10px] border-[1.5px] transition active:scale-[0.97] font-semibold px-6 py-[14px] rounded-full text-[18px] hover:bg-green-50 whitespace-nowrap">
              <Phone size={20} strokeWidth={2} aria-hidden="true" /> 342 700 4354
            </a>
          </div>
        </div>
      </section>

      {/* SEI GIÀ STATO NOSTRO OSPITE? (solo desktop) */}
      <section className="hidden md:block pb-10 px-4">
        <div className="max-w-2xl mx-auto text-center border-t border-gray-200 pt-8">
          <p className="text-lg font-semibold text-[#2b2a25] mb-2">Sei già stato nostro ospite?</p>
          <p className="text-sm text-[#6f6a5e] max-w-md mx-auto mb-4">
            La tua recensione può essere utile a chi sta cercando un posto vicino a Humanitas.
          </p>
          <a href="https://maps.google.com/?cid=12687762198889638693" target="_blank" rel="noopener noreferrer"
            style={{ borderColor: '#2d6a4f', color: '#2d6a4f', textUnderlineOffset: '4px' }}
            className="inline-block border hover:bg-green-50 transition px-6 py-2.5 rounded-full text-sm font-semibold">
            Lascia una recensione su Google
          </a>
          <div className="hidden md:flex flex-col items-center mt-4">
            <Image src="/qr-recensioni.png" alt="QR code per recensione Google" width={110} height={110} />
            <p className="text-[#6f6a5e] text-xs mt-1">oppure inquadra col telefono</p>
          </div>
        </div>
      </section>

      {/* WHATSAPP FLOTTANTE */}
      <WhatsAppFab href={WA_LINK} />

    </main>
  )
}
