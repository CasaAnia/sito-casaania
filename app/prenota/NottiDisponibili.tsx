import { nottiDelPeriodo } from '@/lib/nottiRichieste'

type Periodo = { checkIn: string; checkOut: string }
const giorno = (data: string) => new Date(`${data}T00:00:00Z`)
const etichetta = (data: string) => giorno(data).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', timeZone: 'UTC' })

export default function NottiDisponibili({ checkIn, checkOut, periodi, selezionate, onChange, disabled = false }: {
  checkIn: string; checkOut: string; periodi: Periodo[]; selezionate: string[]
  onChange: (notti: string[]) => void; disabled?: boolean
}) {
  const notti = nottiDelPeriodo(checkIn, checkOut)
  const libere = notti.filter(n => periodi.some(p => p.checkIn <= n && p.checkOut > n))
  const mesi = [...new Set(notti.map(n => n.slice(0, 7)))]
  const toggle = (notte: string) => onChange(selezionate.includes(notte) ? selezionate.filter(n => n !== notte) : [...selezionate, notte].sort())
  return (
    <div className="mt-5">
      <p className="text-sm text-[#3a3a35] mb-3">Può richiederle tutte oppure toccare solo le notti che le servono, anche separate.</p>
      <div className="flex flex-wrap gap-2 mb-4">
        <button type="button" disabled={disabled} onClick={() => onChange(libere)} className="min-h-11 px-4 rounded-xl border border-[#2d6a4f] text-[#24543d] font-semibold text-sm">Seleziona tutte le notti disponibili</button>
        <button type="button" disabled={disabled || selezionate.length === 0} onClick={() => onChange([])} className="min-h-11 px-3 rounded-xl text-sm underline disabled:opacity-40">Azzera</button>
      </div>
      {mesi.map(mese => (
        <section key={mese} className="mb-4" aria-label={`Notti di ${mese}`}>
          <h3 className="font-semibold text-[#1f3d2f] mb-2 capitalize">{giorno(`${mese}-01`).toLocaleDateString('it-IT', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</h3>
          <ul className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {notti.filter(n => n.startsWith(mese)).map(notte => {
              const libera = libere.includes(notte), scelta = selezionate.includes(notte)
              return <li key={notte}>
                <button type="button" role="checkbox" aria-checked={scelta} disabled={disabled || !libera}
                  aria-label={`Notte del ${etichetta(notte)}${libera ? '' : ': non disponibile'}`} onClick={() => toggle(notte)}
                  className={`w-full rounded-xl border px-1 py-2.5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d6a4f] ${scelta ? 'bg-[#2d6a4f] border-[#2d6a4f] text-white' : libera ? 'bg-[#edf5ef] border-[#8eb69b] text-[#244c36]' : 'bg-[#f3f3f1] border-[#e4e5e1] text-[#73776f]'}`}>
                  <span aria-hidden="true" className="block text-[11px] uppercase">{giorno(notte).toLocaleDateString('it-IT', { weekday: 'short', timeZone: 'UTC' })}</span>
                  <span aria-hidden="true" className="block text-2xl font-semibold leading-8">{Number(notte.slice(8))}</span>
                  <span aria-hidden="true" className="block text-xs">{scelta ? '✓ Scelta' : libera ? 'Libera' : '× Occupata'}</span>
                </button>
              </li>
            })}
          </ul>
        </section>
      ))}
      <p className="text-sm text-[#6f6a5e] leading-relaxed">Ogni casella indica una notte: arrivo quel giorno e partenza il giorno dopo. Le notti grigie non sono disponibili.</p>
    </div>
  )
}
