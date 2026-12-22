import type { Metadata } from 'next'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import Logo from '../components/Logo'

export const metadata: Metadata = {
  title: 'Cookie Policy | Casa Ania Rozzano',
  description:
    'Cookie Policy di Casa Ania Rozzano: il sito non utilizza cookie di profilazione né analytics di terze parti, ad eccezione della mappa Google Maps incorporata.',
  alternates: { canonical: '/cookie' },
}

const WA_LINK = 'https://wa.me/393427004354'

export default function Cookie() {
  return (
    <main className="min-h-screen text-[#3a3a35] md:text-[17px] md:[font-family:var(--font-instrument),Arial,sans-serif]" style={{ backgroundColor: '#f9f6f1' }}>
      <header className="hidden md:block bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8 py-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <Link href="/" className="justify-self-start font-semibold hover:opacity-80 transition-opacity whitespace-nowrap text-[#007954]">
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

      <header className="md:hidden bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-green-800 font-bold hover:text-green-600 transition-colors">
            ← Indietro
          </Link>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="bg-green-700 hover:bg-green-800 transition-colors text-white text-xs font-semibold px-4 py-2 rounded-full tracking-widest uppercase">
            WhatsApp
          </a>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-10 md:max-w-[clamp(1240px,92vw,1560px)] md:px-8 md:pt-16 md:pb-28">
        <h1 className="text-3xl font-semibold text-[#1f3d2f] mb-2 md:font-normal md:text-[54px] md:leading-[1.05] md:tracking-[-0.04em] md:text-[#007954] md:[font-family:var(--font-aboreto),serif]">Cookie Policy</h1>
        <p className="text-[#6f6a5e] text-sm mb-8 md:mb-[68px]">Ultimo aggiornamento: agosto 2026</p>

        <section className="mb-8 md:mb-[100px] md:grid md:grid-cols-[2fr_3fr] md:gap-14">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2 md:mb-0 md:font-normal md:text-[27px] md:leading-[1.08] md:tracking-[-0.04em] md:[font-family:var(--font-aboreto),serif]">Cosa sono i cookie</h2>
          <div>
          <p className="text-[#3a3a35] leading-relaxed">
            I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo dell&apos;utente, dove
            vengono memorizzati per poi essere ritrasmessi agli stessi siti in visite successive.
          </p>
          </div>
        </section>

        <section className="mb-8 md:mb-[100px] md:grid md:grid-cols-[2fr_3fr] md:gap-14">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2 md:mb-0 md:font-normal md:text-[27px] md:leading-[1.08] md:tracking-[-0.04em] md:[font-family:var(--font-aboreto),serif]">Cookie utilizzati da questo sito</h2>
          <div>
          <p className="text-[#3a3a35] leading-relaxed">
            Questo sito <strong>non utilizza cookie di profilazione</strong>, cookie statistici o di analisi
            (analytics) né cookie pubblicitari di terze parti. Non sono presenti strumenti di tracciamento come
            Google Analytics, Meta Pixel o simili, e il sito non installa alcun cookie proprio (tecnico o di
            altro tipo) sul dispositivo dell&apos;utente.
          </p>
          </div>
        </section>

        <section className="mb-8 md:mb-[100px] md:grid md:grid-cols-[2fr_3fr] md:gap-14">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2 md:mb-0 md:font-normal md:text-[27px] md:leading-[1.08] md:tracking-[-0.04em] md:[font-family:var(--font-aboreto),serif]">Conteggio anonimo delle visite</h2>
          <div>
          <p className="text-[#3a3a35] leading-relaxed">
            Per capire quante persone consultano il sito e quali pagine sono più utili, il sito registra un
            conteggio del tutto anonimo su un proprio archivio. Gli eventi conteggiati sono: visita di una pagina,
            clic su WhatsApp o sul numero di telefono, inizio del modulo di richiesta, richiesta inviata ed
            eventuale errore durante l&apos;invio. Di ogni evento vengono salvati soltanto il <strong>tipo</strong>,
            la <strong>pagina</strong> in cui è avvenuto, la <strong>data e ora</strong> e la
            <strong> provenienza</strong>, cioè il nome del sito da cui si è arrivati (ad esempio google.com)
            o l&apos;etichetta della campagna pubblicitaria indicata nel link.
            Non vengono raccolti né conservati indirizzi IP, identificativi del dispositivo o qualsiasi altro dato
            che permetta di risalire a una persona, e non viene installato alcun cookie. I dati non sono condivisi
            con terze parti e non consentono in alcun modo di ricostruire il percorso di un singolo visitatore.
          </p>
          <p className="text-[#3a3a35] leading-relaxed mt-3">
            Per non perdere la provenienza quando l&apos;utente passa dalla homepage al modulo, il sito conserva
            temporaneamente nella sola scheda aperta il nome della fonte e della campagna. Non viene creato alcun
            identificativo; questa informazione scompare alla chiusura della scheda e non consente di riconoscere
            l&apos;utente in una visita successiva.
          </p>
          </div>
        </section>

        <section className="mb-8 md:mb-[100px] md:grid md:grid-cols-[2fr_3fr] md:gap-14">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2 md:mb-0 md:font-normal md:text-[27px] md:leading-[1.08] md:tracking-[-0.04em] md:[font-family:var(--font-aboreto),serif]">Cookie di terze parti — Google Maps</h2>
          <div>
          <p className="text-[#3a3a35] leading-relaxed">
            Nella sezione &quot;Dove siamo&quot; della homepage è incorporata una mappa di Google Maps tramite
            iframe, per mostrare la posizione della struttura. Il caricamento della mappa può comportare
            l&apos;impostazione di cookie da parte di Google LLC, secondo le finalità e le modalità descritte
            nell&apos;informativa privacy di Google (
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-green-700 md:text-[#007954] font-semibold underline">policies.google.com/privacy</a>
            ) e nella relativa policy sui cookie (
            <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer" className="text-green-700 md:text-[#007954] font-semibold underline">policies.google.com/technologies/cookies</a>
            ). Questi cookie non sono controllati né accessibili dal Titolare di questo sito.
          </p>
          </div>
        </section>

        <section className="mb-8 md:mb-[100px] md:grid md:grid-cols-[2fr_3fr] md:gap-14">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2 md:mb-0 md:font-normal md:text-[27px] md:leading-[1.08] md:tracking-[-0.04em] md:[font-family:var(--font-aboreto),serif]">Come gestire i cookie</h2>
          <div>
          <p className="text-[#3a3a35] leading-relaxed">
            È possibile gestire o eliminare i cookie in qualsiasi momento tramite le impostazioni del proprio
            browser. Disabilitare i cookie di terze parti potrebbe impedire la corretta visualizzazione della
            mappa incorporata, senza compromettere nessun&apos;altra funzionalità del sito.
          </p>
          </div>
        </section>

        <section className="md:grid md:grid-cols-[2fr_3fr] md:gap-14">
          <h2 className="text-xl font-semibold text-[#1f3d2f] mb-2 md:mb-0 md:font-normal md:text-[27px] md:leading-[1.08] md:tracking-[-0.04em] md:[font-family:var(--font-aboreto),serif]">Titolare del trattamento</h2>
          <div>
          <p className="text-[#3a3a35] leading-relaxed">
            <strong>Sawicka Anna Janina</strong>, Via Liguria 26, Fizzonasco di Pieve Emanuele (MI) 20072.
            Contatto: <a href="tel:+393427004354" className="text-green-700 md:text-[#007954] font-semibold underline">342 700 4354</a>.
            Per informazioni sul trattamento dei dati personali raccolti tramite il modulo di prenotazione
            consulta la nostra <Link href="/privacy" className="text-green-700 md:text-[#007954] font-semibold underline">Privacy Policy</Link>.
          </p>
          </div>
        </section>
      </div>

      <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
        className="md:hidden fixed bottom-5 right-5 z-50 bg-green-700 hover:bg-green-800 transition-colors text-white rounded-full w-14 h-14 flex items-center justify-center text-2xl shadow-lg wa-pulse">
        💬
      </a>
    </main>
  )
}
