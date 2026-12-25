'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useRef, useState } from 'react'
import './room-mobile.css'

export type RoomMobilePhoto = { src: string; alt?: string; caption?: string }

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
  serviceIcons?: string[]
  related?: React.ReactNode
}

const rooms = [
  ['Ambra', 'ambra', 3], ['Allegra', 'allegra', 3],
  ['Lena', 'lena', 4], ['Amelia', 'singola', 2],
] as const

export default function RoomPageMobile({
  name, type, roomId, badges, prices, photos, description, includes, serviceIcons, related,
}: RoomMobileProps) {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<{x:number,y:number} | null>(null)
  const step = (delta:number) => setIndex(i => (i + delta + photos.length) % photos.length)
  const photo = photos[index]
  const gestures = {
    onTouchStart(e: React.TouchEvent) {
      const t = e.touches[0]
      start.current = e.touches.length === 1 ? {x:t.clientX,y:t.clientY} : null
    },
    onTouchEnd(e: React.TouchEvent) {
      if (!start.current) return
      const t = e.changedTouches[0]
      const dx = t.clientX - start.current.x
      if (Math.abs(dx) > Math.max(45, Math.abs(t.clientY - start.current.y))) step(dx < 0 ? 1 : -1)
      start.current = null
    },
  }
  const controls = <div className="tools">
    <button aria-label="Precedente" onClick={()=>step(-1)}>←</button>
    <span aria-live="polite">{photo.caption || (index+1)+' / '+photos.length}</span>
    <button aria-label="Successiva" onClick={()=>step(1)}>→</button>
  </div>
  const alt = photo.alt || photo.caption || name + ', foto ' + (index+1)
  return <div className="roomMobile" onKeyDown={e=>{
    if(e.key==='ArrowRight') step(1)
    if(e.key==='ArrowLeft') step(-1)
  }}>
    <header>
      <Link className="logo" href="/#camere">Casa Ania<small>AFFITTACAMERE</small></Link>
      <nav>{rooms.map(([label, slug])=><a key={slug} href={'/camere/'+slug}
        className={label===name?'active':''} aria-current={label===name?'page':undefined}>{label}</a>)}</nav>
      <Link className="md:hidden" href="/#camere">← Tutte le camere</Link>
      <Link className="roomBack hidden md:inline-flex" href="/#camere"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
          if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
            event.preventDefault()
            history.back()
          }
        }}>← Indietro</Link>
    </header>
    <main>
      <section className="hero">
        <div>
          <div className="stage" {...gestures}>
            <button aria-label="Ingrandisci la foto" onClick={()=>dialog.current?.showModal()}>
              <Image src={photo.src} alt={alt} width={1200} height={900} sizes={related ? "(max-width:767px) 91vw, 57vw" : "(max-width:767px) 91vw, 1px"}/>
            </button>
            <span>⤢ &nbsp; Ingrandisci</span>
          </div>
          <div className="thumbs">{photos.map((item,i)=><button key={item.src} aria-pressed={i===index}
            aria-label={'Foto '+(i+1)} onClick={()=>setIndex(i)}>
            <Image src={item.src} alt="" width={192} height={144} sizes="14vw"/>
          </button>)}</div>
          {controls}
        </div>
        <div className="info">
          <div className="title"><div className="label">{type}</div><h1>{name}</h1></div>
          <div>
            <div className="fact"><svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M16 4q6 4 0 7m2 3q4 1 4 7"/></svg>Fino a {rooms.find(r=>r[0]===name)?.[2]} ospiti</div>
            <div className="fact"><svg viewBox="0 0 24 24"><path d="M3 21V6q0-6 7-3l2 2M8 10a6 6 0 0 1 12 0ZM10 14v1m4-1v1m4-1v1m-8 4v1m4-1v1m4-1v1"/></svg>{badges.map(b=>b==='Balconcino'?'Balconcino privato':b).join(' · ')}</div>
          </div>
          <div className="rates"><span className="label">Tariffe per notte</span>
            {prices.map(p=><div key={p.label}>{p.label}<strong>{p.price.replace('€','')} €</strong></div>)}
          </div>
          <a className="cta" href={'/prenota?room='+roomId}>Verifica disponibilità per {name}</a>
          <div className="contact"><a href="https://wa.me/393427004354">Scrivi su WhatsApp</a> &nbsp; · &nbsp; <a href="tel:+393427004354">342 700 4354</a></div>
        </div>
      </section>
      <section className="details">
        <div><h2>La camera</h2>{description.map(d=><p key={d}>{d}</p>)}</div>
        <div><h2>Cosa trovi in camera</h2><ul>{includes.map((d,i)=><li className={serviceIcons?'amenity':undefined} key={d}>
          {serviceIcons && <svg className="hidden md:block" aria-hidden="true" viewBox="0 0 24 24"><path strokeLinejoin="round" d={serviceIcons[i]}/></svg>}{d}
        </li>)}</ul></div>
      </section>
      <section id="humanitas">
        <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M37 18c0 10-13 22-13 22S11 28 11 18a13 13 0 1 1 26 0Z"/>
          <circle cx="24" cy="18" r="4.8"/>
          <path d="M12 37C1 42 13 45 24 45s23-3 12-8"/>
        </svg>
        <div>
          <h2>A due passi da Humanitas</h2>
          <p>Da Casa Ania alla palazzina 8 dell’ospedale Humanitas di Rozzano sono circa <b>140 metri</b>, appena <b>2 minuti a piedi</b>.</p>
          <Link href="/dormire-vicino-humanitas">Come arrivare e dove parcheggiare <span>→</span>
          </Link>
        </div>
      </section>
      {related}
    </main>
    <footer><Link href="/#camere">← Tutte le camere</Link>Via Liguria 26 · Fizzonasco, Pieve Emanuele<a href="/info">Info utili →</a>
      <div className="legal"><a href="/privacy">Privacy</a><a href="/cookie">Cookie</a><a href="/dormire-vicino-humanitas">Guida</a></div>
    </footer>
    <dialog ref={dialog} aria-label={'Galleria '+name} {...gestures}>
      <button id="closePic" aria-label="Chiudi" onClick={()=>dialog.current?.close()}>×</button>
      <Image src={photo.src} alt={alt} width={1600} height={1200} sizes="100vw"/>
      {controls}
    </dialog>
  </div>
}
