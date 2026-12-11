import { Gift, History, Home, ScanLine, User } from "lucide-react"
import type { Tab } from "../../lib/caps"

export function BottomNav({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[440px] px-ds-md pb-[34px]" data-oid="5ae1651488" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative flex items-end justify-between rounded-[28px] border border-border bg-card/85 px-ds-sm pb-ds-sm pt-ds-sm shadow-[0_-10px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl" data-oid="6b468ff97d">
        <button
          type="button"
          aria-current={tab === "inicio" ? "page" : undefined}
          onClick={() => onChange("inicio")}
          className="flex w-16 flex-col items-center gap-1 rounded-2xl py-ds-xs text-muted-foreground transition active:scale-90 aria-[current=page]:text-primary" data-oid="768ee5a7bf"
        >
          <Home className="size-6" data-oid="a39f06b48b" />
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.06em]" data-oid="49bf290145">Inicio</span>
        </button>
        <button
          type="button"
          aria-current={tab === "premios" ? "page" : undefined}
          onClick={() => onChange("premios")}
          className="flex w-16 flex-col items-center gap-1 rounded-2xl py-ds-xs text-muted-foreground transition active:scale-90 aria-[current=page]:text-primary" data-oid="3787365158"
        >
          <Gift className="size-6" data-oid="7896bf9f4e" />
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.06em]" data-oid="f2050d1540">Premios</span>
        </button>
        <button
          type="button"
          aria-label="Registrar tapa"
          aria-current={tab === "registrar" ? "page" : undefined}
          onClick={() => onChange("registrar")}
          className="-mt-9 grid size-[68px] place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-[0_10px_30px_hsl(44.8_100%_52.7%/0.45)] transition active:scale-90 aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground" data-oid="0927c788ee"
        >
          <ScanLine className="size-7" data-oid="b5de226bdb" />
        </button>
        <button
          type="button"
          aria-current={tab === "historial" ? "page" : undefined}
          onClick={() => onChange("historial")}
          className="flex w-16 flex-col items-center gap-1 rounded-2xl py-ds-xs text-muted-foreground transition active:scale-90 aria-[current=page]:text-primary" data-oid="97e27f2569"
        >
          <History className="size-6" data-oid="af7fe59278" />
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.06em]" data-oid="e625728908">Historial</span>
        </button>
        <button
          type="button"
          aria-current={tab === "perfil" ? "page" : undefined}
          onClick={() => onChange("perfil")}
          className="flex w-16 flex-col items-center gap-1 rounded-2xl py-ds-xs text-muted-foreground transition active:scale-90 aria-[current=page]:text-primary" data-oid="ffc890423e"
        >
          <User className="size-6" data-oid="ad37be1fad" />
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.06em]" data-oid="9d9c52361f">Perfil</span>
        </button>
      </div>
    </nav>
  )
}
