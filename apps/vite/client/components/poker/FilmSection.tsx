import { useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion"
import { Club, Diamond, Heart, Play, Spade, X } from "lucide-react"
import { assetPath } from "../../lib/assetPath"
import { useGifAsVideo } from "../../lib/gifToVideo"

const FILM = assetPath("mercury-assets/urn_aaid_sc_US_e3aff022-1198-4625-b7ff-6a616bfd8ff9-501aa329232539.5f7354af6a5eb.gif")

export function FilmSection() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const near = useInView(ref, { once: true, margin: "400px 0px" })
  const video = useGifAsVideo(FILM, near)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1])
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0])
  const headY = useTransform(scrollYProgress, [0, 1], [80, 0])

  return (
    <section ref={ref} className="relative py-ds-xl" data-oid="55911313e4" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ y: headY }} data-oid="47290ffd52" data-oid-style-dynamic="y">
        <p className="font-label text-[13px] font-semibold uppercase tracking-[0.18em] text-secondary" data-oid="c5e712902a">Poker Film</p>
        <h2 className="mt-ds-xs font-display text-[52px] leading-[0.92] text-foreground" data-oid="f4d125c8c0">LA AMISTAD EN MOVIMIENTO</h2>
      </motion.div>

      <div className="[perspective:900px]" data-oid="b17a167e98">
      <motion.div style={{ scale, rotateX }} className="mt-ds-lg origin-bottom" data-oid="4292418218" data-oid-style-dynamic="scale,rotateX">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative block w-full overflow-hidden rounded-[24px] border-2 border-primary bg-foreground shadow-[0_30px_60px_rgba(0,0,0,0.6)] transition active:scale-[0.98]" data-oid="04bb374d3b" data-oid-text-editable="false" data-oid-text-source="expression:75ddc33cbb1e|element:div|element:span"
        >
          {video ? (
            <video src={video} autoPlay loop muted playsInline preload="auto" aria-label="Animación Es producto de la amistad" className="aspect-[1400/335] w-full scale-[1.35] object-contain" data-oid="950fece224" />
          ) : near ? (
            <img src={FILM} alt="Animación Es producto de la amistad" className="aspect-[1400/335] w-full scale-[1.35] object-contain" data-oid="1aa6d8cd91" />
          ) : (
            <div className="aspect-[1400/335] w-full" data-oid="2eabba552a" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" data-oid="83038d7616" />
          <span className="absolute bottom-ds-sm right-ds-sm flex items-center gap-ds-xs rounded-full bg-secondary px-ds-md py-ds-xs font-label text-[13px] font-semibold uppercase tracking-[0.08em] text-secondary-foreground" data-oid="9a7bb6a862">
            <Play className="size-3.5 fill-current" data-oid="1e4cfa9b23" />
            Ver film
          </span>
        </button>
      </motion.div>
      </div>

      <div className="mt-ds-md flex items-center justify-center gap-ds-lg text-muted-foreground" data-oid="eea50929c6">
        <Heart className="size-3.5 fill-current" data-oid="0e9402401a" />
        <Club className="size-3.5 fill-current" data-oid="73bc9f2d7f" />
        <Diamond className="size-3.5 fill-current" data-oid="39ab72d19e" />
        <Spade className="size-3.5 fill-current" data-oid="b1e089e017" />
        <span className="font-label text-[15px] font-semibold tracking-[0.6em]" data-oid="fb7770d241">FILM</span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 mx-auto flex max-w-[440px] flex-col items-center justify-center bg-background/95 px-ds-md backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }} data-oid="133adbc311"
          >
            <button
              type="button"
              aria-label="Cerrar film"
              onClick={() => setOpen(false)}
              className="absolute right-ds-lg top-16 grid size-11 place-items-center rounded-full bg-card text-foreground transition active:scale-90" data-oid="3363828407"
            >
              <X className="size-5" data-oid="9b973df819" />
            </button>
            <motion.div
              className="w-full"
              initial={{ scale: 0.6, rotate: -6, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }} data-oid="9bc0d76ab0"
            >
              <div className="overflow-hidden rounded-[20px] bg-foreground" data-oid="f59675ce77">
                {video ? (
                  <video src={video} autoPlay loop muted playsInline aria-label="Film Es producto de la amistad" className="aspect-[1400/335] w-full object-contain" data-oid="50e9781bab" />
                ) : (
                  <img src={FILM} alt="Film Es producto de la amistad" className="aspect-[1400/335] w-full object-contain" data-oid="fe9d7e25e6" />
                )}
              </div>
            </motion.div>
            <h3 className="mt-ds-xl text-center font-display text-[40px] leading-none text-primary" data-oid="3955d06929">ES PRODUCTO DE LA AMISTAD</h3>
            <p className="mt-ds-sm max-w-[300px] text-center font-body text-[15px] text-muted-foreground" data-oid="7406161ad1">Que perdamos y celebremos. Que un amigo sirva mal y aún así lo dejemos. Eso es Poker.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
