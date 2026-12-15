'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

type Testimonial = { name: string; rating: number; text: string }

/**
 * Slider delle recensioni, mobile-first.
 *
 * Su smartphone mostra UNA recensione alla volta: lo scorrimento usa lo
 * scroll nativo con scroll-snap, così lo swipe col dito resta fluido e
 * naturale (niente drag simulato in JS). Su desktop le card diventano tre
 * affiancate e l'eventuale quarta si raggiunge con gli stessi puntini.
 *
 * I puntini indicano la posizione: si aggiornano leggendo scrollLeft
 * (via requestAnimationFrame) e un tocco sul puntino porta alla card.
 */
export default function RecensioniSlider({
  testimonials,
  variant = 'card',
  compact = false,
}: {
  testimonials: Testimonial[]
  // 'card' è l'aspetto storico (scatole bianche, usato su mobile);
  // 'aria' è la versione desktop editoriale: niente scatole, solo
  // separatori sottili, spazio bianco e tipografia.
  variant?: 'card' | 'aria'
  compact?: boolean
}) {
  const regionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touching, setTouching] = useState(false)
  const [active, setActive] = useState(0)
  const [positions, setPositions] = useState(testimonials.length)

  // Quante "posizioni" di scorrimento esistono: su mobile una per card,
  // su desktop meno (tre card sono già in vista).
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const measure = () => {
      const step = stepWidth(track)
      const extra = Math.round((track.scrollWidth - track.clientWidth) / step)
      // Mai più puntini che recensioni (misure a zero durante il layout
      // potrebbero gonfiare il conto).
      setPositions(Math.min(testimonials.length, Math.max(1, extra + 1)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [testimonials.length])

  // Autoplay only in the compact homepage variant, while it can be read.
  useEffect(() => {
    const region = regionRef.current
    if (!compact || !region) return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    updatePreference()
    preference.addEventListener('change', updatePreference)

    let inView = false
    const updateVisibility = () => setVisible(inView && document.visibilityState === 'visible')
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.6
      updateVisibility()
    }, { threshold: 0.6 })
    observer.observe(region)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', updatePreference)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [compact])

  useEffect(() => {
    const track = trackRef.current
    if (!compact || !track || !visible || paused || reducedMotion || focused || touching || positions < 2) return
    const advance = () => {
      const step = stepWidth(track)
      // Let a native swipe or its momentum settle without interrupting it.
      if (Math.abs(track.scrollLeft - active * step) > 2) return
      const next = (active + 1) % positions
      track.scrollTo({ left: next * step, behavior: next === 0 ? 'instant' : 'smooth' })
    }
    const timer = window.setInterval(advance, 10000)
    return () => window.clearInterval(timer)
  }, [active, compact, focused, paused, positions, reducedMotion, touching, visible])

  // Il conto è banale e setState non fa nulla se il valore non cambia:
  // niente requestAnimationFrame (in schede nascoste non scatterebbe).
  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    const index = Math.min(positions - 1, Math.round(track.scrollLeft / stepWidth(track)))
    setActive(compact ? Math.max(0, index) : index)
  }

  const goTo = (i: number) => {
    const track = trackRef.current
    if (!track) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: i * stepWidth(track), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div ref={compact ? regionRef : undefined} className={compact ? "home-mobile-review-slider" : undefined}
      onFocus={compact ? (e) => setFocused(e.target.matches(':focus-visible')) : undefined}
      onBlur={compact ? (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
      } : undefined}
      onTouchStart={compact ? () => setTouching(true) : undefined}
      onTouchEnd={compact ? (e) => { if (!e.touches.length) setTouching(false) } : undefined}
      onTouchCancel={compact ? () => setTouching(false) : undefined}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className={`flex overflow-x-auto snap-x snap-mandatory scrollbar-none ${
          variant === 'aria' ? 'gap-4 md:gap-10' : 'gap-4 md:gap-7'
        } ${compact ? 'home-mobile-review-track' : ''
        }`}
        style={{ WebkitOverflowScrolling: 'touch' }}>
        {testimonials.map((t, i) => {
          const figure = (
            <figure
              key={i}
              className={
                compact
                  ? 'w-full flex flex-col'
                  : variant === 'aria'
                    ? 'snap-start shrink-0 w-full md:w-[calc((100%-5rem)/3)] flex flex-col py-2 md:border-l md:border-[#e7e2d6] md:pl-8 md:first:border-l-0 md:first:pl-0'
                    : 'snap-start shrink-0 w-full md:w-[calc((100%-3.5rem)/3)] bg-white rounded-2xl p-7 md:p-8 border border-black/[0.04] flex flex-col'
              }
              style={compact || variant === 'aria' ? undefined : { boxShadow: '0 1px 3px rgba(31,61,47,0.04)' }}>
              <p style={{ color: '#2d6a4f' }} className="text-[17px] md:text-[18px] tracking-[0.15em] mb-4" aria-label={`${t.rating} stelle su 5`}>
                {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
              </p>
              <blockquote className="text-[#3a3a35] text-[16px] md:text-[17px] leading-[1.65] mb-5">
                "{t.text}"
              </blockquote>
              <figcaption className="text-[14px] font-semibold mt-auto" style={{ color: '#1f3d2f' }}>
                — {t.name}
              </figcaption>
            </figure>
          )
          return compact ? (
            <div key={i} className="home-mobile-review-slide snap-start w-full shrink-0">
              {figure}
            </div>
          ) : figure
        })}
      </div>

      {/* Puntini: visibili solo quando c'è davvero altro da scorrere */}
      {positions > 1 && (
        <div className={`flex justify-center gap-1 ${compact ? "home-mobile-review-dots" : "mt-5"}`}>
          {Array.from({ length: positions }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Vai alla recensione ${i + 1}`}
              aria-current={i === active}
              className="p-1.5 group">
              <span
                className="block w-[7px] h-[7px] rounded-full transition-[background-color,transform] duration-200"
                style={{
                  backgroundColor: i === active ? '#2d6a4f' : 'rgba(45,106,79,0.25)',
                  transform: i === active ? 'scale(1.15)' : 'scale(1)',
                }}
              />
            </button>
          ))}
          {compact && !reducedMotion && (
            <button type="button" className="home-mobile-review-playback rounded-full text-[#2d6a4f]"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? 'Riprendi la rotazione delle recensioni' : 'Metti in pausa la rotazione delle recensioni'}>
              {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

// Larghezza di un "passo" di scorrimento: una card più il suo spazio.
function stepWidth(track: HTMLDivElement) {
  const card = track.firstElementChild as HTMLElement | null
  if (!card) return 1
  const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0
  return card.offsetWidth + gap
}
