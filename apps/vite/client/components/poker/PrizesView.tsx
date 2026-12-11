import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Award, Lock, ShieldCheck } from "lucide-react"
import { DRAW_DATE, PRIZES, nextPrize, useCountdown } from "../../lib/caps"
import { AmistadBanner } from "./AmistadBanner"

export function PrizesView({ total }: { total: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const titleScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.85])
  const ptsY = useTransform(scrollYProgress, [0, 1], [0, -160])
  const t = useCountdown(DRAW_DATE)
  const next = nextPrize(total)
  const max = PRIZES[PRIZES.length - 1].points

  return (
    <section ref={ref} className="relative min-h-screen px-ds-lg pb-[150px] pt-[120px]" data-oid="c36ba8e0d7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ y: ptsY }} className="pointer-events-none absolute right-[-30px] top-[90px]" data-oid="c759ad8ef8" data-oid-style-dynamic="y">
        <span className="font-display text-[200px] leading-none text-card" data-oid="1c7b2208b9">{Math.floor(total / 100)}</span>
      </motion.div>

      <motion.div style={{ scale: titleScale }} className="relative origin-left" data-oid="b4775797dd" data-oid-style-dynamic="scale">
        <p className="font-label text-[13px] font-semibold uppercase tracking-[0.18em] text-secondary" data-oid="0b5782531c" data-oid-text-editable="false" data-oid-text-source="text|expression:26fa1742f4c8|text">Entrega 31 dic · faltan {t.days} días</p>
        <h1 className="mt-ds-xs font-display text-[64px] leading-[0.9] text-primary" data-oid="b2b90da3c8">TUS PREMIOS</h1>
      </motion.div>

      <div className="relative mt-ds-lg rounded-[28px] bg-primary p-ds-lg text-primary-foreground" data-oid="4b5e8a6a9c">
        <p className="font-label text-[13px] font-semibold uppercase tracking-[0.12em]" data-oid="2d6ef35543">Acumulado 2026</p>
        <p className="font-display text-[64px] leading-none" data-oid="8d1edfe9a5" data-oid-text-editable="false" data-oid-text-source="expression:2a817ecb08c5|element:span">{total.toLocaleString("es-CO")} <span className="text-[28px]" data-oid="a978c6bf81">PTS</span></p>
        <div className="mt-ds-md h-3 overflow-hidden rounded-full bg-primary-foreground/20" data-oid="a2d02ec3d1">
          <div className="h-full rounded-full bg-secondary" style={{ width: `${Math.min(100, (total / max) * 100)}%` }} data-oid="6c9128c9c7" data-oid-style-dynamic="width" />
        </div>
        <p className="mt-ds-sm font-body text-[14px]" data-oid="1366f2c542">{next ? `Te faltan ${(next.points - total).toLocaleString("es-CO")} pts para el ${next.name.toLowerCase()}.` : "¡Tienes todos los premios asegurados!"}</p>
      </div>

      <ul className="relative mt-ds-xl flex flex-col gap-ds-md" data-oid="5dbcfcdf70">
        {PRIZES.map((prize, index) => {
          const unlocked = total >= prize.points
          return (
            <motion.li
              key={prize.id}
              data-unlocked={unlocked}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
              className="flex items-center gap-ds-md rounded-[24px] border border-border bg-card p-ds-md data-[unlocked=true]:border-primary" data-oid="934d0a1031" data-oid-shared="true" data-oid-instance-targetable="true"
            >
              <div data-unlocked={unlocked} className="grid size-14 shrink-0 place-items-center rounded-2xl bg-muted text-muted-foreground data-[unlocked=true]:bg-primary data-[unlocked=true]:text-primary-foreground" data-oid="5caf0e4e4f" data-oid-shared="true" data-oid-instance-targetable="true">
                {unlocked ? <Award className="size-7" data-oid="a34b03eeba" data-oid-shared="true" /> : <Lock className="size-6" data-oid="3d39ba154f" data-oid-shared="true" />}
              </div>
              <div className="min-w-0 flex-1" data-oid="7f8e1941cd" data-oid-shared="true" data-oid-instance-targetable="true">
                <h3 className="font-heading text-[20px] font-bold uppercase leading-[1.1] text-foreground" data-oid="beab360917" data-oid-shared="true" data-oid-instance-targetable="true">{prize.name}</h3>
                <p className="font-body text-[13px] text-muted-foreground" data-oid="35d0f5a213" data-oid-shared="true" data-oid-instance-targetable="true">{prize.detail}</p>
              </div>
              <div className="text-right" data-oid="1902dbbc6b" data-oid-shared="true" data-oid-instance-targetable="true">
                <p className="font-display text-[24px] leading-none text-primary" data-oid="6ca1278e80" data-oid-shared="true" data-oid-instance-targetable="true">{prize.points.toLocaleString("es-CO")}</p>
                <p className="font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground" data-oid="7d1ea56349" data-oid-shared="true" data-oid-instance-targetable="true">{unlocked ? "Asegurado" : "pts"}</p>
              </div>
            </motion.li>
          )
        })}
      </ul>

      <div className="relative mt-ds-xl flex items-start gap-ds-sm rounded-2xl bg-accent p-ds-md" data-oid="6bda471a03">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" data-oid="fb093d30f5" />
        <p className="font-body text-[14px] text-accent-foreground" data-oid="8044872066">Al cierre del año recibes el premio más alto que hayas asegurado. Te contactamos para coordinar la entrega con tus panas.</p>
      </div>

      <AmistadBanner className="mt-ds-xl" />
    </section>
  )
}
