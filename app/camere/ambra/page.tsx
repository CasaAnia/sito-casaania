'use client'
import RoomPageMobile from '../RoomPageMobile'
import RoomPageMac from '../RoomPageMac'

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
    <>
    <div className="md:hidden">
      <RoomPageMobile name="Ambra" type="Camera matrimoniale" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES} />
    </div>
    <div className="hidden md:block">
      <RoomPageMac name="Ambra" type="Camera matrimoniale" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES} />
    </div>
    </>
  )
}
