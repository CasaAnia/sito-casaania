import RoomPage from '../RoomPage'

const PHOTOS = [
  {
    "src": "/camere/ritocchi-20261215/lena/camera-lena-tripla-balcone.jpg",
    "alt": "Lena: camera tripla con letto matrimoniale e singolo vicino al balcone"
  },
  {
    "src": "/camere/ritocchi-20261215/lena/camera-lena-matrimoniale-testiera.jpg",
    "alt": "Lena: letto matrimoniale con testiera nera e comodini"
  },
  {
    "src": "/camere/ritocchi-20261215/lena/camera-lena-matrimoniale-singolo.jpg",
    "alt": "Lena: letto matrimoniale in primo piano e letto singolo in fondo"
  },
  {
    "src": "/camere/ritocchi-20261215/lena/camera-lena-tv-scrittoio.jpg",
    "alt": "Lena: televisore e scrittoio di fronte al letto"
  },
  {
    "src": "/camere/ritocchi-20261215/lena/camera-lena-bagno-privato-esterno.jpg",
    "alt": "Lena: bagno privato esterno alla camera con lavabo e specchio"
  },
  {
    "src": "/camere/ritocchi-20261215/lena/camera-lena-balcone-condiviso.jpg",
    "alt": "Lena: balcone condiviso con Amelia, con sedie e tavolino",
    "caption": "Balcone in comune con la camera Amelia"
  }
]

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

export default function CameraLena() {
  return (
    <RoomPage name="Lena" type="Camera tripla" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS}
        description={DESCRIPTION} includes={INCLUDES} />
  )
}
