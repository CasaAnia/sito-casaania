'use client'
import RoomPageMobile from '../RoomPageMobile'
import RoomPageMac from '../RoomPageMac'

const PHOTOS = [13, 1, 4, 14, 9, 3]

const photoSrc = (n: number) => `/camere/ritocchi-20261215/lena/foto${n === 1 ? '1b' : n}.jpg`

const ROOM_ID = '19ae4611-c0a4-42ae-8530-210f9a948e9e'
const BADGES = [{ icon: '🚿', text: 'Bagno privato esterno' }, { icon: '🌿', text: 'Balcone condiviso' }]
const SHORT = 'La più spaziosa di Casa Ania — con bagno privato esterno e balcone con vista su Humanitas.'
const PRICES = [
  { label: '1–2 persone', price: '€80' },
  { label: '3 persone', price: '€90' },
  { label: '4 persone (letto aggiuntivo)', price: '€100' },
]
const DESCRIPTION = [
  "Lena è la camera più spaziosa di Casa Ania, luminosa e confortevole, ideale anche per chi soggiorna in tre o quattro persone.",
  "Il bagno è privato e ad uso esclusivo degli ospiti di Lena. Si trova all'esterno della camera, a circa un metro dalla porta, ed è chiuso a chiave: non viene condiviso con nessun altro ospite.",
  "Il letto matrimoniale è preparato con biancheria fresca e curata e, quando serve, è possibile aggiungere altri posti letto fino a ospitare quattro persone.",
  "Lena condivide con Amelia un balcone con vista sulla clinica Humanitas: un piccolo spazio dove prendere un po' d'aria e dove, qualche volta, nasce spontaneamente una chiacchiera con chi soggiorna nella camera accanto. Un dettaglio semplice che rende l'atmosfera di Casa Ania ancora più familiare.",
]
const INCLUDES = [
  'Aria condizionata e riscaldamento',
  'WiFi veloce gratuito',
  'TV',
  'Piccolo frigorifero',
  'Phon',
  'Lenzuola e 3 asciugamani (telo doccia, viso e mani)',
  'Bagno schiuma, sapone mani e carta igienica',
  'Cambio lenzuola e asciugamani ogni 4 notti con pulizia completa della camera',
]
const photoCaption = (n: number) => (n === 3 ? 'Balcone in comune con la camera Amelia' : undefined)

export default function CameraLena() {
  return (
    <>
    <div className="md:hidden">
      <RoomPageMobile name="Lena" type="Camera tripla" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES} />
    </div>
    <div className="hidden md:block">
      <RoomPageMac name="Lena" type="Camera tripla" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS.map(n => ({ src: photoSrc(n), caption: photoCaption(n) }))}
        description={DESCRIPTION} includes={INCLUDES} />
    </div>
    </>
  )
}
