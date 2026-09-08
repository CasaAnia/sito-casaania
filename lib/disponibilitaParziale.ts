// Calcolo dei tratti continui in cui esiste almeno una camera
// libera. Le date sono stringhe locali YYYY-MM-DD: non passano dal fuso orario
// del browser o del server.

export type PeriodoParziale = {
  checkIn: string
  checkOut: string
  nights: number
}

function addDay(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number)
  const d = new Date(Date.UTC(year, month - 1, day + 1))
  return d.toISOString().slice(0, 10)
}

/**
 * Restituisce tutti i tratti disponibili, dal più lungo al più breve e poi
 * in ordine di arrivo. `isAvailable` riceve solo date già presenti in
 * `nights`, quindi il chiamante può applicare la propria regola per ospiti e
 * camere senza duplicare il calcolo delle date.
 */
export function periodiDisponibili(
  nights: string[],
  isAvailable: (night: string) => boolean,
): PeriodoParziale[] {
  const periods: PeriodoParziale[] = []
  let i = 0

  while (i < nights.length) {
    if (!isAvailable(nights[i])) {
      i++
      continue
    }

    const start = i
    while (i < nights.length && isAvailable(nights[i])
      && (i === start || nights[i] === addDay(nights[i - 1]))) i++
    const end = i
    periods.push({ checkIn: nights[start], checkOut: addDay(nights[end - 1]), nights: end - start })
  }

  return periods.sort((a, b) => b.nights - a.nights || a.checkIn.localeCompare(b.checkIn))
}
