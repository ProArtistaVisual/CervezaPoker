import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowLeft, CalendarDays, Check, Clock, MapPin, Navigation, Radio, Sparkles, Users } from "lucide-react"
import { countdown, dayLabel, mapsEmbed, mapsLink, programTime, statusOf, timeRange, type PokerEvent } from "../../lib/events"
import { BottleCap } from "./BottleCap"

export function EventDetail({
  event,
  now,
  joined,
  onClose,
  onJoin,
}: {
  event: PokerEvent
  now: number
  joined: boolean
  onClose: () => void
  onJoin: () => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll({ container: scroller })
  const heroY = useTransform(scrollY, [0, 320], [0, 120])
  const titleY = useTransform(scrollY, [0, 320], [0, -60])
  const capRot = useTransform(scrollY, [0, 400], [12, 200])
  const capY = useTransform(scrollY, [0, 400], [0, -160])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  const status = statusOf(event, now)
  const pct = Math.round((event.taken / event.capacity) * 100)
  const left = event.capacity - event.taken

  return (
    <motion.div
      className="fixed inset-0 z-50 mx-auto max-w-[440px]"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 280, damping: 32 }} data-oid="1980db357b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <div ref={scroller} role="dialog" aria-modal="true" aria-labelledby="event-title" className="h-full overflow-y-auto bg-background pb-[140px]" data-oid="156300c793">
        <div className="relative h-[380px] overflow-hidden" data-oid="a97c6ef263">
          <motion.div style={{ y: heroY }} className="absolute inset-0 bg-gradient-to-br from-secondary via-accent to-background" data-oid="fcea25f567" data-oid-style-dynamic="y" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,color-mix(in_srgb,var(--primary)_35%,transparent),transparent_60%)]" data-oid="1099cee53e" />
          <motion.div style={{ rotate: capRot, y: capY }} className="pointer-events-none absolute -right-10 top-[90px] w-44 opacity-90" data-oid="097254110c" data-oid-style-dynamic="rotate,y">
            <BottleCap />
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" data-oid="c7a0c16082" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Volver a eventos"
            className="absolute left-ds-lg top-[64px] z-10 grid size-11 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur-md transition active:scale-90" data-oid="c1197e4c4b"
          >
            <ArrowLeft className="size-5" data-oid="9f6caa1710" />
          </button>

          <motion.div style={{ y: titleY }} className="absolute inset-x-0 bottom-ds-lg px-ds-lg" data-oid="a36f19eb1a" data-oid-text-editable="false" data-oid-text-source="expression:346a7e01303c|element:h2|element:p" data-oid-style-dynamic="y">
            {status === "live" ? (
              <p className="inline-flex items-center gap-ds-xs rounded-full bg-primary px-ds-sm py-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-primary-foreground" data-oid="77a5bfbe04" data-oid-text-editable="false">
                <Radio className="size-3.5" data-oid="8fec6484a3" />
                {`En vivo · termina en ${countdown(event.end - now)}`}
              </p>
            ) : (
              <p className="inline-flex items-center gap-ds-xs rounded-full bg-background/70 px-ds-sm py-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-foreground backdrop-blur-md" data-oid="5ad172afb7" data-oid-text-editable="false">
                <Clock className="size-3.5 text-primary" data-oid="768bf3d895" />
                {`Empieza en ${countdown(event.start - now)}`}
              </p>
            )}
            <h2 id="event-title" className="mt-ds-sm font-display text-[56px] uppercase leading-[0.9] text-primary drop-shadow-[0_4px_0_rgba(0,0,0,0.35)]" data-oid="966dcf0719">{event.name}</h2>
            <p className="mt-ds-xs font-label text-[14px] font-semibold uppercase tracking-[0.1em] text-foreground" data-oid="7bbffeac80">{`${event.venue} · ${event.zone}`}</p>
          </motion.div>
        </div>

        <div className="px-ds-lg" data-oid="a84cb41bdc">
          <div className="grid grid-cols-2 gap-ds-sm" data-oid="86f499a7e6">
            <div className="rounded-[22px] bg-card p-ds-md" data-oid="df1f9b42c4">
              <CalendarDays className="size-5 text-secondary" data-oid="86d835fc62" />
              <p className="mt-ds-xs font-caption text-[12px] uppercase text-muted-foreground" data-oid="e7adf4a643">Fecha</p>
              <p className="font-heading text-[18px] font-bold capitalize text-foreground" data-oid="d141b5bafa">{dayLabel(event.start, now)}</p>
            </div>
            <div className="rounded-[22px] bg-card p-ds-md" data-oid="1dc16a9970">
              <Clock className="size-5 text-secondary" data-oid="283f372f1c" />
              <p className="mt-ds-xs font-caption text-[12px] uppercase text-muted-foreground" data-oid="9c2d1de738">Hora</p>
              <p className="font-heading text-[18px] font-bold text-foreground" data-oid="bbbaa8e99b">{timeRange(event)}</p>
            </div>
          </div>

          <div className="mt-ds-sm rounded-[22px] border border-primary/40 bg-card p-ds-md" data-oid="e9839b2bc0">
            <div className="flex items-end justify-between" data-oid="5030bb657c">
              <div data-oid="e5a7939f28">
                <p className="flex items-center gap-ds-xs font-caption text-[12px] uppercase text-muted-foreground" data-oid="b28e946982">
                  <Users className="size-4 text-secondary" data-oid="3732bbcc1d" />
                  Cupos
                </p>
                <p className="font-display text-[36px] leading-none text-primary" data-oid="9930fdffb1">{`${event.taken}/${event.capacity}`}</p>
              </div>
              <p className="font-label text-[13px] font-semibold uppercase tracking-[0.06em] text-foreground" data-oid="28070ff6cf">{left > 0 ? `Quedan ${left}` : "Agotado"}</p>
            </div>
            <div className="mt-ds-sm h-2.5 overflow-hidden rounded-full bg-muted" data-oid="ce046fc253">
              <div className="h-full rounded-full bg-gradient-to-r from-secondary to-primary transition-[width] duration-700" style={{ width: `${pct}%` }} data-oid="9f6b625fce" data-oid-style-dynamic="width" />
            </div>
          </div>

          <h3 className="mt-ds-xl font-heading text-[22px] font-bold uppercase text-foreground" data-oid="1f9409714d">De qué se trata</h3>
          <div className="mt-ds-sm flex flex-col gap-ds-sm" data-oid="f9b83f1302">
            {event.details.map((d, index) => (
              <p key={index} className="font-body text-[15px] leading-relaxed text-muted-foreground" data-oid="32a8a40899" data-oid-shared="true" data-oid-instance-targetable="true">{d}</p>
            ))}
          </div>

          <ul className="mt-ds-md flex flex-wrap gap-ds-xs" data-oid="c0e2e089aa">
            {event.tags.map((t) => (
              <li key={t} className="rounded-full border border-primary/40 px-ds-sm py-[2px] font-caption text-[12px] text-primary" data-oid="0af57e4ea4" data-oid-shared="true" data-oid-instance-targetable="true">{t}</li>
            ))}
          </ul>

          <h3 className="mt-ds-xl font-heading text-[22px] font-bold uppercase text-foreground" data-oid="985755dd81">Programa</h3>
          <ol className="relative mt-ds-sm flex flex-col gap-ds-md border-l-2 border-dashed border-primary/50 pl-ds-lg" data-oid="bf076c21d9">
            {event.program.map((p, index) => (
              <li key={index} className="relative" data-oid="0d2af846be" data-oid-shared="true" data-oid-instance-targetable="true">
                <span className="absolute -left-[31px] top-1 size-3.5 rounded-full border-2 border-background bg-primary" data-oid="13f879ce68" data-oid-shared="true" data-oid-instance-targetable="true" />
                <p className="font-label text-[13px] font-semibold uppercase tracking-[0.08em] text-primary" data-oid="2f50d376a1" data-oid-shared="true" data-oid-instance-targetable="true">{programTime(event, p.at)}</p>
                <p className="font-body text-[15px] text-foreground" data-oid="43c25028e9" data-oid-shared="true" data-oid-instance-targetable="true">{p.label}</p>
              </li>
            ))}
          </ol>

          <h3 className="mt-ds-xl font-heading text-[22px] font-bold uppercase text-foreground" data-oid="c31c5faf26">Incluye</h3>
          <ul className="mt-ds-sm flex flex-col gap-ds-xs" data-oid="ea4cab5e2e">
            {event.includes.map((inc) => (
              <li key={inc} className="flex items-center gap-ds-sm font-body text-[15px] text-foreground" data-oid="68d54285f4" data-oid-shared="true" data-oid-instance-targetable="true">
                <Sparkles className="size-4 shrink-0 text-primary" data-oid="01441a0569" data-oid-shared="true" data-oid-instance-targetable="true" />
                <span data-oid="c00aa58fc9" data-oid-shared="true" data-oid-instance-targetable="true">{inc}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-ds-xl font-heading text-[22px] font-bold uppercase text-foreground" data-oid="65ce4b2a28">Cómo llegar</h3>
          <p className="mt-ds-xs flex items-start gap-ds-xs font-body text-[14px] text-muted-foreground" data-oid="ac6241aa78">
            <MapPin className="mt-[2px] size-4 shrink-0 text-secondary" data-oid="37afa2ca2d" />
            <span data-oid="b588bd6218">{event.address}</span>
          </p>
          <div className="mt-ds-sm overflow-hidden rounded-[24px] border-2 border-primary bg-card" data-oid="d20e44a8d6">
            <iframe
              title={`Mapa de ${event.venue}`}
              src={mapsEmbed(event)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[240px] w-full grayscale-[30%]" data-oid="e3bbf7fc3a"
            />
          </div>
          <a href={mapsLink(event)} target="_blank" rel="noreferrer" className="ds-button ds-button-secondary mt-ds-sm flex w-full items-center justify-center gap-ds-sm py-ds-sm" data-oid="706d894862">
            <Navigation className="size-4" data-oid="afb12e85cb" />
            Abrir en Google Maps
          </a>

          <p className="mt-ds-lg text-center font-caption text-[12px] text-muted-foreground" data-oid="a0305002c8">Evento de ejemplo · solo mayores de 18 años · consume con moderación</p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background to-transparent px-ds-lg pb-[42px] pt-ds-lg" data-oid="8c09ae0603">
        {joined ? (
          <button type="button" disabled className="ds-button ds-button-secondary flex w-full items-center justify-center gap-ds-sm py-ds-md text-[17px]" data-oid="ee300de1b9">
            <Check className="size-5" data-oid="00ad5484c8" />
            Ya estás inscrito
          </button>
        ) : (
          <button type="button" onClick={onJoin} disabled={left <= 0} className="ds-button ds-button-primary w-full py-ds-md text-[17px]" data-oid="cb24d74166">
            Me apunto a este evento
          </button>
        )}
      </div>
    </motion.div>
  )
}
