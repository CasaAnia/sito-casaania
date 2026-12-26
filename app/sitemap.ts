import type { MetadataRoute } from 'next'

const BASE = 'https://www.casaaniarozzano.it'

// Aggiornare quando cambiano i contenuti delle pagine, non a ogni build:
// una data che cambia da sola a ogni deploy non dice niente a Google.
const pages: { path: string; updated: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', updated: '2026-12-26', priority: 1, changeFrequency: 'weekly' },
  { path: '/dormire-vicino-humanitas', updated: '2026-12-26', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/camere/ambra', updated: '2026-12-26', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/camere/allegra', updated: '2026-12-26', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/camere/lena', updated: '2026-12-26', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/camere/singola', updated: '2026-12-26', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/prenota', updated: '2026-12-26', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/recensioni', updated: '2026-12-26', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/info', updated: '2026-12-26', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/privacy', updated: '2026-12-25', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/cookie', updated: '2026-12-25', priority: 0.2, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, updated, priority, changeFrequency }) => ({
    url: `${BASE}${path}`,
    lastModified: updated,
    changeFrequency,
    priority,
  }))
}
