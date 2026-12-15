'use client'

import Image from 'next/image'

/**
 * Visore foto a schermo intero. Si naviga toccando la metà sinistra (indietro)
 * o la metà destra (avanti) — non solo le freccine. La ✕ in alto a destra chiude.
 * `src(n)` costruisce il percorso della foto n (così ogni camera gestisce i suoi
 * nomi file, incluso il caso speciale di Lena dove la foto 1 è "foto1b.jpg").
 */
export default function Lightbox({
  photos,
  current,
  src,
  caption,
  onClose,
  onChange,
}: {
  photos: number[]
  current: number | null
  src: (n: number) => string
  caption?: (n: number) => string | undefined
  onClose: () => void
  onChange: (n: number) => void
}) {
  if (current === null) return null
  const idx = photos.indexOf(current)
  const goPrev = () => onChange(photos[idx > 0 ? idx - 1 : photos.length - 1])
  const goNext = () => onChange(photos[idx < photos.length - 1 ? idx + 1 : 0])

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" onClick={onClose}>
      <Image src={src(current)} alt={caption?.(current) ?? ""} fill sizes="100vw" className="object-contain pointer-events-none select-none" />

      {caption?.(current) && (
        <p className="absolute bottom-4 z-10 rounded bg-black/75 px-3 py-2 text-center text-sm text-white pointer-events-none">{caption(current)}</p>
      )}

      {/* Metà sinistra: foto precedente */}
      <button type="button" aria-label="Foto precedente"
        className="absolute left-0 top-0 bottom-0 w-1/2 flex items-center justify-start px-3 text-white/70 hover:text-white transition-colors text-4xl font-bold"
        onClick={e => { e.stopPropagation(); goPrev() }}>‹</button>

      {/* Metà destra: foto successiva */}
      <button type="button" aria-label="Foto successiva"
        className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-end px-3 text-white/70 hover:text-white transition-colors text-4xl font-bold"
        onClick={e => { e.stopPropagation(); goNext() }}>›</button>

      {/* Chiudi (sopra le zone) */}
      <button type="button" aria-label="Chiudi"
        className="absolute top-4 right-4 z-10 text-white text-3xl font-bold"
        onClick={e => { e.stopPropagation(); onClose() }}>✕</button>
    </div>
  )
}
