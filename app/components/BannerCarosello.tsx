'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { MapPin, Timer } from 'lucide-react'
import Link from 'next/link'

// Foto del carosello (una per camera + il terrazzo con vista Humanitas).
// Facile da cambiare: basta modificare questa lista.
// `pos`: inquadratura desktop per singola foto (solo da md in su, il mobile
// resta col crop di default). Il contenitore largo e basso mostra solo una
// fascia orizzontale della foto: la percentuale Y sceglie quale fascia.
// `soloMobile`: la foto resta nel giro solo sotto i 768px (le voci con questo
// flag devono stare in fondo alla lista, il giro desktop si ferma prima).
const fotos = [
  { src: '/camere/ritocchi-20261215/ambra/foto1.jpg', alt: 'Camera Ambra di Casa Ania', pos: 'md:object-[50%_58%]' },
  { src: '/camere/ritocchi-20261215/lena/foto13.jpg', alt: 'Camera Lena di Casa Ania', pos: 'md:object-[50%_30%]' },
  { src: '/camere/ritocchi-20261215/allegra/foto1.jpg', alt: 'Camera Allegra di Casa Ania', pos: '' },
  { src: '/camere/ritocchi-20261215/singola/amelia-banner.jpg', alt: 'Camera Amelia di Casa Ania', pos: '' },
  { src: '/camere/ritocchi-20261215/spazi-comuni/balcone-5.jpg', alt: 'Balcone con vista su Humanitas', pos: 'md:object-[50%_40%]' },
  // Dettaglio ravvicinato che a tutta larghezza regge poco: esclusa dal
  // desktop, resta nel giro mobile. Candidata a futura sostituzione.
  { src: '/camere/ritocchi-20261215/spazi-comuni/foto2.jpg', alt: 'Angolo caffè con macchina Nespresso', pos: '', soloMobile: true },
]

const fotosDesktop = fotos.filter((f) => !f.soloMobile).length

export default function BannerCarosello() {
  const [i, setI] = useState(0)
  const [reduce, setReduce] = useState(false)
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const d = window.matchMedia('(min-width: 768px)')
    setDesktop(d.matches)
    const onChange = () => setDesktop(d.matches)
    d.addEventListener('change', onChange)
    return () => d.removeEventListener('change', onChange)
  }, [])

  const count = desktop ? fotosDesktop : fotos.length

  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduce(m.matches)
    if (m.matches) return
    const t = setInterval(() => setI((x) => (x + 1) % count), 4500)
    return () => clearInterval(t)
  }, [count])

  // Se si passa a desktop mentre è visibile una foto solo-mobile
  useEffect(() => {
    if (i >= count) setI(0)
  }, [count, i])

  return (
    <div className="md:hidden home-mobile-intro">
      {/* Da md in su la hero è la composizione a due colonne in page.tsx:
          il carosello resta solo su telefono (versione «D», 16/12/2026). */}
      <section className="relative overflow-hidden bg-gray-100">
        {fotos.map((f, idx) => (
          <Image
            key={idx}
            src={f.src}
            alt={f.alt}
            fill
            sizes="100vw"
            preload={idx === 0}
            className={`object-cover ${reduce ? '' : 'kenburns'}`}
            style={{ opacity: idx === i ? 1 : 0, transition: 'opacity 900ms ease-in-out' }}
          />
        ))}
        {/* Sfumatura scura dal basso, dietro al titolo */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)' }}
          aria-hidden="true"
        />
        <div className="absolute left-5 right-5 bottom-6 z-10 hero-in">
          <p className="hm-lab" style={{ color: '#f3e3d3' }}>Casa Ania · Rozzano</p>
          <h1 className="hm-serif text-white" style={{ fontSize: '30px', lineHeight: 1.05, letterSpacing: '-0.04em', margin: 0 }}>
            A soli 140 metri da Humanitas
          </h1>
        </div>
        {!reduce && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 h-[3px] w-24 rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.35)', boxShadow: '0 1px 2px rgba(0,0,0,0.35)' }}>
            <div key={i} className="banner-progress-fill h-full rounded-full" style={{ background: '#ffffff' }} />
          </div>
        )}
      </section>
      {/* Sotto la foto: frase, distanza da Humanitas e pulsante */}
      <div className="home-m px-[18px] pt-[22px] pb-4" style={{ backgroundColor: '#f9f6f1' }}>
        <p className="text-[18px] font-normal leading-[1.35] text-center" style={{ margin: '0 0 8px', color: '#2f2f2a' }}>
          Una casa accogliente e tranquilla dove sentirti vicino a chi ami, proprio quando ne hai più bisogno.
        </p>
        <p className="home-mobile-distance">
          <span className="walk-icon" aria-hidden="true">
            <svg width="29" height="34" viewBox="0 0 29 34" fill="currentColor">
              <circle cx="16" cy="5" r="3"/>
              <path d="M5 18l2-6 7-3 5 7 5 1M14 10l-3 10 6 5 3 6M10 24l-6 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <Timer size={15} />
          </span>
          <span><strong>2 minuti a piedi</strong>da Humanitas
            <small><MapPin size={14} aria-hidden="true" />un percorso pedonale comodo e diretto</small>
          </span>
        </p>
        <div className="text-center">
          <Link href="/prenota" className="home-mobile-booking">
            CHIEDI DISPONIBILITÀ
          </Link>
        </div>
      </div>
    </div>
  )
}
