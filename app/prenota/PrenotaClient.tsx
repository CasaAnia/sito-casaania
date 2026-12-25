'use client'

import './availability.css'
import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import './result.css'
import './full.css'
import Image from 'next/image'
import { Info, Users, CalendarDays } from 'lucide-react'
import { ROOMS, roomPricing } from '@/lib/rooms'
import { sendSiteEvent } from '@/lib/siteEvents'
import NottiDisponibili from './NottiDisponibili'
import { nottiDelPeriodo, periodiDelleNotti, giornoDopo, elencoNotti } from '@/lib/nottiRichieste'

const PHONE = '3427004354'
const WA_LINK = `https://wa.me/39${PHONE}`

// Link WhatsApp con messaggio già scritto: l'ospite non deve inventarsi
// cosa dire davanti alla chat vuota.
function waLink(text: string) {
  return `${WA_LINK}?text=${encodeURIComponent(text)}`
}

// Solo resa visiva: "3427004354" → "342 700 4354". Il numero resta quello
// digitato dall'ospite; se non è un cellulare a 10 cifre si mostra com'è.
function formatPhoneDisplay(phone: string) {
  const digits = phone.replace(/\D/g, '')
  const local = digits.length === 12 && digits.startsWith('39') ? digits.slice(2) : digits
  if (local.length !== 10) return phone
  const prefix = local === digits ? '' : '+39 '
  return `${prefix}${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`
}

type RoomOption = {
  id: string
  name: string
  totalPerNight: number
  priceLabel: string
}

function getRoomOptions(numGuests: number): RoomOption[] {
  return ROOMS.filter(r => r.maxGuests >= numGuests).map(r => {
    const p = roomPricing(r.id, numGuests)!
    return {
      id: r.id,
      name: r.name,
      totalPerNight: p.totalPerNight,
      priceLabel: p.extraBed
        ? `€${p.basePerNight} + €${p.extraPerNight} per letto aggiuntivo`
        : `€${p.totalPerNight}`,
    }
  })
}

