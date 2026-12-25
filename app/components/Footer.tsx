import Link from 'next/link'
import './footer.css'
export default function Footer() {
  return (
    <footer className="aniaFooter">
      <div className="wrap">
        <div className="upper">
          <Link className="brand" href="/">
            Casa Ania<small>AFFITTACAMERE</small>
          </Link>
          <a
            className="address"
            href="https://www.google.com/maps/search/?api=1&query=Via+Liguria+26+Fizzonasco+Pieve+Emanuele+MI"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>
              Via Liguria 26 · Fizzonasco
              <br />
              Pieve Emanuele (MI)
            </span>
          </a>
          <div className="contacts">
            <a className="phone" href="tel:+393427004354">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 1C9 20 4 15 3 6q0-3 1-3Z" />
              </svg>
              342 700 4354
            </a>
            <a href="https://wa.me/393427004354">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M4 17a9.5 9.5 0 1 1 3 3l-5 1Z" />
                <path d="M8 8q0 6 8 8l1-2-3-1-1 1-3-3 1-1-1-3Z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} Casa Ania Rozzano</span>
          <Link className="guide" href="/dormire-vicino-humanitas">
            Guida per dormire vicino a Humanitas{' '}
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M4 12h16m-6-6 6 6-6 6" />
            </svg>
          </Link>
          <div className="links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/cookie">Cookie</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
