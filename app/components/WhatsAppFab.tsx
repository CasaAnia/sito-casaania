'use client'

import Image from 'next/image'
import { useEffect, useId, useState } from 'react'
import { messaggioCamera } from '@/lib/whatsappMessaggi'
import { Calendar, Users, X } from 'lucide-react'

const VERDE = '#1f3d2f'
const BORDO = '#bed5c6'
const MESI_BREVI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']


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

/* Tasto WhatsApp flottante (solo telefono) con richiesta di disponibilità. */
export default function WhatsAppFab({ href }: { href: string }) {
  const [aperto, setAperto] = useState(false)
  const [arrivo, setArrivo] = useState('')
  const [partenza, setPartenza] = useState('')
  const [persone, setPersone] = useState('2')
  const [mancanoDate, setMancanoDate] = useState(false)
  const titoloId = useId()

  const chiudi = () => {
    setAperto(false)
    setArrivo('')
    setPartenza('')
    setPersone('2')
    setMancanoDate(false)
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

  return (
    <div className="md:hidden">
      {(
        <button
          type="button"
          onClick={() => (aperto ? chiudi() : setAperto(true))}
          aria-expanded={aperto}
          aria-label="Scrivi ad Ania su WhatsApp"
          className="fixed z-[90] flex items-center justify-center rounded-full"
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
            className="wa-finestra fixed z-[80] overflow-y-auto"
            style={{ left: '12px', right: '12px', maxHeight: 'calc(100dvh - 108px - env(safe-area-inset-bottom))', bottom: 'calc(24px + 60px + 12px + env(safe-area-inset-bottom))', background: '#f9f6f1', borderRadius: '18px', boxShadow: '0 10px 30px rgba(0,0,0,.3)', fontFamily: 'var(--font-manrope), Arial, sans-serif' }}
          >
            <div className="flex items-center gap-3" style={{ color: '#fff', padding: '16.5px 12px 16.5px 16px', backgroundColor: '#1e402f' }}>
              <span className="relative size-[50px] shrink-0">
                <span className="block size-full overflow-hidden rounded-full">
                  <Image src="/ania-whatsapp.webp" alt="Ania" width={50} height={50}
                    style={{ transform: 'translate(1px, 1px) scale(1.15)' }} />
                </span>
                <span aria-hidden="true" className="absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-[#1f3d2f] bg-[#35aa69]" />
              </span>
              <div id={titoloId} style={{ fontWeight: 700, fontSize: 'clamp(16px, 5vw, 17.5px)', lineHeight: 1.25, letterSpacing: '-0.015em' }}>
                Ciao, sono Ania 😊
                <span className="flex items-center gap-1.5" style={{ marginTop: 5, fontSize: 'clamp(12px, 3.75vw, 13.5px)', fontWeight: 400, letterSpacing: 0, opacity: 0.76 }}>
                  <span className="shrink-0"><WhatsAppIcon size={16} /></span>
                  <span>Risponde in pochi minuti • Casa Ania Affittacamere</span>
                </span>
              </div>
              <button type="button" onClick={chiudi} aria-label="Chiudi" className="ml-auto shrink-0 flex items-center justify-center" style={{ width: 44, height: 44, color: '#dfe7df' }}>
                <span className="flex size-[34px] items-center justify-center rounded-full border border-white/15 bg-white/10"><X size={20} strokeWidth={1.7} aria-hidden="true" /></span>
              </button>
            </div>
            <div style={{ padding: '13px 15px' }}>
              <p style={{ margin: '0 0 8px', fontSize: 'clamp(15px, 4.75vw, 18.5px)', fontWeight: 700, lineHeight: 1.35, letterSpacing: '-0.02em', color: VERDE }}>Quando vorresti soggiornare?</p>
              <div className="flex gap-2">
                <Campo etichetta="Arrivo" icona={<Calendar size={18} aria-hidden="true" />} testo={breve(arrivo) || 'Scegli data'}>
                  <input type="date" value={arrivo} min={oggiIso()} onChange={(e) => setArrivo(e.target.value)} aria-label="Data di arrivo" style={inputNascosto} />
                </Campo>
                <Campo etichetta="Partenza" icona={<Calendar size={18} aria-hidden="true" />} testo={breve(partenza) || 'Scegli data'}>
                  <input type="date" value={partenza} min={arrivo || oggiIso()} onChange={(e) => setPartenza(e.target.value)} aria-label="Data di partenza" style={inputNascosto} />
                </Campo>
              </div>
              <div style={{ marginTop: 8 }}>
                <div className="text-sm font-semibold mb-1 text-[#3a3a35]">Ospiti</div>
                <div className="flex items-center gap-0 rounded-[10px] border border-[#bed5c6] bg-white pl-3 pr-1 min-h-12 text-[#1f3d2f]">
                  <Users size={19} />
                  <strong className="mr-auto ml-2" aria-live="polite">{persone} {persone === '1' ? 'persona' : 'persone'}</strong>
                  {[-1, 1].map(delta => (
                    <button type="button" key={delta} className="w-10 h-11 text-xl disabled:opacity-30"
                      aria-label={delta < 0 ? 'Riduci persone' : 'Aggiungi persona'}
                      disabled={delta < 0 ? persone === '1' : persone === '4'}
                      onClick={() => setPersone(String(Number(persone) + delta))}>
                      <span className="mx-auto flex size-8 items-center justify-center rounded-full border border-[#bed5c6] bg-[#f2f7f3]">{delta < 0 ? '−' : '+'}</span>
                    </button>
                  ))}
                </div>
              </div>
              <TastoWa onClick={() => dateOk ? apri(`${href}?text=${encodeURIComponent(messaggioCamera(persone, arrivo, partenza))}`) : setMancanoDate(true)} />
              <p role="status" style={{ margin: '8px 0 0', fontSize: 'clamp(11px, 3.2vw, 13px)', color: mancanoDate && !dateOk ? VERDE : '#5a5a52', fontWeight: mancanoDate && !dateOk ? 700 : 400, textAlign: 'center' }}>
                {mancanoDate && !dateOk ? 'Scegli le date di arrivo e partenza' : 'Verifica date senza impegno • Messaggio precompilato'}
              </p>
            </div>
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
      <div style={{ fontSize: 14, fontWeight: 600, color: '#3a3a35', marginBottom: 4 }}>{etichetta}</div>
      <div className="relative flex items-center gap-1 min-[360px]:gap-2" style={{ background: '#fff', border: `1px solid ${BORDO}`, borderRadius: 10, minHeight: 48, padding: '0 10px', fontSize: 15, color: VERDE }}>
        {icona}
        <span>{testo}</span>
        {children}
      </div>
    </div>
  )
}

function TastoWa({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center justify-center gap-2"
      style={{ background: '#2d6a4f', color: '#fff', borderRadius: 11, minHeight: 56, fontWeight: 700, fontSize: 'clamp(14px, 4.2vw, 17px)', marginTop: 12, boxShadow: '0 2px 6px #193e291a' }}>
      <WhatsAppIcon size={20} /> Chiedi disponibilità su WhatsApp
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
