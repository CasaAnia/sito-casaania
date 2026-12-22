'use client'
import RoomPageMobile from '../RoomPageMobile'
import RoomPageMac from '../RoomPageMac'

const PHOTOS = [1, 4, 2, 3, 7, 8]

const photoSrc = (n: number) => `/camere/ritocchi-20261215/allegra/foto${n}.jpg`

const ROOM_ID = 'bfe8414c-97de-4aae-96c0-c6b0225d1a05'
const BADGES = [{ icon: '🚿', text: "Bagno in camera" }, { icon: '🌿', text: "Balconcino" }]
const SHORT = "Luminosa, con bagno in camera e balconcino tutto per sé."
const PRICES = [
  { label: "1–2 persone", price: '€80' },
  { label: "3 persone (letto aggiuntivo)", price: '€90' },
]
const DESCRIPTION = [
  "Allegra è una camera matrimoniale luminosa e accogliente, con bagno privato in camera e un balconcino tutto per sé.",
  "Il balconcino è ad uso esclusivo degli ospiti di Allegra: un piccolo spazio privato dove prendere un po' d'aria e concedersi un momento di tranquillità dopo una giornata fuori.",
  "Il letto matrimoniale è preparato con biancheria fresca e curata e la camera può ospitare una o due persone; all'occorrenza è possibile aggiungere un terzo letto. Un ambiente semplice e confortevole, pensato per far sentire a casa fin dal primo momento.",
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

export default function CameraAllegra() {
  return (
    <>
    <div className="md:hidden">
      <RoomPageMobile name="Allegra" type="Camera matrimoniale" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES} />
    </div>
    <div className="hidden md:block">
      <RoomPageMac name="Allegra" type="Camera matrimoniale" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES} />
    </div>
    </>
  )
}
