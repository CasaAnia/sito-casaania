'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

// Foto che scorrono nel riquadro grande della home sul Mac.
// Sono le stesse del carosello del telefono (senza il dettaglio del caffè).
const fotos = [
  { src: '/camere/ritocchi-20261215/ambra/camera-ambra-matrimoniale-finestra.jpg', alt: 'Camera Ambra di Casa Ania' },
  { src: '/camere/ritocchi-20261215/lena/camera-lena-tripla-balcone.jpg', alt: 'Camera Lena di Casa Ania' },
  { src: '/camere/ritocchi-20261215/allegra/camera-allegra-matrimoniale-tavolino.jpg', alt: 'Camera Allegra di Casa Ania' },
  { src: '/camere/ritocchi-20261215/singola/camera-amelia-singola-scrittoio.jpg', alt: 'Camera Amelia di Casa Ania' },
  { src: '/camere/ritocchi-20261215/spazi-comuni/balcone-5.jpg', alt: 'Balcone con vista su Humanitas' },
]

export default function FotoCaroselloMac() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (m.matches) return
    const t = setInterval(() => setI((x) => (x + 1) % fotos.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      {fotos.map((f, idx) => (
        <Image
          key={f.src}
          src={f.src}
          alt={f.alt}
          fill
          sizes="(min-width: 768px) 800px, 100vw"
          preload={idx === 0}
          className="object-cover"
          style={{ opacity: idx === i ? 1 : 0, transition: 'opacity 2000ms ease-in-out' }}
        />
      ))}
    </>
  )
}
