import Link from 'next/link'
import Image from 'next/image'
import reviews from './reviews.json'
import Reviews from './Reviews'
import './reviews.css'

export const metadata = {
  title: 'Recensioni – Casa Ania | Affittacamere a 140 m da Humanitas Rozzano',
  description:
    "Cosa dicono i nostri ospiti: recensioni raccolte su Google. Camere pulite e accoglienti a 140 metri dall'ospedale Humanitas di Rozzano.",
  alternates: { canonical: '/recensioni' },
}

export default function Page() {
  return (
    <div className="guestReviews">
      <header>
        <Link href="/">← Indietro</Link>
        <strong>
          Casa Ania<small>AFFITTACAMERE</small>
        </strong>
        <a href="https://wa.me/393427004354">WhatsApp ↗</a>
      </header>
      <main>
        <h1>
          Le parole <span>dei nostri ospiti</span>
        </h1>
        <div className="score">
          <b>5,0 / 5</b>
          <div className="stars">★★★★★</div>
          <a href="https://maps.google.com/?cid=12687762198889638693">
            {reviews.Google.length} valutazioni Google ↗
          </a>
        </div>
        <Reviews>
          <div className="photo">
            <Image
              src="/home-ania/027a47fbf0253f.webp"
              alt="Camera Allegra"
              fill
              priority
              sizes="(max-width:720px) 90vw, 470px"
            />
            <Link href="/camere/allegra">Camera Allegra ↗</Link>
          </div>
        </Reviews>
      </main>
      <footer>
        <Link href="/">← Torna alla home</Link>
        <Link className="cta" href="/prenota">
          Chiedi disponibilità →
        </Link>
      </footer>
    </div>
  )
}
