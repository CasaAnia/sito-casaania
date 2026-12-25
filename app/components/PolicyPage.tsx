import Link from 'next/link'
import type { ReactNode } from 'react'
import './policy.css'

export default function PolicyPage({
  page,
  updated,
  sections,
}: {
  page: 'Privacy' | 'Cookie'
  updated: string
  sections: { title: string; body: ReactNode }[]
}) {
  const index = sections.map(({ title }, i) => (
    <a key={title} href={'#s' + i}>
      {title}
    </a>
  ))
  return (
    <div className="aniaPolicy" id="inizio">
      <header>
        <Link href="/">← Indietro</Link>
        <Link className="brand" href="/">
          Casa Ania<small>AFFITTACAMERE</small>
        </Link>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://wa.me/393427004354"
        >
          WhatsApp ↗
        </a>
      </header>
      <main>
        <h1>{page} Policy</h1>
        <p>{updated}</p>
        <nav className="tabs" aria-label="Informative">
          {['Privacy', 'Cookie'].map((n) => (
            <Link
              key={n}
              href={'/' + n.toLowerCase()}
              aria-current={page === n ? 'page' : undefined}
            >
              {n}
            </Link>
          ))}
        </nav>
        <details>
          <summary>Indice</summary>
          {index}
        </details>
        <div className="policyGrid">
          <aside>
            <b>Indice</b>
            {index}
          </aside>
          <div>
            {sections.map(({ title, body }, i) => (
              <section id={'s' + i} key={title}>
                <h2>{title}</h2>
                {body}
              </section>
            ))}
            <a className="top" href="#inizio">
              Torna in alto ↑
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
