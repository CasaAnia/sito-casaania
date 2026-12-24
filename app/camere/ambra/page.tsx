'use client'
import RoomPageMobile from '../RoomPageMobile'
import Image from 'next/image'
import './ambra.css'

const PHOTOS = [1, 3, 2, 5, 8, 10]

const photoSrc = (n: number) => `/camere/ritocchi-20261215/ambra/foto${n}.jpg`

const ROOM_ID = '6a8870ce-be2b-41d9-971e-5c833a85eb4a'
const BADGES = [{ icon: '🚿', text: "Bagno in camera" }]
const SHORT = "Luminosa, tranquilla, dai toni caldi."
const PRICES = [
  { label: "1–2 persone", price: '€80' },
  { label: "3 persone (letto aggiuntivo)", price: '€90' },
]
const DESCRIPTION = [
  "Ambra è una camera matrimoniale luminosa e tranquilla, caratterizzata da toni caldi e da un'atmosfera raccolta e accogliente.",
  "Ha un bagno privato direttamente in camera e può ospitare comodamente una o due persone; all'occorrenza è possibile aggiungere un terzo letto.",
  "Il letto matrimoniale è preparato con biancheria fresca e curata, lenzuola morbide e tutto ciò che serve per ritrovare, anche lontano da casa, un ambiente ordinato, confortevole e piacevole in cui rientrare.",
]
const INCLUDES = [
  "Aria condizionata e riscaldamento",
  "WiFi veloce gratuito",
  "TV",
  "Piccolo frigorifero",
  "Phon",
  "Lenzuola e 3 asciugamani (telo doccia, viso e mani)",
  "Bagno schiuma, sapone mani e carta igienica",
  "Cambio lenzuola e asciugamani ogni 4 notti con pulizia completa della camera",
]
const photoCaption = (n: number): string | undefined => (n < 0 ? '' : undefined)

export default function CameraAmbra() {
  return (
    <div className="ambraPage">
      <RoomPageMobile name="Ambra" type="Camera matrimoniale" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES}
        serviceIcons={icons}
        related={<section className="others hidden md:block">
          <h2>Le altre camere</h2>
          <div>{alternatives.map(([name,slug,file,price])=>(
            <a key={slug} href={'/camere/'+slug}>
              <Image src={'/camere/ritocchi-20261215/'+slug+'/'+file} width={640} height={480} sizes="30vw" alt={name}/>
              <span>{name} ↗</span><small>da {price} € / notte</small>
            </a>
          ))}</div>
        </section>}
      />
    </div>
  )
}

const alternatives = [
  ['Allegra','allegra','foto1.jpg',80],
  ['Lena','lena','foto13.jpg',80],
  ['Amelia','singola','amelia-banner.jpg',70],
] as const
const icons = [
  'M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3',
  'M2 8Q12 0 22 8M5 12q7-6 14 0M8 16q4-4 8 0M12 20h.1',
  'M2 4h20v14H2zM8 21h8M12 18v3',
  'M5 2h14v20H5zM5 10h14M8 6v1M8 13v3',
  'M3 6l14-3v11L3 11zM8 12l2 9h4l-2-8M20 6h2M20 10h2',
  'M4 20V6a3 3 0 0 1 6 0v14zM7 3h10q3 0 3 3v10H10M10 13h10',
  'M5 21V10q0-3 3-3h8q3 0 3 3v11zM12 7V3M8 3h9l2 2M5 12h14M5 17h14',
  'M3 12a9 9 0 1 0 3-7L3 8M3 3v5h5M12 7v5l4 2',
]
