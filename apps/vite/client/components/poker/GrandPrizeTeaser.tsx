import { ChevronRight, Plane } from "lucide-react"
import { DRAW_DATE, useCountdown } from "../../lib/caps"

export function GrandPrizeTeaser({ onPrizes }: { onPrizes: () => void }) {
  const t = useCountdown(DRAW_DATE)
  return (
    <section className="py-ds-xl" data-oid="93c984357a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative overflow-hidden rounded-[32px] bg-secondary p-ds-lg" data-oid="91ec71e43d">
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_18px,hsl(349.4_100%_34.5%/0.55)_18px_20px)]" data-oid="91acaf0352" />
        <div className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-primary/30 blur-2xl" data-oid="5b385258d4" />
        <div className="relative" data-oid="392cacff56">
          <div className="flex items-center gap-ds-sm" data-oid="8b3ee2750c">
            <Plane className="size-5 text-primary" data-oid="85eca6fd9d" />
            <p className="font-label text-[13px] font-semibold uppercase tracking-[0.14em] text-primary" data-oid="5f3c3432b0">Gran premio de fin de año</p>
          </div>
          <h2 className="mt-ds-sm font-display text-[48px] leading-[0.92] text-secondary-foreground" data-oid="046b413a16">VIAJE A LA COSTA CON TUS 3 PANAS</h2>
          <div className="mt-ds-lg grid grid-cols-4 gap-ds-sm" data-oid="1192c606f7">
            <div className="rounded-2xl bg-background/40 py-ds-sm text-center" data-oid="6cd0817082">
              <p className="font-display text-[34px] leading-none text-primary" data-oid="b75a669003">{t.days}</p>
              <p className="mt-1 font-body text-[11px] uppercase text-secondary-foreground/80" data-oid="535e84fdd4">Días</p>
            </div>
            <div className="rounded-2xl bg-background/40 py-ds-sm text-center" data-oid="253ad1b25c">
              <p className="font-display text-[34px] leading-none text-primary" data-oid="d3b77d1835">{String(t.hours).padStart(2, "0")}</p>
              <p className="mt-1 font-body text-[11px] uppercase text-secondary-foreground/80" data-oid="e0a9128857">Horas</p>
            </div>
            <div className="rounded-2xl bg-background/40 py-ds-sm text-center" data-oid="0da4721133">
              <p className="font-display text-[34px] leading-none text-primary" data-oid="bd2a298f69">{String(t.minutes).padStart(2, "0")}</p>
              <p className="mt-1 font-body text-[11px] uppercase text-secondary-foreground/80" data-oid="f098967eb9">Min</p>
            </div>
            <div className="rounded-2xl bg-background/40 py-ds-sm text-center" data-oid="5a1f23d48f">
              <p className="font-display text-[34px] leading-none text-primary" data-oid="7ea5d46a53">{String(t.seconds).padStart(2, "0")}</p>
              <p className="mt-1 font-body text-[11px] uppercase text-secondary-foreground/80" data-oid="1202c9351d">Seg</p>
            </div>
          </div>
          <button type="button" onClick={onPrizes} className="ds-button ds-button-primary mt-ds-lg flex w-full items-center justify-center gap-ds-xs py-ds-md" data-oid="8e4c9cf46e">
            Ver todos los premios
            <ChevronRight className="size-5" data-oid="0c56567b3d" />
          </button>
        </div>
      </div>
    </section>
  )
}
