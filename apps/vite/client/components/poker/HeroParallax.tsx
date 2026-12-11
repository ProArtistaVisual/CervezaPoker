import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { ArrowRight, Trophy } from "lucide-react"
import { assetPath } from "../../lib/assetPath"
import { nextPrize } from "../../lib/caps"
import { AmistadBanner } from "./AmistadBanner"
import { BottleCap } from "./BottleCap"

const HERO_IMG = assetPath("mercury-stock/adobe-stock-593549989-54ef6a7d018c.jpg")
const HERO_IMG_2 = assetPath("mercury-stock/adobe-stock-266022103-ecaa4f5b88b2.jpg")
const HERO_IMG_3 = assetPath("mercury-stock/adobe-stock-218969599-eec975849d4a.jpg")
const SLIDE_MS = 5500

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const rise = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
}
const pop = {
  hidden: { opacity: 0, scale: 0.2, rotate: -90 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring" as const, stiffness: 180, damping: 14, delay: 0.6 } },
}

export function HeroParallax({ total, onRegister, onPrizes }: { total: number; onRegister: () => void; onPrizes: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setSlide((s) => (s + 1) % 3), SLIDE_MS)
    return () => window.clearInterval(id)
  }, [slide])
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 })

  const imgY = useTransform(p, [0, 1], ["0%", "38%"])
  const imgScale = useTransform(p, [0, 1], [1.12, 1.4])
  const line1X = useTransform(p, [0, 1], ["0%", "-55%"])
  const line2X = useTransform(p, [0, 1], ["0%", "45%"])
  const titleY = useTransform(p, [0, 1], [0, -120])
  const bannerY = useTransform(p, [0, 1], [0, -40])
  const cardY = useTransform(p, [0, 1], [0, 80])
  const fade = useTransform(p, [0, 0.7], [1, 0])
  const capAY = useTransform(p, [0, 1], [0, -520])
  const capARot = useTransform(p, [0, 1], [0, 320])
  const capBY = useTransform(p, [0, 1], [0, -260])
  const capBRot = useTransform(p, [0, 1], [0, -200])
  const capCY = useTransform(p, [0, 1], [0, -700])
  const capCRot = useTransform(p, [0, 1], [0, 540])

  const next = nextPrize(total)
  const pct = next ? Math.min(100, Math.round((total / next.points) * 100)) : 100

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[780px] overflow-hidden" data-oid="440e577b23" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div className="absolute inset-0 bg-card" style={{ y: imgY, scale: imgScale }} data-oid="52e48385ba" data-oid-style-dynamic="y,scale">
        <img
          src={HERO_IMG}
          alt="Amigos brindando con cerveza"
          data-active={slide === 0}
          className="absolute inset-0 h-full w-full scale-110 object-cover object-[60%_center] opacity-0 transition-[opacity,transform] duration-[1400ms,7000ms] ease-out data-[active=true]:scale-100 data-[active=true]:opacity-100"
          onError={(event) => {
            event.currentTarget.hidden = true
          }} data-oid="917947e687"
        />
        <img
          src={HERO_IMG_2}
          alt="Amigos celebrando con cervezas al aire libre"
          data-active={slide === 1}
          className="absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-0 transition-[opacity,transform] duration-[1400ms,7000ms] ease-out data-[active=true]:scale-100 data-[active=true]:opacity-100"
          onError={(event) => {
            event.currentTarget.hidden = true
          }} data-oid="77f0fbc347"
        />
        <img
          src={HERO_IMG_3}
          alt="Cerveza fría sirviéndose en un vaso"
          data-active={slide === 2}
          className="absolute inset-0 h-full w-full scale-110 object-cover object-[40%_center] opacity-0 transition-[opacity,transform] duration-[1400ms,7000ms] ease-out data-[active=true]:scale-100 data-[active=true]:opacity-100"
          onError={(event) => {
            event.currentTarget.hidden = true
          }} data-oid="f85c3fd499"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-secondary/25 mix-blend-multiply" data-oid="fe23566ae3" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/80 via-background/10 to-background" data-oid="bad5dad447" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/90 to-transparent" data-oid="5a3e051c4c" />

      <motion.div className="pointer-events-none absolute right-[-18px] top-[150px] w-28" style={{ y: capAY, rotate: capARot }} data-oid="eeb19dbd41" data-oid-style-dynamic="y,rotate">
        <motion.div initial="hidden" animate="visible" variants={pop} data-oid="8c9a9e42f3">
          <BottleCap />
        </motion.div>
      </motion.div>
      <motion.div className="pointer-events-none absolute left-[-14px] top-[300px] w-16" style={{ y: capBY, rotate: capBRot }} data-oid="73b3c80d1a" data-oid-style-dynamic="y,rotate">
        <motion.div initial="hidden" animate="visible" variants={pop} data-oid="be98fde0f6">
          <BottleCap variant="red" />
        </motion.div>
      </motion.div>
      <motion.div className="pointer-events-none absolute right-[70px] top-[420px] w-12 blur-[1px]" style={{ y: capCY, rotate: capCRot }} data-oid="c1cefa1751" data-oid-style-dynamic="y,rotate">
        <motion.div initial="hidden" animate="visible" variants={pop} data-oid="a315d3ab45">
          <BottleCap />
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 flex h-full flex-col justify-end px-ds-lg pb-[150px]"
        initial="hidden"
        animate="visible"
        variants={stagger} data-oid="6be456fb48"
      >
        <motion.div style={{ y: titleY, opacity: fade }} data-oid="504864fe87" data-oid-style-dynamic="y,opacity">
          <div className="mb-ds-lg flex items-center gap-ds-sm" data-oid="615f57312d">
            <button type="button" aria-label="Imagen 1" aria-current={slide === 0} onClick={() => setSlide(0)} className="h-1.5 w-4 rounded-full bg-foreground/40 transition-all duration-500 aria-[current=true]:w-10 aria-[current=true]:bg-primary" data-oid="7d441575f8" />
            <button type="button" aria-label="Imagen 2" aria-current={slide === 1} onClick={() => setSlide(1)} className="h-1.5 w-4 rounded-full bg-foreground/40 transition-all duration-500 aria-[current=true]:w-10 aria-[current=true]:bg-primary" data-oid="059043f4a7" />
            <button type="button" aria-label="Imagen 3" aria-current={slide === 2} onClick={() => setSlide(2)} className="h-1.5 w-4 rounded-full bg-foreground/40 transition-all duration-500 aria-[current=true]:w-10 aria-[current=true]:bg-primary" data-oid="866dd7de05" />
          </div>
          <motion.div variants={rise} data-oid="ce8edc7ed8">
            <p className="mb-ds-sm inline-block rounded-full bg-secondary px-ds-md py-ds-xs font-label text-[13px] font-semibold uppercase tracking-[0.12em] text-secondary-foreground" data-oid="f0531fe6db">Temporada 2026 · Tapas que premian</p>
          </motion.div>
          <motion.div variants={rise} style={{ x: line1X }} data-oid="180a1f8aa7" data-oid-style-dynamic="x">
            <h1 className="font-display text-[92px] leading-[0.86] text-primary drop-shadow-[0_6px_0_rgba(0,0,0,0.35)]" data-oid="8fb1e5c333">CADA TAPA</h1>
          </motion.div>
          <motion.div variants={rise} style={{ x: line2X }} data-oid="51d6440d78" data-oid-style-dynamic="x">
            <p className="text-right font-display text-[120px] leading-[0.86] text-foreground drop-shadow-[0_6px_0_rgba(0,0,0,0.35)]" data-oid="610083ba2f">CUENTA</p>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: bannerY, opacity: fade }} className="mt-ds-md" data-oid="8cc4c7a717" data-oid-style-dynamic="y,opacity">
          <motion.div variants={rise} data-oid="92cd675d10">
            <AmistadBanner />
          </motion.div>
        </motion.div>

        <motion.div style={{ y: cardY }} className="mt-ds-lg" data-oid="dc2e7af4c5" data-oid-style-dynamic="y">
          <motion.div variants={rise} data-oid="c2f20fff3f">
            <div className="rounded-[28px] border border-primary/30 bg-card/80 p-ds-md backdrop-blur-xl" data-oid="fe254ed6df">
              <div className="flex items-end justify-between" data-oid="7cddef3dc5">
                <div data-oid="3661ac3f8f">
                  <p className="font-label text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground" data-oid="3c573f8806">Tus puntos</p>
                  <p className="font-display text-[44px] leading-none text-primary" data-oid="7b306cac00">{total.toLocaleString("es-CO")}</p>
                </div>
                <button type="button" onClick={onPrizes} className="flex items-center gap-ds-xs text-right font-body text-[13px] text-muted-foreground transition active:scale-95" data-oid="2f97209e6d">
                  <Trophy className="size-4 text-primary" data-oid="fdbfd4d0d1" />
                  <span data-oid="e94ef14015">{next ? `${next.points - total} pts para ${next.name}` : "¡Todos los premios asegurados!"}</span>
                </button>
              </div>
              <div className="mt-ds-sm h-2.5 overflow-hidden rounded-full bg-muted" data-oid="a63444afac">
                <div className="h-full rounded-full bg-gradient-to-r from-secondary to-primary" style={{ width: `${pct}%` }} data-oid="2337512419" data-oid-style-dynamic="width" />
              </div>
              <button type="button" onClick={onRegister} className="ds-button ds-button-primary mt-ds-md flex w-full items-center justify-center gap-ds-sm py-ds-md text-[17px]" data-oid="ca993c197c">
                Registrar tapa o cerveza
                <ArrowRight className="size-5" data-oid="a52917d251" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
