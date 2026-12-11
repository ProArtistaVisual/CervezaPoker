import { Crown, Smartphone, SmartphoneNfc, Users, Volume2, VolumeX } from "lucide-react"
import { nextPrize, PRIZES } from "../../lib/caps"
import { useSoundEnabled, useVibrationEnabled } from "../../lib/sound"
import { BottleCap } from "./BottleCap"
import { LegalFooter } from "./LegalFooter"

export function ProfileView({ total, count }: { total: number; count: number }) {
  const reached = PRIZES.filter((p) => total >= p.points).length
  const next = nextPrize(total)
  const [soundOn, setSoundOn] = useSoundEnabled()
  const [vibrateOn, setVibrateOn] = useVibrationEnabled()
  return (
    <section className="min-h-screen px-ds-lg pt-[120px]" data-oid="4f7e775f93" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-secondary to-accent p-ds-lg" data-oid="ab8f845814">
        <BottleCap className="absolute -right-8 -top-8 w-36 rotate-12 opacity-90" />
        <div className="grid size-20 place-items-center rounded-full border-4 border-primary bg-background" data-oid="c112f30a41">
          <span className="font-display text-[34px] text-primary" data-oid="27c0ffb459">JC</span>
        </div>
        <h1 className="mt-ds-md font-display text-[44px] leading-none text-secondary-foreground" data-oid="5d15b0f1d5">JUAN CAMILO</h1>
        <p className="mt-ds-xs flex items-center gap-ds-xs font-label text-[14px] font-semibold uppercase tracking-[0.08em] text-primary" data-oid="9ce1b0dce9">
          <Crown className="size-4" data-oid="a1a176ae41" />
          Nivel Full House
        </p>
      </div>

      <div className="mt-ds-md grid grid-cols-2 gap-ds-sm" data-oid="d53d353e9a">
        <div className="rounded-[22px] bg-card p-ds-md" data-oid="008b166c72">
          <p className="font-display text-[36px] leading-none text-primary" data-oid="38184d1e4d">{count}</p>
          <p className="mt-ds-xs font-body text-[13px] text-muted-foreground" data-oid="4b8994798d">Registros este año</p>
        </div>
        <div className="rounded-[22px] bg-card p-ds-md" data-oid="fbb3f277a5">
          <p className="font-display text-[36px] leading-none text-primary" data-oid="5b78bf8786" data-oid-text-editable="false" data-oid-text-source="expression:82e8013e426e|text|expression:2fcc88eb271c">{reached}/{PRIZES.length}</p>
          <p className="mt-ds-xs font-body text-[13px] text-muted-foreground" data-oid="94920e3c6d">Premios asegurados</p>
        </div>
      </div>

      <div className="mt-ds-md flex items-center gap-ds-md rounded-[22px] border border-primary/40 bg-card p-ds-md" data-oid="af8efb9c21">
        <Users className="size-8 shrink-0 text-primary" data-oid="9e4ea23743" />
        <p className="font-body text-[14px] text-foreground" data-oid="85a665d267">{next ? `Invita a tus panas: cada amigo que registre su primera tapa te suma 100 pts para el ${next.name.toLowerCase()}.` : "Eres leyenda del parche. ¡Nos vemos el 31!"}</p>
      </div>

      <div className="mt-ds-md flex items-center gap-ds-md rounded-[22px] bg-card p-ds-md" data-oid="fd0a8919e6" data-oid-text-editable="false" data-oid-text-source="expression:9c0153e0d0c9|element:div|element:button">
        {soundOn ? <Volume2 className="size-7 shrink-0 text-primary" data-oid="48afa1a2f1" /> : <VolumeX className="size-7 shrink-0 text-muted-foreground" data-oid="091f793a6a" />}
        <div className="min-w-0 flex-1" data-oid="ce1421443d">
          <label htmlFor="sound-toggle" className="font-label text-[15px] font-semibold uppercase tracking-[0.06em] text-foreground" data-oid="f6207eb38b">Sonido al registrar</label>
          <p className="font-body text-[13px] text-muted-foreground" data-oid="e0e553162b">Un brindis corto cuando tu código es válido.</p>
        </div>
        <button
          id="sound-toggle"
          type="button"
          role="switch"
          aria-checked={soundOn}
          onClick={() => setSoundOn(!soundOn)}
          className="group relative h-8 w-14 shrink-0 rounded-full bg-muted transition-colors aria-checked:bg-primary" data-oid="7e89e2dcf2"
        >
          <span className="absolute left-1 top-1 size-6 rounded-full bg-foreground shadow transition-transform group-aria-checked:translate-x-6 group-aria-checked:bg-primary-foreground" data-oid="bdf9b685a3" />
        </button>
      </div>

      <div className="mt-ds-sm flex items-center gap-ds-md rounded-[22px] bg-card p-ds-md" data-oid="821a1a17c2" data-oid-text-editable="false" data-oid-text-source="expression:abea3ce4eb83|element:div|element:button">
        {vibrateOn ? <SmartphoneNfc className="size-7 shrink-0 text-primary" data-oid="f7eb1a32d7" /> : <Smartphone className="size-7 shrink-0 text-muted-foreground" data-oid="064c872fe4" />}
        <div className="min-w-0 flex-1" data-oid="6c98c4795f">
          <label htmlFor="vibration-toggle" className="font-label text-[15px] font-semibold uppercase tracking-[0.06em] text-foreground" data-oid="e54e364a67">Vibración al registrar</label>
          <p className="font-body text-[13px] text-muted-foreground" data-oid="7bac28427c">Un toque suave en tu teléfono, si lo admite.</p>
        </div>
        <button
          id="vibration-toggle"
          type="button"
          role="switch"
          aria-checked={vibrateOn}
          onClick={() => setVibrateOn(!vibrateOn)}
          className="group relative h-8 w-14 shrink-0 rounded-full bg-muted transition-colors aria-checked:bg-primary" data-oid="ff5814b001"
        >
          <span className="absolute left-1 top-1 size-6 rounded-full bg-foreground shadow transition-transform group-aria-checked:translate-x-6 group-aria-checked:bg-primary-foreground" data-oid="7bdc53f37f" />
        </button>
      </div>

      <h2 className="mt-ds-xl font-heading text-[22px] font-bold uppercase text-foreground" data-oid="a2bfad6837">Reglas de la casa</h2>
      <ol className="mt-ds-sm flex list-decimal flex-col gap-ds-xs pl-ds-lg font-body text-[14px] text-muted-foreground" data-oid="129ed333a1">
        <li data-oid="729177138d">Cada código se puede registrar una sola vez.</li>
        <li data-oid="889a7666f3">Válido para mayores de 18 años.</li>
        <li data-oid="f04840c4ed">Los puntos se cierran el 31 de diciembre a las 8:00 p.m.</li>
        <li data-oid="d28065d76f">Guarda tus tapas hasta recibir tu premio.</li>
      </ol>

      <LegalFooter />
    </section>
  )
}
