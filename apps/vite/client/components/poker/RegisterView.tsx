import { useEffect, useRef, useState } from "react"
import { AnimatePresence, animate, motion, useScroll, useTransform } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { KIND_LABEL, KIND_POINTS, normalizeCode, randomCode, type AddResult, type Entry, type EntryKind } from "../../lib/caps"
import { Lottie } from "lottie-react"
import { confettiFor } from "../../lib/confettiLottie"
import { playSuccessSound, vibrateSuccess } from "../../lib/sound"
import { BottleCap } from "./BottleCap"

export function RegisterView({ add, entries }: { add: (code: string, kind: EntryKind) => AddResult; entries: Entry[] }) {
  const [code, setCode] = useState("")
  const [kind, setKind] = useState<EntryKind>("tapa")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<Entry | null>(null)
  const [shownPoints, setShownPoints] = useState(0)
  const [countDone, setCountDone] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const bgX = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"])
  const capY = useTransform(scrollYProgress, [0, 1], [0, 200])

  useEffect(() => {
    if (!success) return
    setShownPoints(0)
    setCountDone(false)
    const controls = animate(0, success.points, {
      duration: 0.8,
      delay: 0.15,
      ease: [0.16, 1, 0.3, 1] as const,
      onUpdate: (v) => setShownPoints(Math.round(v)),
      onComplete: () => setCountDone(true),
    })
    const id = window.setTimeout(() => setSuccess(null), 1500)
    return () => {
      controls.stop()
      window.clearTimeout(id)
    }
  }, [success])

  const submit = () => {
    const res = add(code, kind)
    if (res.ok) {
      playSuccessSound()
      vibrateSuccess()
      setError(null)
      setSuccess(res.entry)
      setCode("")
    } else {
      setError(res.error)
    }
  }

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden px-ds-lg pb-[150px] pt-[120px]" data-oid="2a038f608b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false">
      <motion.div style={{ x: bgX }} className="pointer-events-none absolute left-0 top-[110px] whitespace-nowrap" data-oid="99f8ceca3f" data-oid-style-dynamic="x">
        <span className="font-display text-[180px] leading-none text-card" data-oid="3f5e200ffa">REGISTRA · REGISTRA</span>
      </motion.div>

      <div className="relative" data-oid="3da39ca458">
        <p className="font-label text-[13px] font-semibold uppercase tracking-[0.18em] text-secondary" data-oid="b371b68188">Suma puntos</p>
        <h1 className="mt-ds-xs font-display text-[60px] leading-[0.9] text-primary" data-oid="3e9d96edd5">REGISTRA TU TAPA</h1>
      </div>

      <motion.div style={{ y: capY }} className="relative mx-auto my-ds-lg w-40" data-oid="8a35c8d761" data-oid-style-dynamic="y">
        <motion.div animate={{ rotate: code.length * 36 }} transition={{ type: "spring", stiffness: 120, damping: 12 }} data-oid="da3b98eec8">
          <BottleCap variant={kind === "lata" ? "red" : "gold"} />
        </motion.div>
        <p className="absolute -bottom-ds-sm left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-card px-ds-md py-ds-xs font-label text-[14px] font-semibold tracking-[0.06em] text-primary" data-oid="c11d91b90a" data-oid-text-editable="false" data-oid-text-source="text|expression:34633e6b4fa8|text">+{KIND_POINTS[kind]} PTS</p>
      </motion.div>

      <div className="relative rounded-[28px] border border-border bg-card/90 p-ds-lg backdrop-blur-xl" data-oid="a3c844c322" data-oid-text-editable="false" data-oid-text-source="element:fieldset|element:div|expression:6a23a89dedaf|element:button|element:button">
        <fieldset data-oid="13b7490114">
          <legend className="font-label text-[13px] font-semibold uppercase tracking-[0.12em] text-muted-foreground" data-oid="dc41921ac8">¿Qué vas a registrar?</legend>
          <div className="ds-radio-group mt-ds-sm grid grid-cols-3 gap-ds-sm" data-oid="18c2e39687">
            <label className="ds-radio flex-col touch-manipulation select-none transition-[scale,border-color,background-color,color] duration-150 ease-out active:scale-[0.94] justify-center rounded-2xl border border-border py-ds-sm text-center has-[:checked]:border-primary has-[:checked]:bg-primary/10" data-oid="2c1dc5a9d9">
              <input type="radio" name="kind" value="tapa" checked={kind === "tapa"} onChange={() => setKind("tapa")} data-oid="bfe95ebb13" />
              <span className="font-label text-[14px] font-semibold uppercase" data-oid="601c80fa37">Tapa</span>
            </label>
            <label className="ds-radio flex-col touch-manipulation select-none transition-[scale,border-color,background-color,color] duration-150 ease-out active:scale-[0.94] justify-center rounded-2xl border border-border py-ds-sm text-center has-[:checked]:border-primary has-[:checked]:bg-primary/10" data-oid="8e0be1f6e5">
              <input type="radio" name="kind" value="lata" checked={kind === "lata"} onChange={() => setKind("lata")} data-oid="0ffb803010" />
              <span className="font-label text-[14px] font-semibold uppercase" data-oid="4b4dde8038">Lata</span>
            </label>
            <label className="ds-radio flex-col touch-manipulation select-none transition-[scale,border-color,background-color,color] duration-150 ease-out active:scale-[0.94] justify-center rounded-2xl border border-border py-ds-sm text-center has-[:checked]:border-primary has-[:checked]:bg-primary/10" data-oid="c8b1462e77">
              <input type="radio" name="kind" value="sixpack" checked={kind === "sixpack"} onChange={() => setKind("sixpack")} data-oid="54cdc3d9e5" />
              <span className="font-label text-[14px] font-semibold uppercase" data-oid="aa297421ec">Six pack</span>
            </label>
          </div>
        </fieldset>

        <div className="ds-field mt-ds-lg" data-oid="569479dacd">
          <label htmlFor="cap-code" className="ds-field-label" data-oid="68082084af">Código bajo la tapa</label>
          <input
            id="cap-code"
            className="ds-input h-14 text-center font-label text-[24px] font-semibold uppercase tracking-[0.3em]"
            placeholder="PK••••••••"
            value={code}
            inputMode="text"
            autoComplete="off"
            onChange={(e) => {
              setCode(normalizeCode(e.target.value))
              setError(null)
            }} data-oid="d2111f98d5"
          />
        </div>
        {error && <p className="mt-ds-sm font-body text-[14px] text-secondary" data-oid="585ed34381">{error}</p>}

        <button type="button" onClick={submit} disabled={code.length < 8} className="ds-button ds-button-primary touch-manipulation select-none transition-[scale,background-color,border-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.96] disabled:active:scale-100 mt-ds-lg flex w-full items-center justify-center gap-ds-sm py-ds-md text-[17px]" data-oid="62d8f7fdd6" data-oid-text-editable="false">
          <Check className="size-5" data-oid="79001571b0" />
          Registrar {KIND_LABEL[kind].toLowerCase()}
        </button>
        <button type="button" onClick={() => setCode(randomCode())} className="ds-button ds-button-secondary touch-manipulation select-none transition-[scale,background-color,border-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.96] mt-ds-sm flex w-full items-center justify-center gap-ds-sm py-ds-md" data-oid="902cb56b30">
          <Sparkles className="size-5" data-oid="67bc7d7f74" />
          Usar código de prueba
        </button>
      </div>

      <div className="relative mt-ds-xl" data-oid="8046f414cb">
        <h2 className="font-heading text-[22px] font-bold uppercase text-foreground" data-oid="06d3cf052e">Últimos registros</h2>
        <ul className="mt-ds-sm flex flex-col gap-ds-sm" data-oid="4bacf0ecc5">
          {entries.slice(0, 3).map((e, index) => (
            <li key={e.id} data-index={index} className="flex items-center justify-between rounded-2xl bg-card px-ds-md py-ds-sm" data-oid="a1c3d82612" data-oid-shared="true" data-oid-instance-targetable="true">
              <span className="font-label text-[15px] font-semibold tracking-[0.12em] text-foreground" data-oid="f416d9c12e" data-oid-shared="true" data-oid-instance-targetable="true">{e.code}</span>
              <span className="font-label text-[15px] font-semibold text-primary" data-oid="e5ab464343" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:689c477adf2f">+{e.points}</span>
            </li>
          ))}
        </ul>
      </div>

      {success && (
        <Lottie
          key={success.id}
          src={confettiFor(success.kind)}
          loop={false}
          autoplay
          rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
          className="pointer-events-none fixed inset-0 z-50 mx-auto h-full w-full max-w-[440px]"
        />
      )}
      <AnimatePresence>
        {success && (
          <motion.div
            key={success.id}
            className="pointer-events-none fixed inset-x-0 top-[124px] z-50 mx-auto max-w-[440px] px-ds-lg"
            initial={{ opacity: 0, y: -90, scale: 0.7, rotate: -4 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: -30, scale: 0.92, transition: { duration: 0.25 } }}
            transition={{ type: "spring", stiffness: 420, damping: 11, mass: 0.8 }} data-oid="00b1e2e1f7"
          >
            <div role="status" className="relative flex items-center gap-ds-md overflow-hidden rounded-[28px] border-2 border-primary bg-gradient-to-br from-card via-card to-accent/40 p-ds-sm pr-ds-md shadow-[0_18px_44px_-14px_color-mix(in_srgb,var(--primary)_55%,transparent)] backdrop-blur-xl" data-oid="155fa23849">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-foreground/10 to-transparent" data-oid="7b54d7143f" />
              <motion.div className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-primary/25 to-transparent" initial={{ x: "0%" }} animate={{ x: "450%" }} transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }} data-oid="256e4af3e8" />
              <motion.div className="relative w-14 shrink-0 rounded-full ring-2 ring-primary/40 ring-offset-2 ring-offset-card" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 9, delay: 0.08 }} data-oid="23ec23446e">
                <BottleCap />
              </motion.div>
              <div className="relative min-w-0 flex-1" data-oid="aa93820cca">
                <h2 className="font-heading text-[20px] font-bold uppercase leading-tight text-foreground" data-oid="f4eed2af54">{success.kind === "tapa" ? "¡Tapa registrada!" : success.kind === "lata" ? "¡Lata registrada!" : success.kind === "bono" ? "¡Bono registrado!" : "¡Six pack registrado!"}</h2>
                <p className="truncate font-body text-[13px] text-muted-foreground" data-oid="aefd442ed9" data-oid-text-editable="false" data-oid-text-source="expression:bfd862af00a2|text|expression:3be066d0fe9c">{KIND_LABEL[success.kind]} · {success.code}</p>
              </div>
              <motion.div
                className="relative shrink-0 overflow-hidden rounded-full shadow-[0_6px_16px_-6px_color-mix(in_srgb,var(--primary)_70%,transparent)]"
                animate={countDone ? { scale: [1, 1.14, 1], filter: ["brightness(1)", "brightness(1.35)", "brightness(1)"] } : { scale: 1, filter: "brightness(1)" }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }} data-oid="db417df46e" data-oid-text-editable="false" data-oid-text-source="element:p|expression:93593ab8dacb"
              >
              <p className="relative rounded-full bg-primary px-ds-sm py-ds-xs font-display text-[28px] leading-none text-primary-foreground" data-oid="42ea856f19" data-oid-text-editable="false" data-oid-text-source="text|expression:7384c66aaa4e">+{shownPoints}</p>
                {countDone && (
                  <motion.div
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-foreground/80 to-transparent"
                    initial={{ x: "0%" }}
                    animate={{ x: "400%" }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }} data-oid="cda797e295"
                  />
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
