import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../../lib/assetPath"

const CIRCLE_IMG = assetPath("mercury-stock/adobe-stock-340794717-675e0eda23c5.jpg")

export function DiaAmigos() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-40, 40])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.05, 0.9])
  const textY = useTransform(scrollYProgress, [0, 1], [120, -120])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, -180])

  return (
    <section ref={ref} className="relative -mx-ds-lg overflow-hidden py-ds-3xl" data-oid="5cf9bbbc49" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(348.7_100%_44.7%/0.45),transparent_65%)]" data-oid="38f30f8831" />
      <div className="relative mx-auto size-[340px]" data-oid="ca6ccfe291">
        <motion.div style={{ rotate: ringRotate }} className="absolute inset-[-14px] rounded-full border-[3px] border-dashed border-primary" data-oid="5d11ba07d6" data-oid-style-dynamic="rotate" />
        <motion.div style={{ rotate, scale }} className="absolute inset-0 overflow-hidden rounded-full border-4 border-primary bg-accent" data-oid="7a57dd7413" data-oid-style-dynamic="rotate,scale">
          <img src={CIRCLE_IMG} alt="Amigos celebrando en círculo" className="h-full w-full scale-125 object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="429bef4fa4" />
        </motion.div>
        <div className="absolute -top-ds-md left-1/2 -translate-x-1/2 rotate-[-4deg]" data-oid="3042513e9f">
          <p className="whitespace-nowrap rounded-md bg-secondary px-ds-md py-ds-xs font-display text-[26px] leading-none text-secondary-foreground shadow-lg" data-oid="54cdb11d79">12 DE MARZO</p>
        </div>
      </div>
      <motion.div style={{ y: textY }} className="relative px-ds-lg text-center" data-oid="1075076ba8" data-oid-style-dynamic="y">
        <h2 className="mt-ds-xl font-display text-[64px] leading-[0.9] text-primary" data-oid="c40967a2c6">DÍA DE LOS AMIGOS</h2>
        <p className="mx-auto mt-ds-md max-w-[320px] font-body text-[16px] text-foreground/85" data-oid="d596ffa8ef">Se vive una sola vez al año. Ese día cada tapa registrada vale doble y el bono amistad suma 1.000 pts.</p>
        <p className="mt-ds-md font-label text-[15px] font-semibold uppercase tracking-[0.12em] text-secondary" data-oid="80e6cf9210">Célebralo con Poker</p>
      </motion.div>
    </section>
  )
}
