'use client'

import { useEffect, useId, useState } from 'react'
import { Calendar, ChevronLeft, Clock, User, X } from 'lucide-react'

const VERDE = '#1f3d2f'
const BORDO = '#bed5c6'
const MESI_BREVI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']

const LUOGHI = ['Milano Centrale', 'Rogoredo', 'Linate', 'Malpensa', 'Bergamo Orio al Serio', 'Bus San Donato', 'Bus Lampugnano']

function breve(iso: string) {
  if (!iso) return ''
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI_BREVI[m - 1]}`
}
function oggiIso() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

/* Tasto WhatsApp flottante (solo telefono) con finestra di messaggi già pronti. */
export default function WhatsAppFab({ href, checkinHref }: { href: string; checkinHref?: string }) {
  const [aperto, setAperto] = useState(false)
  const [arrivo, setArrivo] = useState('')
  const [partenza, setPartenza] = useState('')
  const [persone, setPersone] = useState('2')
  const [vista, setVista] = useState<'camera' | 'navetta'>('camera')
  const [luogo, setLuogo] = useState('')
  const [giorno, setGiorno] = useState('')
  const [ora, setOra] = useState('')
  const titoloId = useId()

  const chiudi = () => {
    setAperto(false)
    setArrivo('')
    setPartenza('')
    setPersone('2')
    setVista('camera')
    setLuogo('')
    setGiorno('')
    setOra('')
  }
  const apri = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
    chiudi()
  }

  useEffect(() => {
    if (!aperto) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && chiudi()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [aperto])

  const dateOk = !!arrivo && !!partenza && partenza > arrivo
  const messaggioCamera = () =>
    `Ciao Ania! Vorrei chiedere la disponibilità per ${persone} ${persone === '1' ? 'persona' : 'persone'} dal ${arrivo} al ${partenza}. Grazie!`

  const messaggioNavetta = () => {
    const bus = luogo === 'Bus San Donato' ? "sulla navetta dall'autostazione di San Donato" : luogo === 'Bus Lampugnano' ? "sulla navetta dall'autostazione di Lampugnano" : `sulla navetta da ${luogo}`
    return `Ciao Ania! Vorrei informazioni ${bus} per il ${giorno}, arrivo alle ${ora}. Grazie!`
  }

  return (
    <div className="md:hidden">
      {!aperto && (
        <button
          type="button"
          onClick={() => setAperto(true)}
          aria-label="Scrivi ad Ania su WhatsApp"
          className="fixed z-[60] flex items-center justify-center rounded-full"
          style={{ right: '16px', bottom: 'calc(24px + env(safe-area-inset-bottom))', width: '60px', height: '60px', background: '#25D366', boxShadow: '0 4px 14px rgba(0,0,0,.25)' }}
        >
          <WhatsAppIcon size={32} />
        </button>
      )}
      {aperto && (
        <>
          <div className="fixed inset-0 z-[70]" style={{ background: 'rgba(0,0,0,.4)' }} onClick={chiudi} aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titoloId}
            className="wa-finestra fixed z-[80] overflow-hidden"
            style={{ left: '12px', right: '12px', height: '470px', maxHeight: 'calc(100dvh - 24px)', bottom: 'calc(24px + 60px + 12px + env(safe-area-inset-bottom))', background: '#f9f6f1', borderRadius: '18px', boxShadow: '0 10px 30px rgba(0,0,0,.3)', fontFamily: 'var(--font-instrument), Arial, sans-serif' }}
          >
            <div className="flex items-center gap-3" style={{ background: VERDE, color: '#fff', padding: '16px' }}>
              {vista === 'camera' ? (
                <div className="flex items-center justify-center shrink-0" style={{ width: 44, height: 44, borderRadius: '50%', background: '#e4efe6', color: VERDE, font: '600 17px Georgia, serif' }}>CA</div>
              ) : (
                <button type="button" onClick={() => setVista('camera')} aria-label="Indietro" className="flex items-center justify-center shrink-0" style={{ width: 44, height: 44, margin: '-8px 0 -8px -8px', color: '#fff' }}>
                  <ChevronLeft size={26} aria-hidden="true" />
                </button>
              )}
              <div>
                <div id={titoloId} style={{ fontWeight: 700, fontSize: 17 }}>{vista === 'camera' ? 'Scrivi ad Ania' : 'Servizio navetta'}</div>
                <div style={{ fontSize: 14, color: '#dfe7df' }}>{vista === 'camera' ? 'Ti risponde lei, su WhatsApp' : 'Ti risponde Ania, su WhatsApp'}</div>
              </div>
              <button type="button" onClick={chiudi} aria-label="Chiudi" className="ml-auto flex items-center justify-center" style={{ width: 44, height: 44, color: '#dfe7df', margin: '-8px -8px -8px 0' }}>
                <X size={24} aria-hidden="true" />
              </button>
            </div>
            {vista === 'camera' ? (
            <div style={{ padding: 14 }}>
              <p style={{ margin: '0 0 10px', fontSize: 16, color: VERDE, fontWeight: 700 }}>Quando vorresti venire da noi?</p>
              <div className="flex gap-[10px]">
                <Campo etichetta="Arrivo" icona={<Calendar size={18} aria-hidden="true" />} testo={breve(arrivo)}>
                  <input type="date" value={arrivo} min={oggiIso()} onChange={(e) => setArrivo(e.target.value)} aria-label="Data di arrivo" style={inputNascosto} />
                </Campo>
                <Campo etichetta="Partenza" icona={<Calendar size={18} aria-hidden="true" />} testo={breve(partenza)}>
                  <input type="date" value={partenza} min={arrivo || oggiIso()} onChange={(e) => setPartenza(e.target.value)} aria-label="Data di partenza" style={inputNascosto} />
                </Campo>
              </div>
              <div style={{ marginTop: 10 }}>
                <Campo etichetta="Persone" icona={<User size={18} aria-hidden="true" />} testo={persone}>
                  <select value={persone} onChange={(e) => setPersone(e.target.value)} aria-label="Numero di persone" style={inputNascosto}>
                    {['1', '2', '3', '4'].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </Campo>
              </div>
              <TastoWa attivo={dateOk} onClick={() => apri(`${href}?text=${encodeURIComponent(messaggioCamera())}`)} />
              {!dateOk && <p style={{ margin: '6px 0 0', fontSize: 13, color: '#5a5a52', textAlign: 'center' }}>Scegli le date di arrivo e partenza</p>}
              <div style={{ borderTop: '1px solid #e7e2d6', margin: '14px 0 10px' }} />
              <div className="flex flex-wrap gap-2">
                <Pillola onClick={() => setVista('navetta')}>Info navetta</Pillola>
                <Pillola onClick={() => apri(checkinHref ?? href)}>Arrivo dopo le 20:00</Pillola>
                <Pillola onClick={() => apri(`${href}?text=${encodeURIComponent('Ciao Ania! ')}`)}>Altra domanda</Pillola>
              </div>
            </div>
            ) : (
            <div style={{ padding: 14 }}>
              <p style={{ margin: '0 0 10px', fontSize: 16, color: VERDE, fontWeight: 700 }}>Da dove arrivi?</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Luogo di partenza">
                {LUOGHI.map((l) => <Pillola key={l} scelta={luogo === l} onClick={() => setLuogo(l)}>{l}</Pillola>)}
              </div>
              <div className="flex gap-[10px]" style={{ marginTop: 14 }}>
                <Campo etichetta="Giorno" icona={<Calendar size={18} aria-hidden="true" />} testo={breve(giorno)}>
                  <input type="date" value={giorno} min={oggiIso()} onChange={(e) => setGiorno(e.target.value)} aria-label="Giorno di arrivo" style={inputNascosto} />
                </Campo>
                <Campo etichetta="Ora di arrivo" icona={<Clock size={18} aria-hidden="true" />} testo={ora}>
                  <input type="time" value={ora} onChange={(e) => setOra(e.target.value)} aria-label="Ora di arrivo" style={inputNascosto} />
                </Campo>
              </div>
              <TastoWa attivo={!!luogo && !!giorno && !!ora} onClick={() => apri(`${href}?text=${encodeURIComponent(messaggioNavetta())}`)} />
            </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

const inputNascosto: React.CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, fontSize: 16, cursor: 'pointer' }

function Campo({ etichetta, icona, testo, children }: { etichetta: string; icona: React.ReactNode; testo: string; children: React.ReactNode }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: '#3a3a35', marginBottom: 4 }}>{etichetta}</div>
      <div className="relative flex items-center gap-2" style={{ background: '#fff', border: `1px solid ${BORDO}`, borderRadius: 12, minHeight: 46, padding: '0 12px', fontSize: 16, color: VERDE, fontWeight: 700 }}>
        {icona}
        <span>{testo}</span>
        {children}
      </div>
    </div>
  )
}

function Pillola({ onClick, children, scelta }: { onClick: () => void; children: React.ReactNode; scelta?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={scelta}
      style={{ minHeight: 44, background: scelta ? VERDE : '#fff', color: scelta ? '#fff' : VERDE, border: `1px solid ${scelta ? VERDE : BORDO}`, borderRadius: 999, padding: '9px 13px', fontSize: 14.5, fontWeight: scelta ? 600 : 500 }}>
      {children}
    </button>
  )
}

function TastoWa({ attivo, onClick }: { attivo: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} disabled={!attivo} className="flex w-full items-center justify-center gap-2"
      style={{ background: '#15803d', color: '#fff', borderRadius: 999, minHeight: 48, fontWeight: 600, fontSize: 16, marginTop: 14, opacity: attivo ? 1 : 0.45 }}>
      <WhatsAppIcon size={20} /> Chiedi su WhatsApp
    </button>
  )
}

export function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="#fff" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3z" />
    </svg>
  )
}
