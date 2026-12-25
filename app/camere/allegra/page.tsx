import RoomPage from '../RoomPage'

const PHOTOS = [
  {
    "src": "/camere/ritocchi-20261215/allegra/camera-allegra-matrimoniale-tavolino.jpg",
    "alt": "Allegra: letto matrimoniale e tavolino con due sedie"
  },
  {
    "src": "/camere/ritocchi-20261215/allegra/camera-allegra-letto-balconcino.jpg",
    "alt": "Allegra: letto accanto alla portafinestra del balconcino"
  },
  {
    "src": "/camere/ritocchi-20261215/allegra/camera-allegra-letto-cuscini.jpg",
    "alt": "Allegra: dettaglio dei cuscini e degli asciugamani sul letto"
  },
  {
    "src": "/camere/ritocchi-20261215/allegra/camera-allegra-tavolino-ingresso.jpg",
    "alt": "Allegra: tavolino, appendiabiti e porta di ingresso"
  },
  {
    "src": "/camere/ritocchi-20261215/allegra/camera-allegra-bagno-lavabo.jpg",
    "alt": "Allegra: bagno in camera con lavabo e specchio"
  },
  {
    "src": "/camere/ritocchi-20261215/allegra/camera-allegra-bagno-doccia.jpg",
    "alt": "Allegra: box doccia con parete a mosaico"
  }
]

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

export default function CameraAllegra() {
  return (
    <RoomPage name="Allegra" type="Camera matrimoniale" roomId={ROOM_ID} short={SHORT}
        badges={BADGES.map(b => b.text)} prices={PRICES}
        photos={PHOTOS}
        description={DESCRIPTION} includes={INCLUDES} />
  )
}
