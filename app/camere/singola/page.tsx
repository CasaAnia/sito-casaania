'use client'
import RoomPageMobile from '../RoomPageMobile'
import RoomPageMac from '../RoomPageMac'

const PHOTOS = [1, 2, 5, 7, 10, 12]

const photoSrc = (n: number) => `/camere/ritocchi-20261215/singola/${n === 1 ? 'amelia-banner.jpg' : `foto${n}.jpg`}`

const ROOM_ID = 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1'
const BADGES = [{ icon: '🚿', text: "Bagno in camera" }, { icon: '🌿', text: "Balcone condiviso" }]
const SHORT = "Piccola, curata, silenziosa — nel cuore di Casa Ania, con vista sulla clinica Humanitas."
const PRICES = [
  { label: "1 persona", price: '€70' },
  { label: "2 persone (letto aggiuntivo)", price: '€75' },
]
const DESCRIPTION = [
  "Amelia è la camera più piccola e raccolta di Casa Ania, pensata soprattutto per chi viaggia da solo e cerca un ambiente tranquillo, semplice e curato.",
  "Ha un letto singolo e bagno privato direttamente in camera, con tutto ciò che serve per un soggiorno comodo e indipendente. All'occorrenza è possibile aggiungere un secondo letto: lo spazio diventa più intimo, ma rimane accogliente e funzionale.",
  "Amelia condivide con Lena il balcone con vista sulla clinica Humanitas, dove è possibile uscire per prendere un po' d'aria durante la giornata.",
  "Piccola nelle dimensioni, ma preparata con la stessa attenzione delle altre camere: biancheria fresca, ordine, pulizia e quella cura dei dettagli che caratterizza Casa Ania.",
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
const photoCaption = (n: number) => (n === 12 ? "Balcone in comune con la camera Lena" : undefined)

export default function CameraSingola() {
  return (
    <>
    <div className="md:hidden">
      <RoomPageMobile name="Amelia" type="Camera singola" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES} />
    </div>
    <div className="hidden md:block">
      <RoomPageMac name="Amelia" type="Camera singola" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES} />
    </div>
    </>
  )
}
