import type { Metadata } from 'next'
import Link from 'next/link'
import PolicyPage from '../components/PolicyPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | Casa Ania Rozzano',
  description:
    "Informativa sulla privacy di Casa Ania Rozzano: dati raccolti tramite il modulo di prenotazione, finalità del trattamento e diritti dell'interessato.",
  alternates: { canonical: '/privacy' },
}

export default function Privacy() {
  return (
    <PolicyPage
      page="Privacy"
      updated="Ultimo aggiornamento: agosto 2026"
      sections={[
        {
          title: 'Titolare del trattamento',
          body: (
            <div>
              <p>
                Il Titolare del trattamento dei dati raccolti tramite questo
                sito è <strong>Sawicka Anna Janina</strong>, con sede in Via
                Liguria 26, Fizzonasco di Pieve Emanuele (MI) 20072. Per
                qualsiasi richiesta relativa al trattamento dei dati personali è
                possibile contattare il Titolare al numero di telefono{' '}
                <a href="tel:+393427004354">342 700 4354</a>.
              </p>
            </div>
          ),
        },
        {
          title: 'Dati raccolti',
          body: (
            <div>
              <p>
                Attraverso il modulo di prenotazione presente sul sito
                raccogliamo i seguenti dati: nome e cognome, numero di telefono,
                numero di ospiti, date di check-in e check-out ed eventuale
                camera preferita. Questi dati sono necessari per verificare la
                disponibilità delle camere e gestire la richiesta di
                prenotazione.
              </p>
              <p>
                Non è richiesto alcun indirizzo email: le comunicazioni relative
                alla prenotazione avvengono tramite WhatsApp o telefono, ai
                recapiti forniti dall&apos;ospite.
              </p>
              <p>
                Al di fuori del modulo di prenotazione, il sito registra un
                conteggio anonimo delle visite alle pagine e delle principali
                interazioni: clic sui pulsanti di contatto, inizio del modulo,
                richiesta inviata ed eventuale errore. Il conteggio è limitato a
                tipo di evento, pagina, data, provenienza e nome della campagna
                pubblicitaria. Non si tratta di dati personali, poiché non
                contiene alcun identificativo o elemento che permetta di
                riconoscere l&apos;utente: i dettagli sono descritti nella{' '}
                <Link href="/cookie">Cookie Policy</Link>.
              </p>
            </div>
          ),
        },
        {
          title: 'Finalità e base giuridica del trattamento',
          body: (
            <div>
              <p>I dati vengono trattati per:</p>
              <ul>
                <li>
                  gestire la richiesta di prenotazione e verificare la
                  disponibilità delle camere;
                </li>
                <li>
                  contattare l&apos;ospite, via WhatsApp o telefono, per
                  confermare il soggiorno;
                </li>
                <li>
                  adempiere agli obblighi di legge connessi all&apos;attività
                  ricettiva, ad esempio le comunicazioni alle autorità di
                  pubblica sicurezza e gli adempimenti fiscali.
                </li>
              </ul>
              <p>
                La base giuridica del trattamento è l&apos;esecuzione di misure
                precontrattuali adottate su richiesta dell&apos;interessato
                (art. 6.1.b GDPR) e l&apos;adempimento di obblighi legali (art.
                6.1.c GDPR).
              </p>
            </div>
          ),
        },
        {
          title: 'Modalità del trattamento e conservazione',
          body: (
            <div>
              <p>
                I dati sono trattati con strumenti informatici e conservati
                sulla piattaforma cloud Supabase, che agisce in qualità di
                responsabile del trattamento per conto del Titolare, con misure
                di sicurezza tecniche e organizzative adeguate a prevenire
                accessi non autorizzati. I dati relativi alle prenotazioni sono
                conservati per il tempo necessario a gestire il soggiorno e per
                adempiere agli obblighi di legge in materia fiscale e di
                pubblica sicurezza previsti per le strutture ricettive.
              </p>
            </div>
          ),
        },
        {
          title: 'Servizi di terze parti',
          body: (
            <div>
              <p>Il sito utilizza i seguenti servizi di terze parti:</p>
              <ul>
                <li>
                  <strong>Google Maps</strong>{' '}— per mostrare la posizione della
                  struttura è incorporata una mappa di Google (iframe).
                  L&apos;utilizzo della mappa comporta l&apos;interazione con i
                  server di Google LLC, soggetta all&apos;informativa privacy di
                  Google, consultabile su{' '}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    policies.google.com/privacy
                  </a>
                  .
                </li>
                <li>
                  <strong>WhatsApp</strong>{' '}— i contatti avviati tramite i
                  pulsanti WhatsApp del sito avvengono sull&apos;applicazione
                  WhatsApp (Meta), soggetta alla relativa informativa privacy.
                </li>
              </ul>
              <p>
                Il sito non utilizza cookie di profilazione, né servizi di
                analisi statistica (analytics) o pubblicitari di terze parti.
                Per maggiori dettagli sui cookie consulta la nostra{' '}
                <Link href="/cookie">Cookie Policy</Link>.
              </p>
            </div>
          ),
        },
        {
          title: "Diritti dell'interessato",
          body: (
            <div>
              <p>
                In qualsiasi momento è possibile esercitare i diritti previsti
                dagli artt. 15-22 del GDPR: accesso, rettifica, cancellazione,
                limitazione del trattamento, opposizione e portabilità dei dati,
                scrivendo al Titolare ai contatti indicati sopra. È inoltre
                possibile proporre reclamo al Garante per la protezione dei dati
                personali (
                <a
                  href="https://www.garanteprivacy.it"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.garanteprivacy.it
                </a>
                ).
              </p>
            </div>
          ),
        },
        {
          title: 'Aggiornamenti',
          body: (
            <div>
              <p>
                La presente informativa può essere aggiornata nel tempo; la
                versione in vigore è sempre quella pubblicata su questa pagina.
              </p>
            </div>
          ),
        },
      ]}
    />
  )
}
