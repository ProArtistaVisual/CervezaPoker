import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { Check, Clock, MapPin, Navigation, Radio, Users, X } from "lucide-react"
import {
  buildAgenda,
  clock,
  countdown,
  dayLabel,
  loadLeads,
  mapsLink,
  saveLead,
  statusOf,
  timeRange,
  type PokerEvent,
} from "../../lib/events"
import { EventDetail } from "./EventDetail"

type Filter = "hoy" | "semana" | "todos"
type Barrio = "todos" | "Teusaquillo" | "Zona G" | "Chapinero Alto" | "Usaquén"

function inBarrio(e: PokerEvent, barrio: Barrio) {
  if (barrio === "todos") return true
  if (barrio === "Zona G") return e.mapQuery.includes("Zona G")
  return e.zone === barrio
}

export function EventsSection() {
  const ref = useRef<HTMLElement>(null)
  const [now, setNow] = useState(() => Date.now())
  const [agenda, setAgenda] = useState<PokerEvent[]>(() => buildAgenda())
  const [filter, setFilter] = useState<Filter>("todos")
  const [barrio, setBarrio] = useState<Barrio>("todos")
  const [joined, setJoined] = useState<string[]>(() => loadLeads().map((l) => l.eventId))
  const [rsvp, setRsvp] = useState<PokerEvent | null>(null)
  const [detailId, setDetailId] = useState<string | null>(null)
  const detail = agenda.find((e) => e.id === detailId) ?? null

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bigX = useTransform(scrollYProgress, [0, 1], ["10%", "-55%"])
  const headY = useTransform(scrollYProgress, [0, 0.4], [60, 0])

  useEffect(() => {
    const tick = window.setInterval(() => setNow(Date.now()), 1000)
    const crowd = window.setInterval(() => {
      setAgenda((list) =>
        list.map((e) => {
          const s = statusOf(e, Date.now())
          if (s !== "live" && s !== "today") return e
          return { ...e, taken: Math.min(e.capacity, e.taken + Math.floor(Math.random() * 3)) }
        }),
      )
    }, 12000)
    return () => {
      window.clearInterval(tick)
      window.clearInterval(crowd)
    }
  }, [])

  const weekEnd = now + 7 * 86_400_000
  const matchesTime = (e: PokerEvent, f: Filter) => {
    const s = statusOf(e, now)
    if (s === "ended") return false
    if (f === "hoy") return s === "live" || s === "today"
    if (f === "semana") return e.start <= weekEnd
    return true
  }
  const countTime = (f: Filter) => agenda.filter((e) => matchesTime(e, f) && inBarrio(e, barrio)).length
  const countBarrio = (b: Barrio) => agenda.filter((e) => matchesTime(e, filter) && inBarrio(e, b)).length
  const visible = agenda.filter((e) => matchesTime(e, filter) && inBarrio(e, barrio))
  const liveCount = agenda.filter((e) => statusOf(e, now) === "live").length

  return (
    <section ref={ref} className="relative py-ds-2xl" data-oid="c16ea7d1cb" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ x: bigX }} className="pointer-events-none absolute left-0 top-ds-lg whitespace-nowrap" data-oid="866e2bf6ac" data-oid-style-dynamic="x">
        <span className="font-display text-[150px] leading-none text-card" data-oid="48a68519fb">BOGOTÁ · BOGOTÁ</span>
      </motion.div>

      <motion.div style={{ y: headY }} className="relative" data-oid="1de8e88be8" data-oid-style-dynamic="y">
        <div className="flex items-center justify-between gap-ds-sm" data-oid="439983f882">
          <p className="font-label text-[13px] font-semibold uppercase tracking-[0.18em] text-secondary" data-oid="ca7f38a925">Agenda Poker · Bogotá</p>
          <p className="flex items-center gap-ds-xs rounded-full bg-secondary px-ds-sm py-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-secondary-foreground" data-oid="178d326e75" data-oid-text-editable="false" data-oid-text-source="element:span|expression:66261eae0347">
            <span className="relative flex size-2" data-oid="c1b8d8559f">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary-foreground opacity-75" data-oid="311f1cf890" />
              <span className="relative inline-flex size-2 rounded-full bg-secondary-foreground" data-oid="eb590fe307" />
            </span>
            {liveCount > 0 ? `${liveCount} en vivo · ${clock(now)}` : clock(now)}
          </p>
        </div>
        <h2 className="mt-ds-xs font-display text-[56px] leading-[0.9] text-primary" data-oid="295bff05f3">EVENTOS PARA HACER PARCHE</h2>
        <p className="mt-ds-sm font-body text-[15px] text-muted-foreground" data-oid="486af65e77">Planes de la marca en la ciudad para conocer gente, sumar tapas y brindar con nuevos amigos.</p>
      </motion.div>

      <div className="ds-tabs relative mt-ds-lg" data-oid="572512d5b4">
        <div role="tablist" aria-label="Filtrar eventos" className="ds-tab-list grid grid-cols-3" data-oid="3a8b3ca067">
          <button type="button" role="tab" aria-selected={filter === "hoy"} onClick={() => setFilter("hoy")} className="ds-tab" data-oid="13d5a36991">Hoy<span className="ml-ds-xs inline-grid min-w-5 place-items-center rounded-full bg-muted px-1 font-caption text-[11px] leading-5 text-foreground" data-oid="f71723ea9d">{countTime("hoy")}</span></button>
          <button type="button" role="tab" aria-selected={filter === "semana"} onClick={() => setFilter("semana")} className="ds-tab" data-oid="80886de2b8">Esta semana<span className="ml-ds-xs inline-grid min-w-5 place-items-center rounded-full bg-muted px-1 font-caption text-[11px] leading-5 text-foreground" data-oid="4de0b383aa">{countTime("semana")}</span></button>
          <button type="button" role="tab" aria-selected={filter === "todos"} onClick={() => setFilter("todos")} className="ds-tab" data-oid="f7c49fd6e0">Todos<span className="ml-ds-xs inline-grid min-w-5 place-items-center rounded-full bg-muted px-1 font-caption text-[11px] leading-5 text-foreground" data-oid="7d1bb84d20">{countTime("todos")}</span></button>
        </div>
        <div role="group" aria-label="Filtrar por barrio" className="-mx-ds-lg mt-ds-sm flex gap-ds-xs overflow-x-auto px-ds-lg pb-ds-xs [scrollbar-width:none]" data-oid="2564d86f80">
          <button type="button" aria-pressed={barrio === "todos"} onClick={() => setBarrio("todos")} className="shrink-0 rounded-full border border-border px-ds-md py-ds-xs font-label text-[13px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition active:scale-95 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground" data-oid="05cba507ac">Todos los barrios<span className="ml-ds-xs inline-grid min-w-5 place-items-center rounded-full bg-muted px-1 font-caption text-[11px] leading-5 text-foreground" data-oid="895fb5c3e7">{countBarrio("todos")}</span></button>
          <button type="button" aria-pressed={barrio === "Teusaquillo"} onClick={() => setBarrio("Teusaquillo")} className="shrink-0 rounded-full border border-border px-ds-md py-ds-xs font-label text-[13px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition active:scale-95 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground" data-oid="c53bf47ded">Teusaquillo<span className="ml-ds-xs inline-grid min-w-5 place-items-center rounded-full bg-muted px-1 font-caption text-[11px] leading-5 text-foreground" data-oid="2237b036fe">{countBarrio("Teusaquillo")}</span></button>
          <button type="button" aria-pressed={barrio === "Zona G"} onClick={() => setBarrio("Zona G")} className="shrink-0 rounded-full border border-border px-ds-md py-ds-xs font-label text-[13px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition active:scale-95 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground" data-oid="00e90c79b3">Zona G<span className="ml-ds-xs inline-grid min-w-5 place-items-center rounded-full bg-muted px-1 font-caption text-[11px] leading-5 text-foreground" data-oid="d28089bcc2">{countBarrio("Zona G")}</span></button>
          <button type="button" aria-pressed={barrio === "Chapinero Alto"} onClick={() => setBarrio("Chapinero Alto")} className="shrink-0 rounded-full border border-border px-ds-md py-ds-xs font-label text-[13px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition active:scale-95 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground" data-oid="2e5ca94e50">Chapinero Alto<span className="ml-ds-xs inline-grid min-w-5 place-items-center rounded-full bg-muted px-1 font-caption text-[11px] leading-5 text-foreground" data-oid="50ff3f271d">{countBarrio("Chapinero Alto")}</span></button>
          <button type="button" aria-pressed={barrio === "Usaquén"} onClick={() => setBarrio("Usaquén")} className="shrink-0 rounded-full border border-border px-ds-md py-ds-xs font-label text-[13px] font-semibold uppercase tracking-[0.06em] text-muted-foreground transition active:scale-95 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground" data-oid="5123527ee2">Usaquén<span className="ml-ds-xs inline-grid min-w-5 place-items-center rounded-full bg-muted px-1 font-caption text-[11px] leading-5 text-foreground" data-oid="b44ab6db3e">{countBarrio("Usaquén")}</span></button>
        </div>
      </div>

      <ul className="relative mt-ds-md flex flex-col gap-ds-md" data-oid="cc9fe5294f" data-oid-text-editable="false" data-oid-text-source="expression:749acde3bdd6|expression:cfef029cb944">
        {visible.length === 0 && (
          <li className="rounded-[24px] border border-dashed border-border p-ds-lg text-center font-body text-[14px] text-muted-foreground" data-oid="4bbaea7af0">{barrio === "todos" ? "No hay más eventos hoy. Revisa la agenda de la semana." : `No hay eventos en ${barrio} con este filtro. Prueba con Todos.`}</li>
        )}
        {visible.map((e, index) => {
          const status = statusOf(e, now)
          const pct = Math.round((e.taken / e.capacity) * 100)
          const isJoined = joined.includes(e.id)
          return (
            <li
              key={e.id}
              data-index={index}
              data-live={status === "live"}
              className="relative overflow-hidden rounded-[28px] border border-border bg-card p-ds-md data-[live=true]:border-2 data-[live=true]:border-primary data-[live=true]:shadow-[0_18px_44px_-18px_color-mix(in_srgb,var(--primary)_60%,transparent)]" data-oid="1c1242693c" data-oid-shared="true" data-oid-instance-targetable="true"
            >
              <div className="flex items-center justify-between gap-ds-sm" data-oid="e9d2fa6db6" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:7905d8b0b6f9|element:span">
                {status === "live" ? (
                  <span className="flex items-center gap-ds-xs rounded-full bg-primary px-ds-sm py-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-primary-foreground" data-oid="9c667d75a1" data-oid-shared="true" data-oid-text-editable="false">
                    <Radio className="size-3.5" data-oid="8bab777f1e" data-oid-shared="true" />
                    En vivo · termina en {countdown(e.end - now)}
                  </span>
                ) : (
                  <span className="flex items-center gap-ds-xs rounded-full bg-muted px-ds-sm py-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-foreground" data-oid="1b2947ed58" data-oid-shared="true" data-oid-text-editable="false">
                    <Clock className="size-3.5 text-primary" data-oid="27c057a34b" data-oid-shared="true" />
                    Empieza en {countdown(e.start - now)}
                  </span>
                )}
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-foreground" data-oid="3f87d991f1" data-oid-shared="true" data-oid-instance-targetable="true">{dayLabel(e.start, now)}</span>
              </div>

              <h3 className="mt-ds-sm font-heading text-[26px] font-bold uppercase leading-[1.05] text-foreground" data-oid="26d509b8c7" data-oid-shared="true" data-oid-instance-targetable="true"><button type="button" onClick={() => setDetailId(e.id)} className="text-left uppercase transition active:opacity-70" data-oid="8fcd1fb348" data-oid-shared="true" data-oid-instance-targetable="true">{e.name}</button></h3>

              <div className="mt-ds-sm flex flex-col gap-ds-xs" data-oid="ad12d0dff4" data-oid-shared="true" data-oid-instance-targetable="true">
                <p className="flex items-center gap-ds-xs font-body text-[14px] text-foreground" data-oid="44abb8e76f" data-oid-shared="true" data-oid-instance-targetable="true">
                  <MapPin className="size-4 shrink-0 text-secondary" data-oid="ec8f0fb0a3" data-oid-shared="true" data-oid-instance-targetable="true" />
                  <span data-oid="9c7c507582" data-oid-shared="true" data-oid-instance-targetable="true">{`${e.venue} · ${e.zone}`}</span>
                </p>
                <p className="flex items-center gap-ds-xs font-body text-[14px] text-foreground" data-oid="3c785ecf32" data-oid-shared="true" data-oid-instance-targetable="true">
                  <Clock className="size-4 shrink-0 text-secondary" data-oid="878155e098" data-oid-shared="true" data-oid-instance-targetable="true" />
                  <span data-oid="278c12acbb" data-oid-shared="true" data-oid-instance-targetable="true">{timeRange(e)}</span>
                </p>
              </div>

              <p className="mt-ds-sm font-body text-[14px] leading-relaxed text-muted-foreground" data-oid="90980aba9c" data-oid-shared="true" data-oid-instance-targetable="true">{e.review}</p>

              <ul className="mt-ds-sm flex flex-wrap gap-ds-xs" data-oid="88035f0521" data-oid-shared="true" data-oid-instance-targetable="true">
                {e.tags.map((t) => (
                  <li key={t} className="rounded-full border border-primary/40 px-ds-sm py-[2px] font-caption text-[12px] text-primary" data-oid="960391990d" data-oid-shared="true" data-oid-instance-targetable="true">{t}</li>
                ))}
              </ul>

              <div className="mt-ds-md" data-oid="94815a58b2" data-oid-shared="true" data-oid-instance-targetable="true">
                <div className="flex items-center justify-between" data-oid="f9372dd4ed" data-oid-shared="true" data-oid-instance-targetable="true">
                  <p className="flex items-center gap-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-muted-foreground" data-oid="e5f477b839" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false">
                    <Users className="size-3.5" data-oid="3960b2cb6d" data-oid-shared="true" data-oid-instance-targetable="true" />
                    {`${e.taken} de ${e.capacity} cupos`}
                  </p>
                  <p className="font-label text-[12px] font-semibold text-primary" data-oid="616ebd8770" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:7e9aaa26d6b0|text">{pct}%</p>
                </div>
                <div className="mt-ds-xs h-2 overflow-hidden rounded-full bg-muted" data-oid="131125c96a" data-oid-shared="true" data-oid-instance-targetable="true">
                  <div className="h-full rounded-full bg-gradient-to-r from-secondary to-primary transition-[width] duration-700" style={{ width: `${pct}%` }} data-oid="0b84cb6370" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-style-dynamic="width" />
                </div>
              </div>

              <div className="mt-ds-md grid grid-cols-[1fr_1fr_auto] gap-ds-sm" data-oid="e1cb73a97d" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:c7e39cc0ebcd|element:button|element:a">
                {isJoined ? (
                  <button type="button" disabled className="ds-button ds-button-secondary flex items-center justify-center gap-ds-xs py-ds-sm" data-oid="d902defed5" data-oid-shared="true">
                    <Check className="size-4" data-oid="200ef037e7" data-oid-shared="true" />
                    Inscrito
                  </button>
                ) : (
                  <button type="button" onClick={() => setRsvp(e)} className="ds-button ds-button-primary py-ds-sm" data-oid="abdd20cf24" data-oid-shared="true">
                    Me apunto
                  </button>
                )}
                <button type="button" onClick={() => setDetailId(e.id)} className="ds-button ds-button-secondary py-ds-sm" data-oid="173fa675bf" data-oid-shared="true" data-oid-instance-targetable="true">
                  Ver detalle
                </button>
                <a
                  href={mapsLink(e)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Cómo llegar a ${e.venue}`}
                  className="ds-button ds-button-secondary grid size-12 place-items-center p-0" data-oid="ae3b38c379" data-oid-shared="true" data-oid-instance-targetable="true"
                >
                  <Navigation className="size-5" data-oid="39fea325a5" data-oid-shared="true" data-oid-instance-targetable="true" />
                </a>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="relative mt-ds-md text-center font-caption text-[12px] text-muted-foreground" data-oid="61580bba8b">Agenda de ejemplo · horarios de Bogotá (COT)</p>

      <AnimatePresence>
        {detail && (
          <EventDetail
            key={detail.id}
            event={detail}
            now={now}
            joined={joined.includes(detail.id)}
            onClose={() => setDetailId(null)}
            onJoin={() => setRsvp(detail)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {rsvp && (
          <RsvpSheet
            event={rsvp}
            onClose={() => setRsvp(null)}
            onDone={(id) => setJoined((j) => [...j, id])}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function RsvpSheet({ event, onClose, onDone }: { event: PokerEvent; onClose: () => void; onDone: (id: string) => void }) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [adult, setAdult] = useState(false)
  const [optIn, setOptIn] = useState(true)
  const [sent, setSent] = useState(false)
  const digits = phone.replace(/\D/g, "")
  const valid = name.trim().length >= 2 && digits.length === 10 && adult

  const submit = () => {
    if (!valid) return
    saveLead({ eventId: event.id, name: name.trim(), phone: digits, optIn, createdAt: new Date().toISOString() })
    onDone(event.id)
    setSent(true)
  }

  return (
    <motion.div className="fixed inset-0 z-[60] mx-auto flex max-w-[440px] items-end bg-background/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} data-oid="d79ba083ce" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div
        className="w-full"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(ev) => ev.stopPropagation()} data-oid="e2ab651462"
      >
        <div role="dialog" aria-modal="true" aria-labelledby="rsvp-title" className="rounded-t-[32px] border-t-2 border-primary bg-card px-ds-lg pb-[50px] pt-ds-md" data-oid="7f381c1206" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|expression:de05e0a5e4f2">
          <div className="mx-auto h-1.5 w-12 rounded-full bg-muted" data-oid="9043a30ca3" />
          <div className="mt-ds-md flex items-start justify-between gap-ds-md" data-oid="f70a72f9a7">
            <div data-oid="ea7827f3ec">
              <p className="font-label text-[12px] font-semibold uppercase tracking-[0.12em] text-secondary" data-oid="427723924e">{`${dayLabel(event.start, Date.now())} · ${timeRange(event)}`}</p>
              <h3 id="rsvp-title" className="mt-ds-xs font-heading text-[26px] font-bold uppercase leading-tight text-foreground" data-oid="5db8e9ab64">{event.name}</h3>
            </div>
            <button type="button" aria-label="Cerrar" onClick={onClose} className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-foreground transition active:scale-90" data-oid="5d8293c18a">
              <X className="size-5" data-oid="222b88c774" />
            </button>
          </div>

          {sent ? (
            <div className="py-ds-xl text-center" data-oid="463cdc9c97">
              <div className="mx-auto grid size-16 place-items-center rounded-full bg-primary text-primary-foreground" data-oid="d370cbf3ee">
                <Check className="size-8" data-oid="63c37adaad" />
              </div>
              <h4 className="mt-ds-md font-display text-[40px] leading-none text-primary" data-oid="dbbf45a20d">¡NOS VEMOS ALLÁ!</h4>
              <p className="mx-auto mt-ds-sm max-w-[300px] font-body text-[15px] text-muted-foreground" data-oid="f203340c06">Guardamos tu cupo. Llega con tu combo o solo: en Poker siempre sales con amigos nuevos.</p>
              <button type="button" onClick={onClose} className="ds-button ds-button-primary mt-ds-lg w-full py-ds-md" data-oid="02ec8a5dff">Listo</button>
            </div>
          ) : (
            <div className="mt-ds-md flex flex-col gap-ds-md" data-oid="e856a7ab0e">
              <div className="ds-field" data-oid="a505fa35c2">
                <label htmlFor="rsvp-name" className="ds-field-label" data-oid="d982637ac6">Tu nombre</label>
                <input id="rsvp-name" className="ds-input h-12" autoComplete="name" placeholder="Ej. Laura Gómez" value={name} onChange={(ev) => setName(ev.target.value)} data-oid="4c3ff821af" />
              </div>
              <div className="ds-field" data-oid="bde40ff936">
                <label htmlFor="rsvp-phone" className="ds-field-label" data-oid="7603465119">WhatsApp</label>
                <input id="rsvp-phone" className="ds-input h-12" inputMode="tel" autoComplete="tel" placeholder="300 123 4567" value={phone} onChange={(ev) => setPhone(ev.target.value)} data-oid="4938365a13" />
              </div>
              <label className="flex items-start gap-ds-sm font-body text-[14px] text-foreground" data-oid="c6dfec84da">
                <input type="checkbox" checked={adult} onChange={(ev) => setAdult(ev.target.checked)} className="mt-1 size-5 accent-primary" data-oid="b57378a750" />
                <span data-oid="81537b4b22">Confirmo que soy mayor de 18 años.</span>
              </label>
              <label className="flex items-start gap-ds-sm font-body text-[14px] text-foreground" data-oid="b45ea17d67">
                <input type="checkbox" checked={optIn} onChange={(ev) => setOptIn(ev.target.checked)} className="mt-1 size-5 accent-primary" data-oid="eb4c7319c8" />
                <span data-oid="8c9c2d1d6f">Quiero recibir por WhatsApp nuevos eventos y promociones de Poker.</span>
              </label>
              <button type="button" onClick={submit} disabled={!valid} className="ds-button ds-button-primary w-full py-ds-md text-[17px]" data-oid="da3261ece9">Confirmar mi cupo</button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
