'use client'
import { useState, useEffect, useRef } from 'react'
import reviews from './reviews.json'

const google = reviews.Google.map((r) => ({ ...r, source: 'Google' }))
const trip = reviews.TripAdvisor.map((r) => ({ ...r, source: 'TripAdvisor' }))
const filters = [
  { name: 'Tutte', items: [...google, ...trip] },
  { name: 'Google', items: google },
  { name: 'TripAdvisor', items: trip },
]

function Stars({ rating }: { rating: number }) {
  return (
    <div className="stars" role="img" aria-label={rating + ' stelle su 5'}>
      {'★'.repeat(rating)}
      {'☆'.repeat(5 - rating)}
    </div>
  )
}
function Featured({ text, rating }: { text: string; rating: number }) {
  const ref = useRef<HTMLQuoteElement>(null)
  const [reading, setReading] = useState('short')
  useEffect(() => {
    const q = ref.current!
    function update() {
      setReading(
        q.scrollHeight <= q.clientHeight + 1
          ? 'short'
          : q.scrollTop + q.clientHeight >= q.scrollHeight - 2
            ? 'end'
            : 'more',
      )
    }
    const observer = new ResizeObserver(update)
    observer.observe(q)
    q.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      q.removeEventListener('scroll', update)
    }
  }, [])
  return (
    <>
      <div id="featured" aria-live="polite">
        <Stars rating={rating} />
        <blockquote ref={ref} tabIndex={0}>
          «{text}»
        </blockquote>
      </div>
      <button
        id="continue"
        style={{ visibility: reading === "short" ? "hidden" : "visible" }}
        onClick={() => {
          const q = ref.current!
          q.scrollTo({
            top: reading === 'end' ? 0 : q.scrollTop + q.clientHeight - 36,
            behavior: 'smooth',
          })
        }}
      >
        {reading === 'end' ? 'Torna all’inizio ↑' : 'Continua a leggere ↓'}
      </button>
    </>
  )
}
export default function Reviews({ children }: { children: React.ReactNode }) {
  const [filter, setFilter] = useState(0)
  const [pos, setPos] = useState(0)
  const list = filters[filter].items
  const current = list[pos]
  function move(n: number) {
    setPos((p) => (p + n + list.length) % list.length)
  }
  return (
    <>
      <div className="hero">
        {children}
        <aside>
          <Featured key={current.name} {...current} />
          <div className="by">
            <div id="author">
              <b>{current.name}</b>
              <em>{current.source}</em>
            </div>
            <div className="arrows">
              <button
                aria-label="Recensione precedente"
                onClick={() => move(-1)}
              >
                ←
              </button>
              <button
                aria-label="Recensione successiva"
                onClick={() => move(1)}
              >
                →
              </button>
            </div>
          </div>
        </aside>
      </div>
      <div className="tools">
        <nav aria-label="Filtra recensioni">
          {filters.map(({ name, items }, i) => (
            <button
              key={name}
              aria-pressed={i === filter}
              onClick={() => {
                setFilter(i)
                setPos(0)
              }}
            >
              {name} · {items.length}
            </button>
          ))}
        </nav>
        <small>25 delle 27 valutazioni Google includono un commento.</small>
      </div>
      <div className="grid">
        {list
          .filter((r) => r !== current)
          .map((r) => (
            <article key={r.name}>
              <Stars rating={r.rating} />
              <p>{r.text}</p>
              <div className="by">
                <b>{r.name}</b>
                <em>{r.source}</em>
              </div>
            </article>
          ))}
      </div>
    </>
  )
}
