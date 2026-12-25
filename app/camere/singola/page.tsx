import RoomPage from '../RoomPage'

const PHOTOS = [
  {
    "src": "/camere/ritocchi-20261215/singola/camera-amelia-singola-scrittoio.jpg",
    "alt": "Amelia: letto singolo con comodino e scrittoio"
  },
  {
    "src": "/camere/ritocchi-20261215/singola/camera-amelia-letto-comodino.jpg",
    "alt": "Amelia: letto singolo e comodino bianco con lampada"
  },
  {
    "src": "/camere/ritocchi-20261215/singola/camera-amelia-due-letti-singoli.jpg",
    "alt": "Amelia: camera preparata con due letti singoli"
  },
  {
    "src": "/camere/ritocchi-20261215/singola/camera-amelia-armadio-tv.jpg",
    "alt": "Amelia: armadio e televisore tra i due letti"
  },
  {
    "src": "/camere/ritocchi-20261215/singola/camera-amelia-bagno-doccia.jpg",
    "alt": "Amelia: bagno in camera con lavabo e box doccia"
  },
  {
    "src": "/camere/ritocchi-20261215/singola/camera-amelia-balcone-condiviso.jpg",
    "alt": "Amelia: balcone condiviso con Lena, con sedie e tavolino",
    "caption": "Balcone in comune con la camera Lena"
  }
]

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

export default function CameraSingola() {
  return (
    <RoomPage name="Amelia" type="Camera singola" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS}
        description={DESCRIPTION} includes={INCLUDES} />
  )
}
