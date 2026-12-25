import RoomPage from '../RoomPage'

const PHOTOS = [
  {
    "src": "/camere/ritocchi-20261215/ambra/camera-ambra-matrimoniale-finestra.jpg",
    "alt": "Ambra: letto matrimoniale tra due comodini, accanto alla finestra"
  },
  {
    "src": "/camere/ritocchi-20261215/ambra/camera-ambra-tv-scrittoio.jpg",
    "alt": "Ambra: televisore a parete, scrittoio e armadio"
  },
  {
    "src": "/camere/ritocchi-20261215/ambra/camera-ambra-letto-asciugamani.jpg",
    "alt": "Ambra: letto con asciugamani piegati e lampade accese"
  },
  {
    "src": "/camere/ritocchi-20261215/ambra/camera-ambra-bagno-lavabo.jpg",
    "alt": "Ambra: bagno in camera con lavabo, specchio e finestra"
  },
  {
    "src": "/camere/ritocchi-20261215/ambra/camera-ambra-bagno-doccia.jpg",
    "alt": "Ambra: doccia con tenda e scaldasalviette"
  },
  {
    "src": "/camere/ritocchi-20261215/ambra/camera-ambra-vista-finestra.jpg",
    "alt": "Ambra: vista dalla finestra sugli edifici e sul verde circostante"
  }
]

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

export default function CameraAmbra() {
  return (
    <RoomPage name="Ambra" type="Camera matrimoniale" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS}
        description={DESCRIPTION} includes={INCLUDES} />
  )
}
