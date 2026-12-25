import type { Metadata } from 'next'
import Link from 'next/link'
import PolicyPage from '../components/PolicyPage'

export const metadata: Metadata = {
  title: 'Cookie Policy | Casa Ania Rozzano',
  description:
    'Cookie Policy di Casa Ania Rozzano: il sito non utilizza cookie di profilazione né analytics di terze parti, ad eccezione della mappa Google Maps incorporata.',
  alternates: { canonical: '/cookie' },
}

export default function Cookie() {
  return (
    <PolicyPage
      page="Cookie"
      updated="Ultimo aggiornamento: agosto 2026"
      sections={[
        {
          title: 'Cosa sono i cookie',
          body: (
            <div>
              <p>
                I cookie sono piccoli file di testo che i siti visitati inviano
                al dispositivo dell&apos;utente, dove vengono memorizzati per
                poi essere ritrasmessi agli stessi siti in visite successive.
              </p>
            </div>
          ),
        },
        {
          title: 'Cookie utilizzati da questo sito',
          body: (
            <div>
              <p>
                Questo sito <strong>non utilizza cookie di profilazione</strong>
                , cookie statistici o di analisi (analytics) né cookie
                pubblicitari di terze parti. Non sono presenti strumenti di
                tracciamento come Google Analytics, Meta Pixel o simili, e il
                sito non installa alcun cookie proprio (tecnico o di altro tipo)
                sul dispositivo dell&apos;utente.
              </p>
            </div>
          ),
        },
        {
          title: 'Conteggio anonimo delle visite',
          body: (
            <div>
              <p>
                Per capire quante persone consultano il sito e quali pagine sono
                più utili, il sito registra un conteggio del tutto anonimo su un
                proprio archivio. Gli eventi conteggiati sono: visita di una
                pagina, clic su WhatsApp o sul numero di telefono, inizio del
                modulo di richiesta, richiesta inviata ed eventuale errore
                durante l&apos;invio. Di ogni evento vengono salvati soltanto il{' '}
                <strong>tipo</strong>, la <strong>pagina</strong> in cui è
                avvenuto, la <strong>data e ora</strong> e la
                <strong> provenienza</strong>, cioè il nome del sito da cui si è
                arrivati (ad esempio google.com) o l&apos;etichetta della
                campagna pubblicitaria indicata nel link. Non vengono raccolti
                né conservati indirizzi IP, identificativi del dispositivo o
                qualsiasi altro dato che permetta di risalire a una persona, e
                non viene installato alcun cookie. I dati non sono condivisi con
                terze parti e non consentono in alcun modo di ricostruire il
                percorso di un singolo visitatore.
              </p>
              <p>
                Per non perdere la provenienza quando l&apos;utente passa dalla
                homepage al modulo, il sito conserva temporaneamente nella sola
                scheda aperta il nome della fonte e della campagna. Non viene
                creato alcun identificativo; questa informazione scompare alla
                chiusura della scheda e non consente di riconoscere
                l&apos;utente in una visita successiva.
              </p>
            </div>
          ),
        },
        {
          title: 'Cookie di terze parti — Google Maps',
          body: (
            <div>
              <p>
                Nella sezione &quot;Dove siamo&quot; della homepage è
                incorporata una mappa di Google Maps tramite iframe, per
                mostrare la posizione della struttura. Il caricamento della
                mappa può comportare l&apos;impostazione di cookie da parte di
                Google LLC, secondo le finalità e le modalità descritte
                nell&apos;informativa privacy di Google (
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/privacy
                </a>
                ) e nella relativa policy sui cookie (
                <a
                  href="https://policies.google.com/technologies/cookies"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/technologies/cookies
                </a>
                ). Questi cookie non sono controllati né accessibili dal
                Titolare di questo sito.
              </p>
            </div>
          ),
        },
        {
          title: 'Come gestire i cookie',
          body: (
            <div>
              <p>
                È possibile gestire o eliminare i cookie in qualsiasi momento
                tramite le impostazioni del proprio browser. Disabilitare i
                cookie di terze parti potrebbe impedire la corretta
                visualizzazione della mappa incorporata, senza compromettere
                nessun&apos;altra funzionalità del sito.
              </p>
            </div>
          ),
        },
        {
          title: 'Titolare del trattamento',
          body: (
            <div>
              <p>
                <strong>Sawicka Anna Janina</strong>, Via Liguria 26, Fizzonasco
                di Pieve Emanuele (MI) 20072. Contatto:{' '}
                <a href="tel:+393427004354">342 700 4354</a>. Per informazioni
                sul trattamento dei dati personali raccolti tramite il modulo di
                prenotazione consulta la nostra{' '}
                <Link href="/privacy">Privacy Policy</Link>.
              </p>
            </div>
          ),
        },
      ]}
    />
  )
}
