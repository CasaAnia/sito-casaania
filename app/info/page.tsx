import type { Metadata } from 'next'
import Link from 'next/link'
import { MessageCircle, Phone } from 'lucide-react'
import Logo from '../components/Logo'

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

const PHONE = '3427004354'
const PHONE_DISPLAY = '342 700 4354'
const WA_LINK = `https://wa.me/39${PHONE}`
const TEL_LINK = `tel:+39${PHONE}`
const VERDE = '#007954'
const CONTENITORE = 'max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8'
const DUE_COLONNE = 'grid grid-cols-[2fr_3fr] gap-12 lg:gap-14 items-start'

export default function Info() {
  return (
    <>
    <div className="md:hidden">
      <InfoTelefono />
    </div>
    <div className="hidden md:block">
      <InfoMac />
    </div>
    </>
  )
}

function InfoMac() {
  return (
    <main className="home-m min-h-screen text-[#3a3a35]" style={{ backgroundColor: '#f9f6f1', fontFamily: 'var(--font-instrument), Arial, sans-serif' }}>
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className={`${CONTENITORE} py-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2`}>
          <Link href="/" className="justify-self-start font-semibold hover:opacity-80 transition-opacity whitespace-nowrap" style={{ color: VERDE }}>
            ← Home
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

      <section>
        <div className={`${CONTENITORE} pt-16 pb-24`}>
          <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>Benvenuti</p>
          <h1 className="hm-serif" style={{ fontSize: 54, lineHeight: 1.05, letterSpacing: '-0.04em', color: VERDE, margin: 0 }}>
            Informazioni per il tuo soggiorno
          </h1>
          <p className="mt-4" style={{ fontSize: 20, color: '#2f2f2a' }}>Tutto quello che ti serve sapere, in una pagina sola.</p>
        </div>
      </section>

      <section>
        <div className={`${CONTENITORE} pt-[68px] pb-28 ${DUE_COLONNE}`}>
          <div>
            <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>Arrivo</p>
            <h2 className="hm-h2" style={{ fontSize: 38, lineHeight: 1.05 }}>Come arrivare</h2>
          </div>
          <div className="max-w-[62ch]">
            <p className="hm-p" style={{ fontSize: 18, marginBottom: 14 }}>
              Siamo a soli 140 metri dalla palazzina 8 di Humanitas: indicazioni per auto, treno, aereo,
              autobus e mezzi pubblici, oltre alle info sul parcheggio.
            </p>
            <Link href="/dormire-vicino-humanitas" className="inline-block font-semibold underline underline-offset-4" style={{ color: VERDE, fontSize: 16 }}>
              Dormire vicino a Humanitas: la guida completa →
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className={`${CONTENITORE} pt-[68px] pb-28 ${DUE_COLONNE}`}>
          <div>
            <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>Orari</p>
            <h2 className="hm-h2" style={{ fontSize: 38, lineHeight: 1.05 }}>Check-in e check-out</h2>
          </div>
          <div className="max-w-[62ch]">
            <p className="hm-p" style={{ fontSize: 18, marginBottom: 14 }}>
              Il check-in è dalle <strong style={{ fontWeight: 700 }}>15:00 alle 20:00</strong> ed è flessibile. Se hai bisogno di arrivare prima o dopo,
              <strong style={{ fontWeight: 700 }}> scrivimi su WhatsApp</strong> e ci organizziamo insieme.
            </p>
            <p className="hm-p" style={{ fontSize: 18, marginBottom: 14 }}>
              <strong style={{ fontWeight: 700 }}>Il giorno prima del tuo arrivo</strong>, comunicami anche l&apos;orario indicativo in cui pensi di arrivare,
              così posso organizzarmi al meglio per accoglierti.
            </p>
            <p className="hm-p" style={{ fontSize: 18 }}>
              Il check-out è entro le <strong style={{ fontWeight: 700 }}>10:00</strong>.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className={`${CONTENITORE} pt-[68px] pb-32 ${DUE_COLONNE}`}>
          <div>
            <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>Durante il soggiorno</p>
            <h2 className="hm-h2" style={{ fontSize: 38, lineHeight: 1.05 }}>Hai bisogno di qualcosa?</h2>
          </div>
          <div className="max-w-[62ch]">
            <p className="hm-p" style={{ fontSize: 18, marginBottom: 20 }}>
              Per qualsiasi necessità durante il soggiorno — bagagli, navetta o richieste particolari — puoi
              scrivermi su WhatsApp o chiamarmi.
            </p>
            <div className="flex flex-col gap-3 w-[300px] max-w-full">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-[10px] bg-[#25D366] hover:bg-[#1ebe5a] transition active:scale-[0.97] text-white font-semibold px-6 py-[15px] rounded-full text-[17px]">
                <MessageCircle size={20} strokeWidth={2} aria-hidden="true" /> Scrivici su WhatsApp
              </a>
              <a href={TEL_LINK}
                style={{ borderColor: VERDE, color: VERDE }}
                className="inline-flex items-center justify-center gap-[10px] border-[1.5px] transition active:scale-[0.97] font-semibold px-6 py-[14px] rounded-full text-[18px] hover:bg-green-50 whitespace-nowrap">
                <Phone size={20} strokeWidth={2} aria-hidden="true" /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

function InfoTelefono() {
  return (
    <main className="min-h-screen text-[#3a3a35]" style={{ backgroundColor: '#f9f6f1' }}>
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4 grid grid-cols-[auto_1fr_auto] items-center gap-2">
          <Link href="/" className="justify-self-start text-green-800 font-bold hover:text-green-600 transition-colors whitespace-nowrap">
            ← Home
          </Link>
          <p className="justify-self-center text-xl font-semibold text-[#1f3d2f]">
            Benvenuti
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="justify-self-end bg-green-700 hover:bg-green-800 transition-colors text-white text-xs font-semibold px-4 py-2 rounded-full tracking-widest uppercase whitespace-nowrap">
            WhatsApp
          </a>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-semibold text-[#1f3d2f] mb-2">Informazioni per il tuo soggiorno</h1>
        <p className="text-[#6f6a5e] text-sm mb-10">
          Tutto quello che ti serve sapere, in una pagina sola.
        </p>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2">Come arrivare</h2>
          <p className="text-[#3a3a35] leading-relaxed mb-3">
            Siamo a soli 140 metri dalla palazzina 8 di Humanitas: indicazioni per auto, treno, aereo,
            autobus e mezzi pubblici, oltre alle info sul parcheggio.
          </p>
          <Link href="/dormire-vicino-humanitas" className="inline-block text-sm text-green-700 font-semibold underline">
            Dormire vicino a Humanitas: la guida completa →
          </Link>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2">Check-in e check-out</h2>
          <p className="text-[#3a3a35] leading-relaxed mb-3">
            Il check-in è dalle <strong className="font-bold">15:00 alle 20:00</strong> ed è flessibile. Se hai bisogno di arrivare prima o dopo,
            <strong className="font-bold"> scrivimi su WhatsApp</strong> e ci organizziamo insieme.
          </p>
          <p className="text-[#3a3a35] leading-relaxed mb-3">
            <strong className="font-bold">Il giorno prima del tuo arrivo</strong>, comunicami anche l&apos;orario indicativo in cui pensi di arrivare,
            così posso organizzarmi al meglio per accoglierti.
          </p>
          <p className="text-[#3a3a35] leading-relaxed">
            Il check-out è entro le <strong className="font-bold">10:00</strong>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2">Hai bisogno di qualcosa?</h2>
          <p className="text-[#3a3a35] leading-relaxed mb-4">
            Per qualsiasi necessità durante il soggiorno — bagagli, navetta o richieste particolari — puoi
            scrivermi su WhatsApp o chiamarmi.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="bg-green-700 hover:bg-green-800 transition-colors text-white font-bold px-6 py-3 rounded-full text-sm text-center">
              💬 WhatsApp
            </a>
            <a href={TEL_LINK}
              className="border border-gray-300 text-[#1f3d2f] font-bold px-6 py-3 rounded-full text-sm text-center">
              📞 {PHONE_DISPLAY}
            </a>
          </div>
        </section>

        <section className="border-t border-gray-200 pt-8">
          <Link href="/" className="text-sm text-green-700 font-semibold underline">
            ← Torna alla home
          </Link>
        </section>
      </div>

      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="Scrivici su WhatsApp"
        className="md:hidden fixed bottom-5 right-5 z-50 bg-green-700 hover:bg-green-800 transition-colors text-white rounded-full w-14 h-14 flex items-center justify-center text-2xl shadow-lg wa-pulse">
        💬
      </a>
    </main>
  )
}