// Data locale, non UTC: coi metodi UTC tra mezzanotte e le 2 il minimo
// selezionabile sarebbe "ieri".
function toDateStr(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
function getTodayStr() {
  return toDateStr(new Date())
}
function getTomorrowStr() {
  const t = new Date()
  t.setDate(t.getDate() + 1)
  return toDateStr(t)
}

function countNights(checkIn: string, checkOut: string): number {
  const a = new Date(checkIn)
  const b = new Date(checkOut)
  const diff = Math.round((b.getTime() - a.getTime()) / 86400000)
  return diff > 0 ? diff : 0
}

type Segment = { roomId: string; roomName: string; checkIn: string; checkOut: string }
type PartialAvailability = {
  checkIn: string
  checkOut: string
  nights: number
  solution: Segment[]
}
type Step = 'form' | 'secondStay' | 'confirm' | 'done' | 'error'

const roomCards: Record<string,{photo:string;desc:string}> = {
  'fed43a69-5e19-4cf9-b1b3-64affa46f9b1':{photo:'/camere/ritocchi-20261215/singola/camera-amelia-singola-scrittoio.jpg',desc:'Singola · Bagno in camera'},
  '6a8870ce-be2b-41d9-971e-5c833a85eb4a':{photo:'/camere/ritocchi-20261215/ambra/camera-ambra-matrimoniale-finestra.jpg',desc:'Matrimoniale · Bagno in camera'},
  'bfe8414c-97de-4aae-96c0-c6b0225d1a05':{photo:'/camere/ritocchi-20261215/allegra/camera-allegra-matrimoniale-tavolino.jpg',desc:'Matrimoniale · Bagno in camera e balconcino'},
  '19ae4611-c0a4-42ae-8530-210f9a948e9e':{photo:'/camere/ritocchi-20261215/lena/camera-lena-tripla-balcone.jpg',desc:'Tripla · Bagno privato esterno'},
}

export default function PrenotaClient() {
  const searchParams = useSearchParams()
  const [roomNotice,setRoomNotice] = useState('')
  const preselectedRoomId = ROOMS.find(r=>r.id===searchParams.get('room'))?.id || ''

  // Anteprime locali delle schermate (?demo=confirm | done): solo in
  // sviluppo, il build di produzione le elimina.
  const demoParam = process.env.NODE_ENV === 'development' ? searchParams.get('demo') : null
  const demoConfirm = demoParam === 'confirm'
  // Variante con una sola camera libera (Amelia chiesta, resta solo Allegra)
  const demoConfirmUno = demoParam === 'confirm1'
  const demoDone = demoParam === 'done'
  // Richiesta doppia con stesse date ("Richiesta ricevuta!")
  const demoDoppione = demoParam === 'doppione'
  // Richiesta doppia con date sovrapposte ma diverse
  const demoDoppione2 = demoParam === 'doppione2'
  // Richiesta doppia: stesse date ma camera diversa
  const demoDoppione3 = demoParam === 'doppione3'
  const demoShift = (days: number) => {
    const d = new Date()
    d.setDate(d.getDate() + days)
    return d.toISOString().slice(0, 10)
  }
  const demoEsaurito = demoParam === 'esaurito'
  const demoErrore = demoParam === 'errore'
  const demoParziale = demoParam === 'parziale'
  const demoPeriodiParziali: PartialAvailability[] = demoParziale ? [
    { checkIn: '2027-09-25', checkOut: '2027-09-27', nights: 2, solution: [{ roomId: ROOMS[0].id, roomName: ROOMS[0].name, checkIn: '2027-09-25', checkOut: '2027-09-27' }] },
    { checkIn: '2027-09-23', checkOut: '2027-09-24', nights: 1, solution: [{ roomId: ROOMS[0].id, roomName: ROOMS[0].name, checkIn: '2027-09-23', checkOut: '2027-09-24' }] },
  ] : []

  const [form, setForm] = useState({
    firstName: demoDone ? 'Mario' : '',
    lastName: demoDone ? 'Rossi' : '',
    phone: demoDone ? '333 123 4567' : '',
    notes: '',
    selectedNights: null as string[] | null,
    numGuests: '1',
    checkIn: demoParziale ? '2027-09-20' : getTodayStr(),
    checkOut: demoParziale ? '2027-09-28' : getTomorrowStr(),
    preferredRoomId: demoConfirm || demoDoppione2 || demoDoppione3 ? 'bfe8414c-97de-4aae-96c0-c6b0225d1a05' : demoConfirmUno ? 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1' : preselectedRoomId,
    // Honeypot: resta vuoto per gli umani. Il nome del campo NON deve
    // somigliare a niente di autocompilabile (website/url/azienda...):
    // l'autofill di Chrome riempie anche i campi nascosti e trasformerebbe
    // ogni cliente in un "bot" (successo davvero al primo test di Ania).
    hp_check: '',
    // Origine della visita (utm_source / utm_campaign dell'URL), presa al
    // caricamento e mandata al gestionale come «origine»; vuota = «diretto»
    utm_source: '',
    utm_campaign: '',
  })
  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const source = (p.get('utm_source') || '').slice(0, 40)
    const campaign = (p.get('utm_campaign') || '').slice(0, 40)
    if (!source && !campaign) return
    const t = setTimeout(() => setForm(f => ({ ...f, utm_source: source, utm_campaign: campaign })), 0)
    return () => clearTimeout(t)
  }, [])
  const [step, setStep] = useState<Step>(
    demoConfirm || demoConfirmUno ? 'confirm' : demoDone || demoDoppione || demoDoppione2 || demoDoppione3 ? 'done' : demoEsaurito || demoErrore || demoParziale ? 'error' : 'form'
  )
  const [solution, setSolution] = useState<Segment[]>(
    demoDone
      ? [{ roomId: 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1', roomName: 'Singola Amelia', checkIn: getTodayStr(), checkOut: getTomorrowStr() }]
      : demoDoppione
        ? [{ roomId: 'bfe8414c-97de-4aae-96c0-c6b0225d1a05', roomName: 'Matrimoniale Allegra', checkIn: getTodayStr(), checkOut: getTomorrowStr() }]
        : demoDoppione2
          ? [{ roomId: 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1', roomName: 'Singola Amelia', checkIn: getTodayStr(), checkOut: demoShift(2) }]
          : demoDoppione3
            ? [{ roomId: 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1', roomName: 'Singola Amelia', checkIn: getTodayStr(), checkOut: getTomorrowStr() }]
            : []
  )
  const [partialSelection, setPartialSelection] = useState<string[]>(demoPeriodiParziali.flatMap(p => nottiDelPeriodo(p.checkIn, p.checkOut)).sort())
  const [multiRoom, setMultiRoom] = useState(false)
  const [duplicate, setDuplicate] = useState(demoDoppione || demoDoppione2 || demoDoppione3)
  // Sistemazione proposta dalla verifica, in attesa del "sì" dell'ospite
  const [proposal, setProposal] = useState<Segment[]>(
    demoConfirm
      ? [{ roomId: 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1', roomName: 'Singola Amelia', checkIn: getTodayStr(), checkOut: getTomorrowStr() }]
      : demoConfirmUno
        ? [{ roomId: 'bfe8414c-97de-4aae-96c0-c6b0225d1a05', roomName: 'Matrimoniale Allegra', checkIn: getTodayStr(), checkOut: getTomorrowStr() }]
        : []
  )
  const [proposalMultiRoom, setProposalMultiRoom] = useState(false)
  // Tutte le camere libere per le date chieste: se sono più di una il
  // cliente le vede tutte e sceglie lui, non gliene proponiamo una d'ufficio
  const [proposalFreeRooms, setProposalFreeRooms] = useState<{ id: string; name: string }[]>(
    demoConfirm
      ? [
          { id: 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1', name: 'Singola Amelia' },
          { id: '19ae4611-c0a4-42ae-8530-210f9a948e9e', name: 'Tripla Lena' },
        ]
      : demoConfirmUno
        ? [{ id: 'bfe8414c-97de-4aae-96c0-c6b0225d1a05', name: 'Matrimoniale Allegra' }]
        : []
  )
  const [confirmRoomId, setConfirmRoomId] = useState(
    demoConfirm ? 'fed43a69-5e19-4cf9-b1b3-64affa46f9b1' : demoConfirmUno ? 'bfe8414c-97de-4aae-96c0-c6b0225d1a05' : ''
  )
  // Richiesta recente in attesa con date diverse: prima di crearne una
  // seconda si chiede all'ospite se è un soggiorno in più o un cambio date
  const [recentPending, setRecentPending] = useState<Segment[]>([])
  const [allowSecondStay, setAllowSecondStay] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState(demoErrore ? 'Errore di connessione.' : '')
  // 'full' = davvero nessuna disponibilità, 'partial' = esiste un tratto
  // continuo più breve, 'tech' = qualsiasi altro problema. Prima ogni 409
  // diventava "tutto esaurito" anche quando qualche notte era libera.
  const [errorKind, setErrorKind] = useState<'full' | 'partial' | 'tech'>(demoParziale ? 'partial' : demoEsaurito ? 'full' : 'tech')
  const [partialAvailability, setPartialAvailability] = useState<PartialAvailability | null>(demoPeriodiParziali[0] ?? null)
  const [partialAlternatives, setPartialAlternatives] = useState<PartialAvailability[]>(demoPeriodiParziali)
  const [partialRequestedDates, setPartialRequestedDates] = useState(demoParziale ? { checkIn: '2027-09-20', checkOut: '2027-09-28' } : { checkIn: '', checkOut: '' })
  const requestInFlight = useRef(false)
  const formStarted = useRef(false)

  function set(field: string, value: string) {
    if (!formStarted.current) {
      formStarted.current = true
      sendSiteEvent('modulo_iniziato', '/prenota')
    }
    setForm(f => ({ ...f, [field]: value, selectedNights: null }))
  }

  // Ogni cambio di schermata riparte dall'alto: senza questo si atterra a
  // metà pagina, dove si era rimasti col form.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  async function callApi(extra: Record<string, unknown>, formOverride: Partial<typeof form> = {}) {
    const res = await fetch('/api/prenota', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, ...formOverride, numGuests: Number(form.numGuests), ...extra }),
    })
    const data = await res.json()
    return { res, data }
  }

  function showError(res: Response, data: { error?: string; partialAvailability?: PartialAvailability; partialAlternatives?: PartialAvailability[] }, dates = form) {
    sendSiteEvent('richiesta_errore', '/prenota')
    setErrorMsg(data.error || 'Errore durante la prenotazione')
    const partial = res.status === 409 && Array.isArray(data.partialAvailability?.solution)
      && data.partialAvailability?.checkIn && data.partialAvailability.checkOut
      ? data.partialAvailability
      : null
    setPartialSelection((partial ? (data.partialAlternatives?.length ? data.partialAlternatives : [partial]) : []).flatMap(p => nottiDelPeriodo(p.checkIn, p.checkOut)).sort())
    setPartialAvailability(partial)
    setPartialAlternatives(partial ? (data.partialAlternatives?.length ? data.partialAlternatives : [partial]) : [])
    setPartialRequestedDates({ checkIn: dates.checkIn, checkOut: dates.checkOut })
    setErrorKind(partial ? 'partial' : res.status === 409 ? 'full' : 'tech')
    setStep('error')
  }

  function showDone(data: { solution: Segment[]; multiRoom: boolean; duplicate?: boolean }) {
    if (!data.duplicate) sendSiteEvent('richiesta_inviata', '/prenota')
    setSolution(data.solution)
    setMultiRoom(data.multiRoom)
    setDuplicate(Boolean(data.duplicate))
    setStep('done')
  }

  // Fase 1: verifica senza salvare. Se la sistemazione proposta non è quella
  // scelta dall'ospite (o comporta un cambio camera), si chiede conferma
  // PRIMA di inviare: niente più camere assegnate a sorpresa nel riepilogo.
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setAllowSecondStay(false)
    setForm(f => ({ ...f, selectedNights: null }))
    await submitRequest(false, { selectedNights: null })
  }

  async function submitRequest(secondStayOk: boolean, dateOverride?: Partial<typeof form>) {
    if (requestInFlight.current) return
    requestInFlight.current = true
    setLoading(true)
    setErrorMsg('')
    try {
      const check = await callApi({ checkOnly: true, secondStayOk }, dateOverride)
      if (!check.res.ok) { showError(check.res, check.data, { ...form, ...dateOverride }); return }
      if (check.data.duplicate) { showDone(check.data); return }
      if (check.data.needsIntent) {
        setRecentPending(check.data.recentPending)
        setStep('secondStay')
        return
      }

      const sol: Segment[] = check.data.solution
      const needsConfirm =
        Boolean(dateOverride && 'selectedNights' in dateOverride ? dateOverride.selectedNights : form.selectedNights) || check.data.multiRoom || (form.preferredRoomId !== '' && sol[0]?.roomId !== form.preferredRoomId)
      if (needsConfirm) {
        setProposal(sol)
        setProposalMultiRoom(check.data.multiRoom)
        setProposalFreeRooms(Array.isArray(check.data.freeRooms) ? check.data.freeRooms : [])
        setConfirmRoomId(sol[0]?.roomId || '')
        setStep('confirm')
        return
      }

      // Fase 2 diretta: la camera è quella chiesta (o nessuna preferenza)
      const book = await callApi({ secondStayOk }, dateOverride)
      if (!book.res.ok) { showError(book.res, book.data, { ...form, ...dateOverride }) }
      else if (book.data.needsIntent) { setRecentPending(book.data.recentPending); setStep('secondStay') }
      else if (book.data.needsConfirmation) { setProposalFreeRooms([]); setProposal(book.data.solution); setConfirmRoomId(book.data.solution[0]?.roomId || ""); setProposalMultiRoom(book.data.multiRoom); setErrorMsg('La disponibilità è cambiata.'); setStep('confirm') }
      else { showDone(book.data) }
    } catch {
      setErrorMsg('Errore di connessione.')
      setErrorKind('tech')
      setStep('error')
    } finally {
      requestInFlight.current = false
      setLoading(false)
    }
  }

  async function handlePartialAccept() {
    if (partialSelection.length === 0 || requestInFlight.current) return
    const dates = { checkIn: partialSelection[0], checkOut: giornoDopo(partialSelection.at(-1)!), selectedNights: partialSelection }
    setForm(f => ({ ...f, ...dates }))
    await submitRequest(allowSecondStay, dates)
  }

  // Fase 2 dopo il "sì" dell'ospite sulla camera scelta tra quelle libere
  async function handleConfirm() {
    if (requestInFlight.current) return
    requestInFlight.current = true
    setLoading(true)
    try {
      const book = await callApi({
        preferredRoomId: confirmRoomId || (proposal.length === 1 ? proposal[0].roomId : form.preferredRoomId),
        secondStayOk: allowSecondStay,
        ...(form.selectedNights ? { acceptedSolution: proposal } : {}),
      })
      if (!book.res.ok) { showError(book.res, book.data) }
      else if (book.data.needsIntent) { setRecentPending(book.data.recentPending); setStep('secondStay') }
      else if (book.data.needsConfirmation) { setProposalFreeRooms([]); setProposal(book.data.solution); setConfirmRoomId(book.data.solution[0]?.roomId || ""); setProposalMultiRoom(book.data.multiRoom); setErrorMsg('La disponibilità è cambiata.'); setStep('confirm') }
      else { showDone(book.data) }
    } catch {
      setErrorMsg('Errore di connessione.')
      setErrorKind('tech')
      setStep('error')
    } finally {
      requestInFlight.current = false
      setLoading(false)
    }
  }

  function formatDate(d: string) {
    const [y, m, day] = d.split('-')
    return `${day}/${m}/${y}`
  }

  // "dal 13 al 16 agosto" (o "dal 30 agosto al 2 settembre"): le date vere
  // del cliente, scritte come le direbbe una persona
  function formatPeriodo(checkIn: string, checkOut: string) {
    const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']
    const [y1, m1, d1] = checkIn.split('-').map(Number)
    const [y2, m2, d2] = checkOut.split('-').map(Number)
    const annoCorrente = new Date().getFullYear()
    const anno1 = y1 !== annoCorrente ? ` ${y1}` : ''
    const anno2 = y2 !== annoCorrente ? ` ${y2}` : ''
    if (m1 === m2 && y1 === y2) return `dal ${d1} al ${d2} ${MESI[m1 - 1]}${anno1}`
    return `dal ${d1} ${MESI[m1 - 1]}${anno1} al ${d2} ${MESI[m2 - 1]}${anno2}`
  }

  const roomOptions = getRoomOptions(Number(form.numGuests)).sort((a,b)=>Object.keys(roomCards).indexOf(a.id)-Object.keys(roomCards).indexOf(b.id))
  const selectedRoom = roomOptions.find(r => r.id === form.preferredRoomId)
  const nights = form.selectedNights?.length ?? countNights(form.checkIn, form.checkOut)
  const periodSummary = form.selectedNights ? `notti del ${elencoNotti(form.selectedNights)}` : `dal ${formatDate(form.checkIn)} al ${formatDate(form.checkOut)}`

  // Doppione con date diverse: l'ospite non sta rimandando la stessa
  // richiesta, sta provando a cambiare il soggiorno. Il messaggio deve
  // dirlo chiaramente invece di un generico "già ricevuta".
  const dupCheckIn = solution.reduce((a, s) => (a === '' || s.checkIn < a ? s.checkIn : a), '')
  const dupCheckOut = solution.reduce((a, s) => (s.checkOut > a ? s.checkOut : a), '')
  const dupSameDates = form.selectedNights ? JSON.stringify([...new Set(solution.flatMap(s => nottiDelPeriodo(s.checkIn, s.checkOut)))].sort()) === JSON.stringify(form.selectedNights) : dupCheckIn === form.checkIn && dupCheckOut === form.checkOut
  // Stessa camera già richiesta (o nessuna preferenza): insieme alle stesse
  // date è un semplice reinvio. Se invece l'ospite continua a chiedere
  // un'altra camera, va mostrata anche quella (voluto da Ania, ago 2026)
  const dupSameRoom = !selectedRoom || solution.some(seg => seg.roomId === selectedRoom.id)
  const dupIdentical = dupSameDates && dupSameRoom
  // Nel WhatsApp del doppione vanno SEMPRE tutte e due le richieste complete
  // (camera + date di ciascuna): con sovrapposizione parziale le date sono
  // diverse e "per queste date" sarebbe sbagliato (voluto da Ania, ago 2026)
  const dupPrevSummary = solution
    .map(seg => `la ${seg.roomName}, dal ${formatDate(seg.checkIn)} al ${formatDate(seg.checkOut)}`)
    .join(' e ')

  const requestSummary = `${form.numGuests} ${Number(form.numGuests) === 1 ? 'persona' : 'persone'}, ${periodSummary}`

  if (step === 'form') {
    const valid = form.checkIn >= getTodayStr() && form.checkOut > form.checkIn
    const stay = valid ? nights + (nights === 1 ? ' notte' : ' notti') : 'Scegli le date'
    const guests = form.numGuests + (form.numGuests === '1' ? ' persona' : ' persone')
    const total = valid && selectedRoom ? nights * selectedRoom.totalPerNight + ' €' : 'Da definire'
    const chat = waLink('Ciao Ania, vorrei chiedere la disponibilità per ' + (valid ? requestSummary : guests) +
      (selectedRoom ? ', camera ' + selectedRoom.name.split(' ').at(-1) : '') + '. Grazie!')
    const choice = selectedRoom?.id || ''
    return <div className="availability">
      <header>
        <Link href="/" onClick={e=>{
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && document.referrer && new URL(document.referrer).origin === location.origin && history.length>1) {
            e.preventDefault()
            history.back()
          }
        }}>← Indietro</Link>
        <strong>Casa Ania<small>AFFITTACAMERE</small></strong>
        <a href={chat} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
      </header>
      <main>
        <h1>Richiedi <em>disponibilità</em></h1>
        <p>Scegli le date e la camera che preferisci. Ti risponderò personalmente su WhatsApp o per telefono.</p>
        <form className="layout" onSubmit={handleSubmit}>
          <section>

              {/* Honeypot anti-bot: invisibile e fuori dal tab order */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <label htmlFor="hp-check">Lascia vuoto</label>
                <input type="hidden" name="utm_source" value={form.utm_source} readOnly />
                <input type="hidden" name="utm_campaign" value={form.utm_campaign} readOnly />
                <input id="hp-check" type="text" name="hp_check" tabIndex={-1} autoComplete="off"
                  value={form.hp_check} onChange={e => set('hp_check', e.target.value)} />
              </div>
            <div className="line"><h2>Il soggiorno</h2><span className="tag">{stay}</span></div>
            <div className="pair">
              <label>Arrivo<input id="check-in" type="date" min={getTodayStr()} required value={form.checkIn}
                onChange={e=>{
                  const day=e.target.value
                  set('checkIn',day)
                  if(day && day>=form.checkOut) set('checkOut',giornoDopo(day))
                }}/></label>
              <label>Partenza<input id="check-out" type="date" required min={giornoDopo(form.checkIn || getTodayStr())}
                value={form.checkOut} onChange={e=>set('checkOut',e.target.value)}/></label>
            </div>
            <h2 className="block">Ospiti</h2>
            <div className="people">{['1','2','3','4'].map(n=>
              <button type="button" key={n} aria-pressed={form.numGuests===n} onClick={()=>{
                set('numGuests',n)
                const incompatible = selectedRoom && !getRoomOptions(Number(n)).some(r=>r.id===choice)
                if(incompatible) set('preferredRoomId','')
                setRoomNotice(incompatible ? selectedRoom.name+' non ospita '+n+' persone. Scegli un’altra camera.' : '')
              }}>{n} pers.</button>)}</div>
            <h2 className="block">Camera preferita</h2>
            <p id="note" role="status">{roomNotice}</p>
            <div id="cards">
              {roomOptions.map(room=>{
                const info=roomCards[room.id]
                return <button type="button" className="room" key={room.id} aria-pressed={choice===room.id}
                  onClick={()=>{set('preferredRoomId',room.id);setRoomNotice('')}}>
                  <Image alt="" width={196} height={148} sizes="98px" src={info.photo}/>
                  <span><b>{room.name.split(' ').at(-1)}</b><small>{info.desc}</small>
                  {roomPricing(room.id,Number(form.numGuests))?.extraBed && <small>Con letto aggiuntivo</small>}</span>
                  <strong className="price">{room.totalPerNight} €<small>a notte</small></strong>
                </button>
              })}
              <button type="button" className="room" aria-pressed={!choice} onClick={()=>{set('preferredRoomId','');setRoomNotice('')}}>Nessuna preferenza</button>
            </div>
            <div id="contacts">
              <h2 className="block">I tuoi dati</h2>
              <div className="pair"><label>Nome                      <input id="first-name" type="text" value={form.firstName} onChange={e => set('firstName', e.target.value)}
                        placeholder="Mario" required autoComplete="given-name"
                         /></label><label>Cognome                      <input id="last-name" type="text" value={form.lastName} onChange={e => set('lastName', e.target.value)}
                        placeholder="Rossi" required autoComplete="family-name"
                         /></label></div><label>Telefono                    <input id="phone" type="tel" value={form.phone} onChange={e => set('phone', e.target.value)}
                      placeholder="333 123 4567" required autoComplete="tel" inputMode="tel"
                      pattern="[0-9+ \(\)\-]{8,20}" title="Inserisci un numero di telefono valido (almeno 8 cifre)"
                       /></label><label>Note (facoltative)                    <textarea id="notes" value={form.notes} onChange={e => set('notes', e.target.value)}
                      placeholder="Scrivi qui…"
                      rows={3} maxLength={500}
                       /></label>
              <p className="hint">I tuoi dati servono soltanto a gestire la richiesta. <Link href="/privacy">Privacy</Link></p>
            </div>
          </section>
          <aside id="summary">
            <h3>Il tuo soggiorno</h3>
            {selectedRoom && <Image alt="" src={roomCards[choice].photo} width={840} height={400} sizes="430px"/>}
            <div className="line"><strong>{selectedRoom?.name.split(' ').at(-1) || 'Nessuna preferenza'}</strong>{guests}</div>
            {valid ? formatDate(form.checkIn)+' → '+formatDate(form.checkOut) : 'Date da completare'}
            <div className="line">{stay}{valid && selectedRoom && <span>{nights} × {selectedRoom.totalPerNight} €</span>}</div>
            <div className="line total" aria-live="polite">Totale soggiorno<b>{total}</b></div>
            <button type="submit" className="primary" disabled={loading}>{loading?'Verifica disponibilità…':'Invia richiesta ad Ania'}</button>
            <div className="hint">La richiesta non è una prenotazione.<br/>Non serve alcun pagamento.</div>
            <a className="wa" href={chat} target="_blank" rel="noopener noreferrer">Scrivimi su WhatsApp ↗</a>
          </aside>
          <div id="bar"><div><small>{stay} · {guests}</small><strong>{total}</strong></div>
            <button type="button" className="primary" onClick={()=>document.getElementById('contacts')?.scrollIntoView({behavior:'smooth'})}>Continua ↓</button>
          </div>
        </form>
        <section className="transfer">
                        <p className="text-sm leading-relaxed text-[#3a3a35] mb-1.5">
                Arrivi in aereo o in treno? <strong className="text-[#1f3d2f]">Pensiamo noi al tuo trasferimento.</strong>
              </p>
              <p className="text-sm leading-relaxed text-[#3a3a35] mb-1.5">
                Organizziamo il servizio con <strong className="text-[#1f3d2f]">autisti di fiducia</strong> da Malpensa, Linate e Orio al Serio, dalle stazioni di Milano Centrale e Rogoredo e dai terminal bus di San Donato e Lampugnano.
              </p>
              <p className="text-sm leading-relaxed text-[#3a3a35] mb-1.5">
                Scrivici su WhatsApp indicando <strong className="text-[#1f3d2f]">data, orario e punto di arrivo</strong>: ti comunicheremo subito il prezzo.
              </p>
              <p className="text-sm leading-relaxed text-[#3a3a35] mb-2">
                <strong className="text-[#1f3d2f]">Ti consigliamo di prenotare il trasferimento con qualche giorno di anticipo</strong>, così possiamo garantirti la disponibilità.
              </p>
              <a href={waLink('💬 Ciao Ania! Vorrei informazioni sul trasferimento per Casa Ania.')} target="_blank" rel="noopener noreferrer"
                className="inline-block mt-1 border-2 border-green-700 text-green-700 md:border-[#007954] md:text-[#007954] hover:bg-green-50 transition-colors font-semibold px-6 py-2.5 rounded-full text-sm">
                Chiedi informazioni sul trasferimento
              </a>
        </section>
      </main>
    </div>
  }

  if (step === 'error' && errorKind === 'full') {
    const chat = waLink(`Ciao Ania! Sul sito risulta tutto pieno ${formatPeriodo(form.checkIn, form.checkOut)}. Se dovesse liberarsi una camera, potresti avvisarmi? Mi chiamo ${form.firstName} ${form.lastName}. Grazie mille!`)
    return <main className="fullStay">
      <header>
        <button onClick={() => setStep('form')}>← Indietro</button>
        <Link href="/">Casa Ania<small>AFFITTACAMERE</small></Link>
        <a href={chat} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
      </header>
      <section>
        <h1>Camere <em>al completo</em></h1>
        <p>Per il periodo che hai scelto ho già tutte le camere prenotate. Mi dispiace davvero non poterti accogliere questa volta.</p>
        <p>Mi auguro di poterti ospitare molto presto, magari per un prossimo soggiorno.</p>
        <article>
          <h2>La tua ricerca</h2>
          {formatPeriodo(form.checkIn, form.checkOut).replace(/^dal /, '')} · {form.numGuests} {Number(form.numGuests) === 1 ? 'ospite' : 'ospiti'} · {nights} {nights === 1 ? 'notte' : 'notti'}
        </article>
        <footer>
          <a href={chat} target="_blank" rel="noopener noreferrer">Scrivimi su WhatsApp ↗</a>
          <button onClick={() => setStep('form')}>Cambia le date</button>
        </footer>
      </section>
    </main>
  }


  const guests = form.numGuests + (form.numGuests === '1' ? ' ospite' : ' ospiti')
  const nameOf = (name?:string) => name?.split(' ').at(-1) || 'Camera'
  const range = (s:{checkIn:string;checkOut:string}) => formatDate(s.checkIn)+' → '+formatDate(s.checkOut)
  const requested = selectedRoom ? nameOf(selectedRoom.name) : 'Nessuna preferenza'
  const separated = form.selectedNights && periodiDelleNotti(form.selectedNights).length>1
  const gap = separated ? 'Le notti tra i periodi indicati sono escluse. Tra un periodo e l’altro dovrai lasciare la camera. ' : ''
  const pending = 'La richiesta non è vincolante e non riserva la camera.'
  const who = (form.firstName+' '+form.lastName).trim()
  const chat = (text:string) => waLink('Ciao Ania! '+(who?'Sono '+who+'. ':'')+text)
  const contact = (text:string,label='Scrivimi su WhatsApp ↗',style='primary') => <a className={style} href={chat(text)} target="_blank" rel="noopener noreferrer">{label}</a>
  const action=(label:string,fn:()=>void,style='primary',disabled=false)=><button type="button" className={style} disabled={loading||disabled} onClick={fn}>{loading&&style==='primary'?'Attendi…':label}</button>
  const edit = () => {
    if(form.selectedNights || (step==='error' && errorKind==='partial')) setForm(f=>({...f,...(partialRequestedDates.checkIn?partialRequestedDates:{}),selectedNights:null}))
    setStep('form')
  }
  const change = action('Cambia le date',edit,'link')
  const home=<Link className="link" href="/">Torna alla home</Link>

  const part=(label:string,id:string|undefined,dates:string,key:string)=>{
    const info=id?roomCards[id]:undefined
    const room=ROOMS.find(r=>r.id===id)
    return <div key={key} className="part">{info&&<Image src={info.photo} width={240} height={156} alt=""/>}<span><small>{label}</small><br/><b>{room?'Camera '+nameOf(room.name):'Nessuna preferenza'}</b></span><i>{dates}</i></div>
  }
  const compare=(items:Segment[]) => <>{items.map((r,i)=>part('Già ricevuta',r.roomId,range(r),String(i)))}{part('Nuova richiesta',selectedRoom?.id,periodSummary,'new')}</>
  function card(id:string,dates:React.ReactNode,count:number){
    const room=ROOMS.find(r=>r.id===id)
    const info=roomCards[id]
    const price=roomPricing(id,Number(form.numGuests))
    const duration=count+(count===1?' notte':' notti')
    if(!room||!info)return <div className="simple">{dates} · {duration} · {guests}</div>
    return <div className="card">
      <Image src={info.photo} width={960} height={600} alt={room.name} sizes="(max-width:800px) 90vw,340px"/>
      <section><h2>Camera {nameOf(room.name)}</h2><small>{info.desc}{price?.extraBed?' · Letto aggiuntivo incluso':''}</small>
      <div className="line"><CalendarDays/>{dates}</div><div className="line"><Users/>{guests} · {duration}</div></section>
      {price&&<div className="amount"><small>Totale soggiorno</small><b>{price.totalPerNight*count} €</b><small>{duration} × {price.totalPerNight} €</small></div>}
    </div>
  }
  const segments=(items:Segment[])=>{
    if(!items.length)return <div className="simple">{periodSummary} · {guests}</div>
    if(items.every(r=>r.roomId===items[0].roomId)){
      const days=[...new Set(items.flatMap(r=>nottiDelPeriodo(r.checkIn,r.checkOut)))].sort()
      return card(items[0].roomId,<span>{periodiDelleNotti(days).map(r=><span style={{display:'block'}} key={r.arrivo}>{formatPeriodo(r.arrivo,r.partenza).replace(/^dal/,'Dal')}</span>)}</span>,days.length)
    }
    return items.map((r,i)=>part('Periodo '+(i+1),r.roomId,range(r),String(i)))
  }
  function screen(title:React.ReactNode,description:React.ReactNode,rows:React.ReactNode,buttons:React.ReactNode,note:React.ReactNode,options?:React.ReactNode){
    return <div className="requestResult">
      <header>{step==='done'?<Link href="/">← Indietro</Link>:action('← Indietro',edit,'link')}<strong>Casa Ania<small>AFFITTACAMERE</small></strong><a href={chat('Vorrei informazioni per '+requestSummary+'.')} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></header>
      <main aria-busy={loading}>
        <h1>{title}</h1><p>{description}</p>{options&&<div className="pair">{options}</div>}
        <article aria-live="polite">{rows}{note&&<div className="status"><Info/>{note}</div>}</article>
        <footer>{buttons}</footer>
      </main>
    </div>
  }
  if(step==='secondStay'){
    const old=recentPending.map(s=>s.roomName+' '+range(s)).join(', ')
    return screen(<>Un altro <em>soggiorno?</em></>,'Ho già ricevuto una tua richiesta. Vuoi aggiungere un secondo soggiorno o cambiare le date del primo?',compare(recentPending),
    <><button className="primary" disabled={loading} onClick={()=>{setAllowSecondStay(true);submitRequest(true)}}>{loading?"Attendi…":"Aggiungi un soggiorno"}</button>{contact('Vorrei modificare la richiesta per '+old+'. Le nuove date sono '+periodSummary+' ('+requested+', '+guests+').','Modifica le date su WhatsApp','link')}</>,
    'Per sostituire le date, scrivimi quali vuoi tenere.')
  }
  if(step==='done'){
    if(duplicate){
      const message=dupIdentical?'Ho già inviato la richiesta per '+dupPrevSummary+'. Puoi considerare valida una sola richiesta.':'Ho già una richiesta per '+dupPrevSummary+'. Ora vorrei '+requested+', '+requestSummary+'. Mi aiuti a sistemare le due richieste?'
      return screen(<>Richiesta <em>già ricevuta</em></>,dupIdentical?`${form.firstName ? form.firstName + ', ho' : 'Ho'} già ricevuto la tua richiesta. Ti risponderò al più presto su WhatsApp.`:dupSameDates?'Per queste date ho già ricevuto una richiesta per un’altra camera. Scrivimi per dirmi quale preferisci.':'Le nuove date si sovrappongono a quelle che mi hai già inviato. Scrivimi su WhatsApp per dirmi quale periodo preferisci.',
      dupIdentical?segments(solution):compare(solution),<>{contact(message)}{home}</>,'La richiesta precedente resta invariata. Attendi la mia conferma.')
    }
    return screen(<>Richiesta <em>ricevuta</em></>,<>Grazie, {form.firstName}! Ti risponderò al più presto su WhatsApp al numero <b>{formatPhoneDisplay(form.phone)}</b>.</>,
    segments(solution),
    <>{contact('Ho appena inviato una richiesta per '+requestSummary+'. '+dupPrevSummary+'.')}{home}</>,
    gap+(multiRoom?'Il soggiorno prevede camere diverse. ':'')+'La richiesta non è ancora una prenotazione. Attendi la mia conferma su WhatsApp.')
  }
  if(step==='confirm'){
    const review=<>{errorMsg&&<span role="alert">{errorMsg} </span>}Controlla le date di arrivo e partenza per ogni periodo prima di inviare la richiesta.</>
    if(form.selectedNights||proposalMultiRoom||proposal.length>1){
      return screen(form.selectedNights?<>Le notti <em>che hai scelto</em></>:<>Soggiorno con <em>cambio camera</em></>,<>{proposalMultiRoom&&'Per queste notti ti propongo camere diverse. '}{review}</>,
      segments(proposal),<><button className="primary" disabled={loading} onClick={handleConfirm}>{loading?"Attendi…":"Invia la richiesta"}</button>{form.selectedNights? action('Modifica la selezione',()=>{setErrorKind('partial');setStep('error')},'link'):change}</>,gap+pending)
    }
    const many=proposalFreeRooms.length>1
    const id=confirmRoomId||proposal[0]?.roomId
    const room=nameOf(ROOMS.find(r=>r.id===id)?.name)
    return screen(many?<>Scegli la tua <em>camera</em></>:<>Una camera <em>per te</em></>,<>{selectedRoom&&requested+' è occupata. '}{many?'Queste camere sono disponibili per tutto il soggiorno.':'Per le stesse date è disponibile '+room+'. '+roomCards[id]?.desc}</>,
    card(id,formatPeriodo(form.checkIn,form.checkOut).replace(/^dal/,'Dal'),nights),
    <><button className="primary" disabled={loading} onClick={handleConfirm}>{loading?"Attendi…":"Invia la richiesta per "+room}</button>{change}</>,pending,
    many&&proposalFreeRooms.map(r=><button type="button" className="choice" key={r.id} aria-pressed={id===r.id} disabled={loading} onClick={()=>setConfirmRoomId(r.id)}>
    <Image src={roomCards[r.id].photo} width={152} height={116} alt=""/><div><b>{nameOf(r.name)}</b><small>{roomCards[r.id].desc}</small></div><span>{roomPricing(r.id,Number(form.numGuests))?.totalPerNight} €<small>a notte</small></span></button>))
  }
  if(errorKind==='partial'&&partialAvailability){
    const periods=periodiDelleNotti(partialSelection)
    const available=partialAlternatives.flatMap(p=>p.solution)
    const chosen=partialSelection.map(day=>available.find(r=>day>=r.checkIn&&day<r.checkOut))
    const one=chosen[0]?.roomId
    const dates=<span>{periods.map(p=><span style={{display:'block'}} key={p.arrivo}>{range({checkIn:p.arrivo,checkOut:p.partenza})}</span>)}</span>
    return screen(<>Alcune notti <em>disponibili</em></>,<>Non c’è disponibilità per tutto il soggiorno {formatPeriodo(partialRequestedDates.checkIn,partialRequestedDates.checkOut)}. Scegli le notti che ti interessano.</>,
    one&&chosen.every(r=>r?.roomId===one)?card(one,dates,partialSelection.length):<div className="simple">{partialSelection.length?dates:'Nessuna notte selezionata'}</div>,
    <><button className="primary" disabled={loading||!partialSelection.length} onClick={handlePartialAccept}>{loading?"Attendi…":"Controlla le notti scelte"}</button>{change}</>,(periods.length>1?'Le notti tra i periodi indicati sono escluse. ':'')+pending,
    <NottiDisponibili checkIn={partialRequestedDates.checkIn} checkOut={partialRequestedDates.checkOut} periodi={partialAlternatives} selezionate={partialSelection} onChange={setPartialSelection} disabled={loading}/>)
  }
  const search=<div className="simple"><h2>La tua ricerca</h2>{periodSummary} · {guests}</div>
  return screen(<>Invio <em>da verificare</em></>,<>{errorMsg&&<span role="alert">{errorMsg} </span>}Scrivimi su WhatsApp prima di riprovare, così possiamo verificare se la richiesta è arrivata.</>,search,
  <>{contact('Ho avuto un problema con la richiesta per '+requestSummary+'. Puoi verificare se è arrivata?')}{action('Torna al modulo',edit,'link')}</>,null)
}
