import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import Logo from '../components/Logo'

const PHONE = '3427004354'
const WA_LINK = `https://wa.me/39${PHONE}`
const GOOGLE_LINK = 'https://maps.google.com/?cid=12687762198889638693'
const VERDE = '#007954'
const CONTENITORE = 'max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8'

export const metadata = {
  title: 'Recensioni – Casa Ania | Affittacamere a 140 m da Humanitas Rozzano',
  description:
    "Cosa dicono i nostri ospiti: recensioni raccolte su Google e su TripAdvisor. Camere pulite e accoglienti a 140 metri dall'ospedale Humanitas di Rozzano.",
  alternates: { canonical: '/recensioni' },
}

const googleReviews = [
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
    text: 'Ho soggiornato diverse volte e mi son trovata sempre bene. Le camere sono spaziose, pulite, comode e confortevoli, dotate di accessori, frigo, tv... il terrazzo è grazioso, con vista panoramica.',
  },
  {
    name: 'Caterina L.',
    rating: 5,
    text: 'Disponibilità eccezionale, camere eccellenti, pulite e accoglienti. Ania persona eccezionale, disponibilissima, ci ha aiutati tantissimo nel momento di bisogno.',
  },
  {
    name: 'Maria Giovanna F.',
    rating: 5,
    text: "Comodissima, vicina all'Humanitas per qualsiasi bisogno. La stanza molto pulita e il personale molto disponibile e accogliente. Lo consiglio.",
  },
  {
    name: 'Francesco P.',
    rating: 5,
    text: 'Perla di Rozzano. Ospitalità top. Ania merita 7 stelle!!!',
  },
  {
    name: 'Irena S.',
    rating: 5,
    text: 'Bellissimo posto, ambiente pulito e profumato, ottima accoglienza da parte della gentilissima proprietaria Ania.',
  },
  {
    name: 'Dorota',
    rating: 5,
    text: 'B&B ottima struttura, perfetta posizione. Camere pulite e accoglienti. La signora Anna molto gentile e professionale.',
  },
  {
    name: 'Antonino V.',
    rating: 5,
    text: 'Titolare molto disponibile e gentile, struttura molto bella e comoda, da consigliare per chi va in Humanitas.',
  },
  {
    name: 'Gianvito O.',
    rating: 5,
    text: 'Camere pulite, ottima posizione, personale molto disponibile e affidabile. Vivamente consigliato.',
  },
  {
    name: 'Giovanna F.',
    rating: 5,
    text: "B&B molto pulito, accogliente, vicinissimo per chi deve recarsi all'Humanitas. La padrona di casa molto disponibile a soddisfare le esigenze del cliente.",
  },
  {
    name: 'Raffaella O.',
    rating: 5,
    text: "Vicinissima all'ospedale Humanitas, la pulizia è ottima e il personale è molto cordiale e disponibile.",
  },
  {
    name: 'Anna E. J.',
    rating: 5,
    text: 'Ottima posizione, ottimo servizio, Ania molto disponibile e accogliente. Torniamo sicuramente.',
  },
  {
    name: 'Salvatore S.',
    rating: 5,
    text: 'Casa accogliente e pulita e la signora Ania persona gentilissima.',
  },
  {
    name: 'Michela B.',
    rating: 5,
    text: 'Ottima struttura e camere molto pulite.',
  },
  {
    name: 'Sandro T.',
    rating: 5,
    text: 'Ottima struttura.',
  },
]

const tripadvisorReviews = [
  {
    name: 'Antonella P.',
    rating: 5,
    text: 'Ottima struttura, ottima esperienza, qualità prezzo il top. La signora Ania una splendida persona.',
  },
  {
    name: 'Rosanna C.',
    rating: 5,
    text: 'Ottima la nostra esperienza in Casa Granata. La signora Ania è stata accogliente e disponibile e molto empatica.',
  },
  {
    name: 'Lulu R.',
    rating: 5,
    text: 'Ottima struttura, ottima posizione, molto pulita e proprietario molto disponibile e attento alle esigenze dei clienti.',
  },
  {
    name: 'Martina M.',
    rating: 4,
    text: "Camera pulita e dotata di un terrazzino. Personale cordiale e disponibile... a pochi minuti dall'Humanitas.",
  },
]

