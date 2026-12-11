import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Suits } from "./Suits"

export function ScrollMarquee() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const x1 = useTransform(scrollYProgress, [0, 1], ["5%", "-45%"])
  const x2 = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"])

  return (
    <div ref={ref} className="relative -mx-ds-lg my-ds-2xl overflow-hidden py-ds-lg" data-oid="3654a0ad57" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ x: x1 }} className="-rotate-3" data-oid="b70b2721bb" data-oid-style-dynamic="x">
        <div className="flex w-max items-center gap-ds-md bg-primary px-ds-md py-ds-sm" data-oid="32e11fc488">
          <span className="whitespace-nowrap font-display text-[44px] leading-none text-primary-foreground" data-oid="67663f47a2">DESTAPA · REGISTRA · GANA · DESTAPA · REGISTRA · GANA ·</span>
        </div>
      </motion.div>
      <motion.div style={{ x: x2 }} className="mt-ds-sm rotate-2" data-oid="28f0ad590b" data-oid-style-dynamic="x">
        <div className="flex w-max items-center gap-ds-md bg-secondary px-ds-md py-ds-sm" data-oid="8c7906b05c">
          <span className="whitespace-nowrap font-display text-[44px] leading-none text-secondary-foreground" data-oid="c3c85892e1">EL AMIGO QUE UNE A LOS AMIGOS</span>
          <Suits />
          <span className="whitespace-nowrap font-display text-[44px] leading-none text-secondary-foreground" data-oid="ff855e0402">EL AMIGO QUE UNE A LOS AMIGOS</span>
          <Suits />
        </div>
      </motion.div>
    </div>
  )
}
