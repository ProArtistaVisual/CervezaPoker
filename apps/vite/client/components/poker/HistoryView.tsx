import { Beer, Package, Sparkles, Trash2 } from "lucide-react"
import { KIND_LABEL, type Entry } from "../../lib/caps"
import { BottleCap } from "./BottleCap"

const fmt = new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })

export function HistoryView({ entries, total, remove }: { entries: Entry[]; total: number; remove: (id: string) => void }) {
  const tapas = entries.filter((e) => e.kind === "tapa").length
  const latas = entries.filter((e) => e.kind === "lata").length
  const packs = entries.filter((e) => e.kind === "sixpack").length

  return (
    <section className="min-h-screen px-ds-lg pb-[150px] pt-[120px]" data-oid="18860665ab" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <p className="font-label text-[13px] font-semibold uppercase tracking-[0.18em] text-secondary" data-oid="95fbb4ea10" data-oid-text-editable="false" data-oid-text-source="expression:b6810c730a3e|text|expression:2a817ecb08c5|text">{entries.length} registros · {total.toLocaleString("es-CO")} pts</p>
      <h1 className="mt-ds-xs font-display text-[64px] leading-[0.9] text-primary" data-oid="89407a70ea">TU HISTORIAL</h1>

      <div className="mt-ds-lg grid grid-cols-3 gap-ds-sm" data-oid="5b3527a034">
        <div className="rounded-[22px] bg-primary p-ds-md text-primary-foreground" data-oid="eecc1b4999">
          <p className="font-display text-[40px] leading-none" data-oid="7dd898c522">{tapas}</p>
          <p className="mt-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.06em]" data-oid="b3d6f53429">Tapas</p>
        </div>
        <div className="rounded-[22px] bg-secondary p-ds-md text-secondary-foreground" data-oid="e38ab322a0">
          <p className="font-display text-[40px] leading-none" data-oid="b830cfe43b">{latas}</p>
          <p className="mt-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.06em]" data-oid="fe4af2c249">Latas</p>
        </div>
        <div className="rounded-[22px] bg-card p-ds-md text-foreground" data-oid="ea83fd7a73">
          <p className="font-display text-[40px] leading-none" data-oid="9d12aa4d64">{packs}</p>
          <p className="mt-ds-xs font-label text-[12px] font-semibold uppercase tracking-[0.06em]" data-oid="7678d356fa">Six packs</p>
        </div>
      </div>

      <ul className="mt-ds-xl flex flex-col gap-ds-sm" data-oid="662713113c">
        {entries.map((e, index) => (
          <li key={e.id} data-kind={e.kind} data-index={index} className="flex items-center gap-ds-md rounded-[22px] border border-border bg-card p-ds-sm pr-ds-md" data-oid="03171a9ab2" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|element:span|expression:c887794d3963">
            <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-muted text-primary" data-oid="8b1e98fc6e" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:66b3b78fe846|expression:2ee2b4c6aaa0|expression:44f5023069ad|expression:2972400b57a0">
              {e.kind === "tapa" && <BottleCap className="size-9 drop-shadow-none" />}
              {e.kind === "lata" && <Beer className="size-6" data-oid="ed75385085" data-oid-shared="true" />}
              {e.kind === "sixpack" && <Package className="size-6" data-oid="2fba9c7d01" data-oid-shared="true" />}
              {e.kind === "bono" && <Sparkles className="size-6" data-oid="2726c33b59" data-oid-shared="true" />}
            </div>
            <div className="min-w-0 flex-1" data-oid="ac5e4df7f0" data-oid-shared="true" data-oid-instance-targetable="true">
              <p className="font-label text-[15px] font-semibold tracking-[0.1em] text-foreground" data-oid="9d0da3dd14" data-oid-shared="true" data-oid-instance-targetable="true">{e.code}</p>
              <p className="font-body text-[12px] text-muted-foreground" data-oid="5901f1f65e" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:968503d531fe|text|expression:81d5a035ec7f">{KIND_LABEL[e.kind]} · {fmt.format(new Date(e.date))}</p>
            </div>
            <span className="font-display text-[22px] text-primary" data-oid="214951d7a4" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:689c477adf2f">+{e.points}</span>
            {e.kind !== "bono" && (
              <button type="button" aria-label={`Eliminar ${e.code}`} onClick={() => remove(e.id)} className="grid size-9 place-items-center rounded-full text-muted-foreground transition active:scale-90 active:text-secondary" data-oid="390bd41329" data-oid-shared="true">
                <Trash2 className="size-4" data-oid="47c84e165b" data-oid-shared="true" />
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