function ReviewCard({ name, rating, text }: { name: string; rating: number; text: string }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <p style={{ color: '#2d6a4f' }} className="text-xs mb-1">
        {'★'.repeat(rating)}
        {'☆'.repeat(5 - rating)}
      </p>
      <p className="text-[#3a3a35] text-sm leading-relaxed mb-2">"{text}"</p>
      <p className="text-xs font-semibold text-[#1f3d2f]">{name}</p>
    </div>
  )
}

function ReviewCardMac({ name, rating, text }: { name: string; rating: number; text: string }) {
  return (
    <div className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      <p style={{ color: VERDE }} className="text-sm mb-2 tracking-[0.1em]">
        {'★'.repeat(rating)}
        {'☆'.repeat(5 - rating)}
      </p>
      <p className="text-[#3a3a35] text-[17px] leading-relaxed mb-3">&quot;{text}&quot;</p>
      <p className="text-sm font-semibold" style={{ color: '#1f3d2f' }}>{name}</p>
    </div>
  )
}

function SezioneMac({ etichetta, titolo, reviews, extra }: { etichetta: string; titolo: string; reviews: { name: string; rating: number; text: string }[]; extra?: React.ReactNode }) {
  return (
    <section>
      <div className={`${CONTENITORE} pt-[68px] pb-28 grid grid-cols-[2fr_3fr] gap-12 lg:gap-14 items-start`}>
        <div className="sticky top-28">
          <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>{etichetta}</p>
          <h2 className="hm-h2" style={{ fontSize: 38, lineHeight: 1.05 }}>{titolo}</h2>
          {extra}
        </div>
        <div className="grid grid-cols-2 gap-4 items-start">
          {reviews.map((r, i) => (
            <ReviewCardMac key={i} {...r} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Recensioni() {
  return (
    <>
    <div className="md:hidden">
      <RecensioniTelefono />
    </div>
    <div className="hidden md:block">
      <RecensioniMac />
    </div>
    </>
  )
}

function RecensioniMac() {
  return (
    <main className="home-m min-h-screen text-[#3a3a35]" style={{ backgroundColor: '#f9f6f1', fontFamily: 'var(--font-instrument), Arial, sans-serif' }}>
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className={`${CONTENITORE} py-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2`}>
          <Link href="/" className="justify-self-start font-semibold hover:opacity-80 transition-opacity whitespace-nowrap" style={{ color: VERDE }}>
            ← Indietro
          </Link>
          <Link href="/" className="justify-self-center">
            <Logo taglineMobileHome accent />
          </Link>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="justify-self-end inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] transition-colors text-white text-sm font-semibold px-5 py-2.5 rounded-full whitespace-nowrap">
            <MessageCircle size={17} strokeWidth={2} aria-hidden="true" /> Scrivi ad Ania
          </a>
        </div>
      </header>

      {/* TITOLO */}
      <section>
        <div className={`${CONTENITORE} pt-16 pb-24`}>
          <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>Le recensioni</p>
          <h1 className="hm-serif" style={{ fontSize: 54, lineHeight: 1.05, letterSpacing: '-0.04em', color: VERDE, margin: 0 }}>
            Cosa dicono di noi
          </h1>
          <p className="mt-4" style={{ fontSize: 20, color: '#2f2f2a' }}>
            <span style={{ color: VERDE }}>★★★★★</span> <strong>5,0 su Google</strong>
          </p>
        </div>
      </section>

      <SezioneMac etichetta="Su Google" titolo="Le parole dei nostri ospiti" reviews={googleReviews}
        extra={
          <a href={GOOGLE_LINK} target="_blank" rel="noopener noreferrer"
            className="inline-block mt-5 font-semibold underline underline-offset-4" style={{ color: VERDE, fontSize: 15 }}>
            Vedi tutte le recensioni su Google Maps →
          </a>
        } />

      <SezioneMac etichetta="Su TripAdvisor" titolo="Anche su TripAdvisor" reviews={tripadvisorReviews} />

      {/* LASCIA RECENSIONE */}
      <section className="px-4" style={{ paddingBottom: 96 }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="hm-serif" style={{ fontSize: 30, lineHeight: 1.15, letterSpacing: '-0.03em', color: VERDE, WebkitTextStroke: `0.9px ${VERDE}`, margin: '0 0 10px' }}>
            Sei già stato nostro ospite?
          </h2>
          <p className="hm-p" style={{ fontSize: 18 }}>
            Se ti sei trovato bene, racconta la tua esperienza su Google: aiuterai altre famiglie a trovare un posto accogliente a due passi dall&apos;ospedale.
          </p>
          <a href={GOOGLE_LINK} target="_blank" rel="noopener noreferrer"
            style={{ backgroundColor: '#ffffff', borderColor: VERDE, color: VERDE }}
            className="inline-flex items-center border hover:bg-green-50 transition-colors font-bold px-8 h-[50px] rounded-full text-sm mt-6">
            Lascia una recensione su Google
          </a>
        </div>
      </section>
    </main>
  )
}

function RecensioniTelefono() {
  return (
    <main className="min-h-screen text-[#3a3a35]" style={{ backgroundColor: '#f9f6f1' }}>
      {/* HEADER */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 grid grid-cols-[auto_1fr_auto] items-center gap-2">
          <Link href="/" className="justify-self-start text-green-800 font-bold hover:text-green-600 transition-colors whitespace-nowrap">
            ← Indietro
          </Link>
          <Link href="/" className="justify-self-center">
            <Logo compactOnMobile />
          </Link>
          <Link href="/prenota"
            className="justify-self-end bg-green-700 hover:bg-green-800 transition-colors text-white text-[10px] font-semibold px-3 py-2 rounded-full tracking-[0.03em] uppercase whitespace-nowrap">
            <span className="hidden min-[390px]:inline">Richiedi disponibilità</span>
            <span className="min-[390px]:hidden">Disponibilità</span>
          </Link>
        </div>
      </header>

      {/* TITOLO */}
      <section className="pt-10 pb-4 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 style={{ color: '#1f3d2f' }} className="text-3xl md:text-4xl font-semibold mb-3 leading-tight tracking-[-0.01em]">
            Cosa dicono di noi
          </h1>
          <p className="text-[#3a3a35]">
            <span style={{ color: '#2d6a4f' }}>★★★★★</span> <strong>5,0 su Google</strong>
          </p>
        </div>
      </section>

      {/* RECENSIONI GOOGLE */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-[13px] md:text-sm font-semibold uppercase tracking-[0.14em] mb-8" style={{ color: '#2d6a4f' }}>
            Recensioni raccolte su Google
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {googleReviews.map((r, i) => (
              <ReviewCard key={i} {...r} />
            ))}
          </div>
          <div className="text-center mt-6">
            <a
              href="https://maps.google.com/?cid=12687762198889638693"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-700 font-semibold underline"
            >
              Vedi tutte le recensioni su Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* RECENSIONI TRIPADVISOR */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-[13px] md:text-sm font-semibold uppercase tracking-[0.14em] mb-8" style={{ color: '#2d6a4f' }}>
            Recensioni raccolte su TripAdvisor
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tripadvisorReviews.map((r, i) => (
              <ReviewCard key={i} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA LASCIA RECENSIONE */}
      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl font-semibold text-[#3a3a35] mb-2">Sei già stato nostro ospite?</p>
          <p className="text-[#3a3a35] text-sm max-w-md mx-auto mb-4">
            Se ti sei trovato bene, racconta la tua esperienza su Google: aiuterai altre famiglie a trovare un posto accogliente a due passi dall'ospedale.
          </p>
          <a
            href="https://maps.google.com/?cid=12687762198889638693"
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: '#2d6a4f' }}
            className="inline-block hover:opacity-90 transition-opacity text-white font-semibold px-6 py-2.5 rounded-full text-sm"
          >
            Lascia una recensione su Google
          </a>
          <div className="mt-8">
            <Link href="/" className="text-sm text-green-700 font-semibold underline">
              ← Torna alla home
            </Link>
          </div>
        </div>
      </section>

      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="Scrivici su WhatsApp"
        className="md:hidden fixed bottom-5 right-5 z-50 bg-green-700 hover:bg-green-800 transition-colors text-white rounded-full w-14 h-14 flex items-center justify-center text-2xl shadow-lg wa-pulse">
        💬
      </a>
    </main>
  )
}
