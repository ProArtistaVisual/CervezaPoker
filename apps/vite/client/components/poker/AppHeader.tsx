import { Beer } from "lucide-react"
import { PokerLogo } from "./PokerLogo"

export function AppHeader({ total, onPoints }: { total: number; onPoints: () => void }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 mx-auto max-w-[440px] bg-gradient-to-b from-background via-background/70 to-transparent px-ds-lg pb-ds-lg pt-14" data-oid="6d92f3df14" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex items-center justify-between" data-oid="9276796d74">
        <PokerLogo className="pointer-events-auto" />
        <button
          type="button"
          onClick={onPoints}
          className="pointer-events-auto flex items-center gap-ds-sm rounded-full border border-primary/40 bg-card/80 py-ds-xs pl-ds-xs pr-ds-md backdrop-blur-md transition active:scale-95" data-oid="8978fa5031"
        >
          <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground" data-oid="699cceba1b">
            <Beer className="size-4" data-oid="0bb053b804" />
          </span>
          <span className="font-label text-[15px] font-semibold tracking-[0.06em] text-primary" data-oid="8e113f6bf5" data-oid-text-editable="false" data-oid-text-source="expression:2a817ecb08c5|text">{total.toLocaleString("es-CO")} PTS</span>
        </button>
      </div>
    </header>
  )
}
