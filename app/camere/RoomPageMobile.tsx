'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Check } from 'lucide-react'
import Logo from '../components/Logo'
import Lightbox from '../components/Lightbox'
import WhatsAppFab from '../components/WhatsAppFab'

/**
 * Pagina camera SOLO per telefono (sotto 768 px), stesso stile della home da telefono.
 * Il computer resta quello di sempre: ogni page.tsx mostra questo blocco con `md:hidden`.
 */

const PHONE = '3427004354'
const WA_LINK = `https://wa.me/39${PHONE}`
const TEL_LINK = `tel:+39${PHONE}`
const WA_CHECKIN_LINK = `${WA_LINK}?text=${encodeURIComponent('Ciao Ania! Ho una prenotazione a Casa Ania e penso di arrivare dopo le 20:00. Possiamo organizzarci per il check-in? Grazie!')}`

export type RoomMobilePhoto = { src: string; caption?: string }

export type RoomMobileProps = {
  name: string
  type: string
  roomId: string
  short: string
  badges: string[]
  prices: { label: string; price: string }[]
  photos: RoomMobilePhoto[]
  description: string[]
  includes: string[]
}

export default function RoomPageMobile({
  name, type, roomId, short, badges, prices, photos, description, includes,
}: RoomMobileProps) {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const prenota = `/prenota?room=${roomId}`
  const indici = photos.map((_, i) => i)
  const altre = photos.slice(1)

  return (
    <main className="home-m min-h-screen overflow-x-clip" style={{ backgroundColor: '#f9f6f1' }}>
      <Lightbox photos={indici} current={lightbox} src={i => photos[i].src}
        caption={i => photos[i].caption}
        onClose={() => setLightbox(null)} onChange={setLightbox} />

      {/* BARRA IN ALTO */}
      <header className="sticky top-0 z-40 grid items-center bg-white"
        style={{ gridTemplateColumns: '44px 1fr auto', gap: '6px', padding: '10px 12px 10px 6px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        <Link href="/" aria-label="Indietro"
          className="flex items-center justify-center"
          style={{ width: 44, height: 44, fontSize: 30, lineHeight: 1, color: '#1f3d2f' }}>
          ‹
        </Link>
        <Link href="/" className="justify-self-start">
          <Logo taglineMobileHome />
        </Link>
        <Link href={prenota} className="home-mobile-booking home-mobile-booking--header uppercase">
          Chiedi disponibilità
        </Link>
      </header>

      {/* FOTO GRANDE */}
      <div className="relative cursor-pointer" style={{ height: 340 }} onClick={() => setLightbox(0)}>
        <Image src={photos[0].src} alt={`Camera ${name}`} fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, transparent 45%, rgba(0,0,0,0.55))' }} />
        <span className="absolute z-10 text-white pointer-events-none"
          style={{ right: 12, top: 12, background: 'rgba(0,0,0,0.55)', fontSize: 13, fontWeight: 600, padding: '5px 10px', borderRadius: 999 }}>
          1 / {photos.length}
        </span>
        <div className="absolute z-10 pointer-events-none text-white" style={{ left: 18, right: 18, bottom: 22 }}>
          <p className="hm-lab" style={{ color: '#f3e3d3', marginBottom: 4 }}>{type}</p>
          <h1 className="hm-serif" style={{ fontSize: 40, lineHeight: 1, letterSpacing: '-0.04em', margin: 0 }}>{name}</h1>
        </div>
      </div>

      {/* FRASE, ETICHETTE, PREZZI */}
      <section className="text-center" style={{ padding: '20px 18px 0' }}>
        <p className="hm-lead" style={{ fontWeight: 500 }}>{short}</p>
        <div className="flex flex-wrap justify-center" style={{ gap: 8, margin: '4px 0 16px' }}>
          {badges.map(b => (
            <span key={b} style={{ fontSize: 14, fontWeight: 600, background: '#e4efe6', color: '#2d6a4f', padding: '6px 12px', borderRadius: 999 }}>{b}</span>
          ))}
        </div>
        <div className="text-left" style={{ background: '#fff', borderRadius: 16, padding: '4px 16px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          {prices.map((p, i) => (
            <div key={p.label} className="flex justify-between items-baseline"
              style={{ gap: 10, padding: '11px 0', fontSize: 15, color: '#3a3a35', borderTop: i === 0 ? 0 : '1px solid #e7e2d6' }}>
              <span>{p.label}</span>
              <b className="whitespace-nowrap" style={{ fontSize: 20, color: '#2d6a4f' }}>
                {p.price} <span style={{ fontSize: 12, fontWeight: 400, color: '#7a6a58' }}>/ notte</span>
              </b>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16 }}>
          <Link href={prenota} className="home-mobile-booking uppercase">Verifica disponibilità</Link>
        </div>
      </section>

      {/* LE FOTO */}
      <section style={{ padding: '36px 18px 0' }}>
        <p className="hm-lab">Le foto</p>
        <h2 className="hm-h2" style={{ fontSize: 26 }}>Guarda la camera</h2>
        <div className="grid grid-cols-2" style={{ gap: 8, marginTop: 4 }}>
          {altre.map((p, k) => {
            const i = k + 1
            const larga = k === altre.length - 1 && altre.length % 2 === 1
            return (
              <button key={p.src} type="button" onClick={() => setLightbox(i)}
                aria-label={p.caption ?? `Apri la foto ${i + 1} di ${photos.length}`}
                className={`relative block overflow-hidden p-0 ${larga ? 'col-span-2' : ''}`}
                style={{ borderRadius: 12, aspectRatio: larga ? '16/10' : '1/1' }}>
                <Image src={p.src} alt={p.caption ?? `Camera ${name} ${i + 1}`} fill sizes="50vw" className="object-cover" />
                {p.caption && (
                  <span className="absolute inset-x-0 bottom-0 text-white text-center"
                    style={{ background: 'rgba(0,0,0,0.65)', fontSize: 13, padding: '5px 6px' }}>{p.caption}</span>
                )}
              </button>
            )
          })}
        </div>
        <p className="text-center" style={{ fontSize: 14, color: '#6f6a5e', marginTop: 8 }}>Tocca una foto per vederla a schermo intero</p>
      </section>

      {/* DESCRIZIONE */}
      <section style={{ padding: '36px 18px 0' }}>
        <p className="hm-lab">La camera</p>
        <h2 className="hm-h2" style={{ fontSize: 26 }}>Descrizione</h2>
        {description.map((t, i) => (
          <p key={i} className={i === 0 ? 'hm-lead' : 'hm-p'}>{t}</p>
        ))}
      </section>

      {/* OGNI SOGGIORNO INCLUDE */}
      <section style={{ padding: '36px 18px 0' }}>
        <p className="hm-lab">Tutto compreso</p>
        <h2 className="hm-h2" style={{ fontSize: 26 }}>Ogni soggiorno include</h2>
        <ul className="list-none p-0" style={{ margin: '6px 0 0' }}>
          {includes.map((s, i) => (
            <li key={s} className="grid" style={{ gridTemplateColumns: '26px 1fr', gap: 8, padding: '9px 0', borderTop: i === 0 ? 0 : '1px solid #e7e2d6', color: '#3a3a35' }}>
              <span className="flex items-center justify-center" aria-hidden="true"
                style={{ width: 22, height: 22, borderRadius: '50%', background: '#e4efe6', color: '#2d6a4f', marginTop: 1 }}>
                <Check size={13} strokeWidth={3} />
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FASCIA VERDE */}
      <section style={{ background: '#1f3d2f', marginTop: 40, padding: '34px 18px' }}>
        <p className="hm-serif text-center text-white" style={{ fontSize: 21, lineHeight: 1.25, letterSpacing: '-0.03em', margin: 0 }}>
          Quando desideri stare vicino a chi ami nei momenti difficili.
        </p>
      </section>

      {/* CHIUSURA (come la home da telefono) */}
      <section className="bg-white text-center" style={{ padding: '36px 18px 40px' }}>
        <h2 className="hm-serif" style={{ fontSize: 24, lineHeight: 1.15, letterSpacing: '-0.03em', color: '#2d6a4f', margin: '0 0 10px' }}>
          A 140 passi da chi ami.
        </h2>
        <p className="hm-p">Quattro camere, una casa tranquilla e Humanitas a due minuti a piedi.</p>
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="home-mobile-whatsapp">
          Scrivici su WhatsApp
        </a>
        <p className="hm-p" style={{ fontSize: 15, marginTop: 12 }}>
          Oppure chiamaci al <a className="hm-link" href={TEL_LINK}>342 700 4354</a>
        </p>
        <hr style={{ border: 0, borderTop: '1px solid #e7e2d6', margin: '28px 0' }} />
        <p style={{ fontWeight: 700, fontSize: 18, color: '#2f2f2a', margin: '0 0 6px' }}>Sei già stato nostro ospite?</p>
        <p className="hm-p">La tua recensione può essere utile a chi sta cercando un posto vicino a Humanitas.</p>
        <a href="https://maps.google.com/?cid=12687762198889638693" target="_blank" rel="noopener noreferrer" className="home-mobile-booking">
          Lascia una recensione su Google
        </a>
      </section>

      {/* TASTO WHATSAPP (come la home), nascosto con il visore foto aperto */}
      {lightbox === null && <WhatsAppFab href={WA_LINK} checkinHref={WA_CHECKIN_LINK} />}
    </main>
  )
}
