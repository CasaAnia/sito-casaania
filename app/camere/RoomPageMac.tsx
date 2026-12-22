'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Check, MessageCircle, Phone } from 'lucide-react'
import Logo from '../components/Logo'
import Lightbox from '../components/Lightbox'
import type { RoomMobileProps } from './RoomPageMobile'

/**
 * Pagina camera SOLO per Mac (da 768 px in su), nello stile della nuova home:
 * verde #007954, titoli Aboreto, etichetta a sinistra e contenuto a destra.
 * Il telefono resta RoomPageMobile.
 */

const PHONE = '3427004354'
const PHONE_DISPLAY = '342 700 4354'
const WA_LINK = `https://wa.me/39${PHONE}`
const TEL_LINK = `tel:+39${PHONE}`
const VERDE = '#007954'
const CONTENITORE = 'max-w-[clamp(1240px,92vw,1560px)] mx-auto px-8'
const DUE_COLONNE = 'grid grid-cols-[2fr_3fr] gap-12 lg:gap-14 items-start'

export default function RoomPageMac({
  name, type, roomId, short, badges, prices, photos, description, includes,
}: RoomMobileProps) {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const prenota = `/prenota?room=${roomId}`
  const indici = photos.map((_, i) => i)
  const altre = photos.slice(1)

  return (
    <main className="home-m min-h-screen text-[#3a3a35]" style={{ backgroundColor: '#f9f6f1', fontFamily: 'var(--font-instrument), Arial, sans-serif' }}>
      <Lightbox photos={indici} current={lightbox} src={i => photos[i].src}
        caption={i => photos[i].caption}
        onClose={() => setLightbox(null)} onChange={setLightbox} />

      {/* BARRA IN ALTO */}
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

      {/* PRESENTAZIONE: testo a sinistra, foto grande a destra */}
      <section>
        <div className={`${CONTENITORE} pt-16 pb-0`}>
          <div className="grid grid-cols-[2fr_3fr] gap-12 lg:gap-14 items-center">
            <div>
              <p className="hm-lab" style={{ marginBottom: 14, fontSize: 17 }}>{type}</p>
              <h1 className="hm-serif" style={{ fontSize: 54, lineHeight: 1.05, letterSpacing: '-0.04em', color: VERDE, margin: 0 }}>{name}</h1>
              <p className="mt-5 max-w-[40ch]" style={{ fontSize: 20, lineHeight: 1.4, color: '#2f2f2a' }}>{short}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {badges.map(b => (
                  <span key={b} style={{ fontSize: 14, fontWeight: 600, background: '#e4efe6', color: VERDE, padding: '6px 12px', borderRadius: 999 }}>{b}</span>
                ))}
              </div>
              <div className="mt-6 bg-white rounded-2xl max-w-[420px]" style={{ padding: '4px 20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                {prices.map((p, i) => (
                  <div key={p.label} className="flex justify-between items-baseline"
                    style={{ gap: 10, padding: '12px 0', fontSize: 15, color: '#3a3a35', borderTop: i === 0 ? 0 : '1px solid #e7e2d6' }}>
                    <span>{p.label}</span>
                    <b className="whitespace-nowrap" style={{ fontSize: 22, color: VERDE }}>
                      {p.price} <span style={{ fontSize: 12, fontWeight: 400, color: '#7a6a58' }}>/ notte</span>
                    </b>
                  </div>
                ))}
              </div>
              <div className="mt-24">
                <Link href={prenota}
                  style={{ backgroundColor: '#ffffff', borderColor: VERDE, color: VERDE }}
                  className="inline-flex items-center border hover:bg-green-50 transition-colors font-bold px-8 h-[50px] rounded-full text-sm uppercase">
                  Chiedi disponibilità
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 cursor-pointer" onClick={() => setLightbox(0)}>
              <Image src={photos[0].src} alt={`Camera ${name}`} fill preload sizes="(min-width: 768px) 800px, 100vw" className="object-cover" />
              <span className="absolute z-10 text-white pointer-events-none"
                style={{ right: 14, top: 14, background: 'rgba(0,0,0,0.55)', fontSize: 13, fontWeight: 600, padding: '5px 10px', borderRadius: 999 }}>
                1 / {photos.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* LE FOTO */}
      <section>
        <div className={`${CONTENITORE} pt-[110px] pb-28 ${DUE_COLONNE}`}>
          <div>
            <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>Le foto</p>
            <h2 className="hm-h2" style={{ fontSize: 38, lineHeight: 1.05 }}>Guarda la camera</h2>
            <p style={{ fontSize: 15, color: '#6f6a5e', marginTop: 10 }}>Clicca una foto per vederla a schermo intero</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {altre.map((p, k) => {
              const i = k + 1
              return (
                <button key={p.src} type="button" onClick={() => setLightbox(i)}
                  aria-label={p.caption ?? `Apri la foto ${i + 1} di ${photos.length}`}
                  className="relative block overflow-hidden p-0 cursor-pointer"
                  style={{ borderRadius: 12, aspectRatio: '1/1' }}>
                  <Image src={p.src} alt={p.caption ?? `Camera ${name} ${i + 1}`} fill sizes="300px" className="object-cover" />
                  {p.caption && (
                    <span className="absolute inset-x-0 bottom-0 text-white text-center"
                      style={{ background: 'rgba(0,0,0,0.65)', fontSize: 13, padding: '5px 6px' }}>{p.caption}</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* DESCRIZIONE */}
      <section>
        <div className={`${CONTENITORE} pt-[68px] pb-28 ${DUE_COLONNE}`}>
          <div>
            <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>La camera</p>
            <h2 className="hm-h2" style={{ fontSize: 38, lineHeight: 1.05 }}>Descrizione</h2>
          </div>
          <div className="max-w-[62ch]">
            {description.map((t, i) => (
              <p key={i} className={i === 0 ? 'hm-lead' : 'hm-p'} style={{ fontSize: i === 0 ? 22 : 18, marginBottom: 14 }}>{t}</p>
            ))}
          </div>
        </div>
      </section>

      {/* OGNI SOGGIORNO INCLUDE */}
      <section>
        <div className={`${CONTENITORE} pt-[68px] pb-28 ${DUE_COLONNE}`}>
          <div>
            <p className="hm-lab" style={{ fontSize: 19, marginBottom: 8 }}>Tutto compreso</p>
            <h2 className="hm-h2" style={{ fontSize: 38, lineHeight: 1.05 }}>Ogni soggiorno include</h2>
          </div>
          <ul className="list-none p-0 m-0 max-w-[62ch]" style={{ fontSize: 18, color: '#3a3a35' }}>
            {includes.map((s, i) => (
              <li key={s} className="grid items-start" style={{ gridTemplateColumns: '30px 1fr', gap: 10, padding: '10px 0', borderTop: i === 0 ? 0 : '1px solid #e7e2d6' }}>
                <span className="flex items-center justify-center mt-[3px]" aria-hidden="true"
                  style={{ width: 22, height: 22, borderRadius: '50%', background: '#e4efe6', color: VERDE }}>
                  <Check size={13} strokeWidth={3} />
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CHIUSURA */}
      <section className="px-4" style={{ paddingTop: 0, paddingBottom: 96 }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="hm-serif" style={{ fontSize: 30, lineHeight: 1.15, letterSpacing: '-0.03em', color: VERDE, WebkitTextStroke: `0.9px ${VERDE}`, margin: '0 0 10px' }}>
            A 140 passi da chi ami
          </h2>
          <p className="hm-p" style={{ fontSize: 18 }}>Quattro camere, una casa tranquilla e Humanitas a due minuti a piedi.</p>
          <div className="mt-6">
            <Link href={prenota}
              style={{ backgroundColor: '#ffffff', borderColor: VERDE, color: VERDE }}
              className="inline-flex items-center border hover:bg-green-50 transition-colors font-bold px-8 h-[50px] rounded-full text-sm uppercase">
              Chiedi disponibilità
            </Link>
          </div>
          <p className="text-sm mt-5 mb-4" style={{ color: '#3a3a35' }}>Oppure contattaci su WhatsApp o per telefono</p>
          <div className="flex flex-col gap-3 w-[300px] max-w-full mx-auto">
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
      </section>
    </main>
  )
}
