'use client'
import Link from 'next/link'
import Image from 'next/image'
import Logo from '../../components/Logo'
import Lightbox from '../../components/Lightbox'
import { useState } from 'react'

const PHONE = '3427004354'
const PHONE_DISPLAY = '342 700 4354'
const WA_LINK = `https://wa.me/39${PHONE}`
const TEL_LINK = `tel:+39${PHONE}`
const PHOTOS = [13, 1, 4, 14, 9, 3]

const photoSrc = (n: number) => `/camere/ritocchi-20261215/lena/foto${n === 1 ? '1b' : n}.jpg`

export default function CameraLena() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <main className="min-h-screen text-[#3a3a35]" style={{ backgroundColor: '#f9f6f1' }}>

      {/* LIGHTBOX */}
      <Lightbox photos={PHOTOS} current={lightbox} src={photoSrc}
        caption={n => n === 3 ? "Balcone in comune con la camera Amelia" : undefined}
        onClose={() => setLightbox(null)} onChange={setLightbox} />

      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 grid grid-cols-[auto_1fr_auto] items-center gap-2">
          <Link href="/" className="justify-self-start text-green-800 font-bold hover:text-green-600 transition-colors whitespace-nowrap">
            ← Indietro
          </Link>
          <Link href="/" className="justify-self-center">
            <Logo compactOnMobile />
          </Link>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
            className="justify-self-end bg-green-700 hover:bg-green-800 transition-colors text-white text-xs font-semibold px-4 py-3 rounded-full tracking-widest uppercase whitespace-nowrap">
            WhatsApp
          </a>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">

        <h1 className="text-3xl font-semibold text-[#3a3a35] mb-2 tracking-[-0.01em]">Lena</h1>
        <div className="flex gap-2 mb-3">
          <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full">🚿 Bagno esterno</span>
          <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full">🌿 Balcone condiviso</span>
        </div>
        <p className="text-[#3a3a35] text-lg mb-5">La più spaziosa di Casa Ania — con bagno privato esterno e balcone con vista su Humanitas.</p>
        <div className="border-t border-gray-200 pt-4 mb-8 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-4">
          <div>
            <p className="text-sm text-[#3a3a35]">1–2 persone</p>
            <p className="text-2xl font-semibold text-[#1f3d2f] mt-1">€80 <span className="text-xs font-normal text-[#6f6a5e]">/ notte</span></p>
          </div>
          <div>
            <p className="text-sm text-[#3a3a35]">3 persone</p>
            <p className="text-2xl font-semibold text-[#1f3d2f] mt-1">€90 <span className="text-xs font-normal text-[#6f6a5e]">/ notte</span></p>
          </div>
          <div>
            <p className="text-sm text-[#3a3a35]">4 persone (letto aggiuntivo)</p>
            <p className="text-2xl font-semibold text-[#1f3d2f] mt-1">€100 <span className="text-xs font-normal text-[#6f6a5e]">/ notte</span></p>
          </div>
        </div>

        <div className="relative h-80 md:h-[500px] overflow-hidden mb-4 cursor-pointer -mx-4 bg-gray-100"
          onClick={() => setLightbox(PHOTOS[0])}>
          <Image src={photoSrc(PHOTOS[0])} alt="Camera Lena" fill preload sizes="(min-width: 896px) 896px, 100vw" className="object-contain" />
        </div>

        <div className="grid grid-cols-2 mb-8 -mx-4">
          {PHOTOS.slice(1).map(n => (
            <div key={n} className="relative overflow-hidden cursor-pointer" style={{ aspectRatio: '1/1' }}
              onClick={() => setLightbox(n)}>
              <Image src={photoSrc(n)} alt={n === 3 ? "Balcone in comune con la camera Amelia" : `Camera Lena ${n}`} fill sizes="(min-width: 896px) 448px, 50vw" className="object-cover" />
              {n === 3 && (
                <span className="absolute inset-x-0 bottom-0 bg-black/70 px-2 py-1 text-center text-xs text-white">Balcone in comune con la camera Amelia</span>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mb-8">
          <Link href="/prenota?room=19ae4611-c0a4-42ae-8530-210f9a948e9e"
            className="inline-block bg-green-700 hover:bg-green-800 transition-colors text-white font-bold px-8 py-3 rounded-full text-sm uppercase">
            Chiedi disponibilità
          </Link>
        </div>

        <div className="border-t border-gray-200 pt-8 mb-8">
          <h2 className="text-xl font-semibold mb-3 text-[#3a3a35]">Descrizione</h2>
          <p className="text-[#3a3a35] leading-relaxed text-lg mb-3">
            Lena è la camera più spaziosa di Casa Ania, luminosa e confortevole, ideale anche per chi soggiorna in tre o quattro persone.
          </p>
          <p className="text-[#3a3a35] leading-relaxed text-lg mb-3">
            Il bagno è privato e ad uso esclusivo degli ospiti di Lena. Si trova all'esterno della camera, a circa un metro dalla porta, ed è chiuso a chiave: non viene condiviso con nessun altro ospite.
          </p>
          <p className="text-[#3a3a35] leading-relaxed text-lg mb-3">
            Il letto matrimoniale è preparato con biancheria fresca e curata e, quando serve, è possibile aggiungere altri posti letto fino a ospitare quattro persone.
          </p>
          <p className="text-[#3a3a35] leading-relaxed text-lg">
            Lena condivide con Amelia un balcone con vista sulla clinica Humanitas: un piccolo spazio dove prendere un po' d'aria e dove, qualche volta, nasce spontaneamente una chiacchiera con chi soggiorna nella camera accanto. Un dettaglio semplice che rende l'atmosfera di Casa Ania ancora più familiare.
          </p>
        </div>

        <div className="border-t border-gray-200 pt-8 mb-8">
          <h2 className="text-xl font-semibold mb-3 text-[#3a3a35]">Ogni soggiorno include</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#3a3a35] text-lg">
            {[
              '✓ Bagno privato esterno (esclusivo)',
              '✓ Balcone con vista su Humanitas',
              '✓ Aria condizionata e riscaldamento',
              '✓ WiFi veloce gratuito',
              '✓ TV',
              '✓ Piccolo frigorifero',
              '✓ Phon',
              '✓ Lenzuola e 3 asciugamani (telo doccia, viso e mani)',
              '✓ Bagno schiuma, sapone mani e carta igienica',
              '✓ Cambio lenzuola e asciugamani ogni 4 notti con pulizia completa della camera',
            ].map(s => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl p-6 text-center">
          <p style={{ color: '#2d6a4f' }} className="text-lg font-semibold uppercase tracking-wider mb-2">Verifica la disponibilità</p>
          <p className="text-sm text-[#3a3a35] mb-5">Contattaci su WhatsApp o per telefono</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="bg-green-700 hover:bg-green-800 transition-colors text-white font-bold px-6 py-3 rounded-full text-lg">
              💬 WhatsApp
            </a>
            <a href={TEL_LINK}
              className="border border-gray-300 text-[#1f3d2f] font-bold px-6 py-3 rounded-full text-lg">
              📞 {PHONE_DISPLAY}
            </a>
          </div>
        </div>

      </div>

      <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
        className="md:hidden fixed bottom-5 right-5 z-50 bg-green-700 hover:bg-green-800 transition-colors text-white rounded-full w-14 h-14 flex items-center justify-center text-2xl shadow-lg wa-pulse">
        💬
      </a>
    </main>
  )
}
