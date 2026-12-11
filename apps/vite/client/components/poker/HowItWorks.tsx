import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../../lib/assetPath"

const CAPS_IMG = assetPath("mercury-stock/adobe-stock-101500609-fbbb82204db2.jpg")
const BEER_IMG = assetPath("mercury-stock/adobe-stock-373318158-1b7baa913537.jpg")
const POOL_IMG = assetPath("mercury-stock/adobe-stock-853907023-eb1023fde0cc.jpg")

function useCardParallax() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"])
  const numY = useTransform(scrollYProgress, [0, 1], [60, -60])
  return { ref, imgY, numY }
}

export function HowItWorks() {
  const a = useCardParallax()
  const b = useCardParallax()
  const c = useCardParallax()

  return (
    <section className="relative py-ds-xl" data-oid="b031e24716" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <p className="font-label text-[13px] font-semibold uppercase tracking-[0.18em] text-primary" data-oid="7b1e1bab7c">Cómo funciona</p>
      <h2 className="mt-ds-xs font-display text-[52px] leading-[0.92] text-foreground" data-oid="40096db39b">TRES PASOS, UN PARCHE</h2>

      <div className="mt-ds-lg flex flex-col gap-ds-lg" data-oid="454c01b467">
        <div ref={a.ref} className="sticky top-[120px] overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_-20px_40px_rgba(0,0,0,0.45)]" data-oid="b14e468e7d">
          <div className="relative h-[230px] overflow-hidden bg-muted" data-oid="ca152c8e1a">
            <motion.img style={{ y: a.imgY }} src={CAPS_IMG} alt="Tapas de cerveza" className="absolute inset-0 h-[136%] w-full -translate-y-[13%] object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="56163503dd" data-oid-style-dynamic="y" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card to-transparent" data-oid="1855c9582f" />
            <motion.div style={{ y: a.numY }} className="absolute right-ds-md top-ds-sm" data-oid="d9b36a98ea" data-oid-style-dynamic="y">
              <span className="font-display text-[110px] leading-none text-primary/90" data-oid="9e322550e7">01</span>
            </motion.div>
          </div>
          <div className="p-ds-lg pt-0" data-oid="c08b5bc04b">
            <h3 className="font-heading text-[28px] font-bold uppercase leading-[1.1] text-primary" data-oid="1c45660c54">Destapa tu Poker</h3>
            <p className="mt-ds-xs font-body text-[15px] text-muted-foreground" data-oid="2f3e9cf886">Debajo de cada tapa y en el fondo de cada lata hay un código único de 10 caracteres.</p>
          </div>
        </div>

        <div ref={b.ref} className="sticky top-[140px] overflow-hidden rounded-[28px] border border-border bg-accent shadow-[0_-20px_40px_rgba(0,0,0,0.45)]" data-oid="f366ec8b7f">
          <div className="relative h-[230px] overflow-hidden bg-muted" data-oid="d15a24542f">
            <motion.img style={{ y: b.imgY }} src={BEER_IMG} alt="Cerveza fría con espuma" className="absolute inset-0 h-[136%] w-full -translate-y-[13%] object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="f59b2eaf9e" data-oid-style-dynamic="y" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent to-transparent" data-oid="70f09eff6e" />
            <motion.div style={{ y: b.numY }} className="absolute right-ds-md top-ds-sm" data-oid="987f0fa8b3" data-oid-style-dynamic="y">
              <span className="font-display text-[110px] leading-none text-foreground/90" data-oid="733287ac99">02</span>
            </motion.div>
          </div>
          <div className="p-ds-lg pt-0" data-oid="0d4d4901c3">
            <h3 className="font-heading text-[28px] font-bold uppercase leading-[1.1] text-foreground" data-oid="2aadb52d31">Registra el código</h3>
            <p className="mt-ds-xs font-body text-[15px] text-foreground/80" data-oid="13c181124d">Tapa: 10 pts · Lata: 15 pts · Six pack: 60 pts. Suma con cada cerveza que compartes.</p>
          </div>
        </div>

        <div ref={c.ref} className="sticky top-[160px] overflow-hidden rounded-[28px] border border-primary bg-primary shadow-[0_-20px_40px_rgba(0,0,0,0.45)]" data-oid="b59f9f8f3b">
          <div className="relative h-[230px] overflow-hidden bg-muted" data-oid="daeaa5d53e">
            <motion.img style={{ y: c.imgY }} src={POOL_IMG} alt="Amigos jugando billar" className="absolute inset-0 h-[136%] w-full -translate-y-[13%] object-cover" onError={(e) => { e.currentTarget.hidden = true }} data-oid="db7384903f" data-oid-style-dynamic="y" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary to-transparent" data-oid="140e6bd7db" />
            <motion.div style={{ y: c.numY }} className="absolute right-ds-md top-ds-sm" data-oid="9c3288f1f1" data-oid-style-dynamic="y">
              <span className="font-display text-[110px] leading-none text-secondary" data-oid="1a5b01e378">03</span>
            </motion.div>
          </div>
          <div className="p-ds-lg pt-0" data-oid="74ba72631e">
            <h3 className="font-heading text-[28px] font-bold uppercase leading-[1.1] text-primary-foreground" data-oid="4dd8b521be">Gana con los panas</h3>
            <p className="mt-ds-xs font-body text-[15px] text-primary-foreground/80" data-oid="b67b026996">El 31 de diciembre entregamos los premios según tus puntos acumulados del año.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
