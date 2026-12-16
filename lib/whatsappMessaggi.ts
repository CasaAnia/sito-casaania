/* Messaggi WhatsApp già pronti (testi approvati da Ania il 16/12/2026). */
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']

function parti(iso: string) {
  const [a, m, d] = iso.split('-').map(Number)
  return { a, m, d }
}

/** «12 gennaio» */
export function giornoLungo(iso: string) {
  const { m, d } = parti(iso)
  return `${d} ${MESI[m - 1]}`
}

/** «dal 12 al 15 gennaio» · «dal 28 gennaio al 2 febbraio» · «dal 29 dicembre 2026 al 3 gennaio 2027» */
export function periodo(arrivo: string, partenza: string) {
  const x = parti(arrivo)
  const y = parti(partenza)
  if (x.a !== y.a) return `dal ${x.d} ${MESI[x.m - 1]} ${x.a} al ${y.d} ${MESI[y.m - 1]} ${y.a}`
  if (x.m !== y.m) return `dal ${x.d} ${MESI[x.m - 1]} al ${y.d} ${MESI[y.m - 1]}`
  return `dal ${x.d} al ${y.d} ${MESI[y.m - 1]}`
}

export function messaggioCamera(persone: string, arrivo: string, partenza: string) {
  return `Ciao Ania! Vorrei chiedere la disponibilità per ${persone} ${persone === '1' ? 'persona' : 'persone'} ${periodo(arrivo, partenza)}. Grazie!`
}

export function messaggioNavetta(luogo: string, giorno: string, ora: string) {
  const da =
    luogo === 'Bus San Donato' ? "dall'autostazione di San Donato" : luogo === 'Bus Lampugnano' ? "dall'autostazione di Lampugnano" : `da ${luogo}`
  return `Ciao Ania! Vorrei informazioni sulla navetta ${da} per il ${giornoLungo(giorno)}, arrivo alle ${ora}. Grazie!`
}

export const MESSAGGIO_ALTRA_DOMANDA = 'Ciao Ania! '
