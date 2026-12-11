import { cn } from "@vibe/ui"
import { Suits } from "./Suits"

export function AmistadBanner({ className }: { className?: string }) {
  return (
    <div className={cn("relative pb-ds-md", className)} data-oid="643c8b80ef" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <div className="flex items-stretch" data-oid="c9895172be" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
        <div className="flex flex-1 items-center justify-center bg-primary py-ds-sm pl-ds-sm pr-ds-xs [clip-path:polygon(0_0,100%_14%,100%_86%,0_100%)]" data-oid="f18ca0cc6b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <span className="font-display text-[28px] leading-none text-primary-foreground" data-oid="81b08196b0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">ES PRODUCTO</span>
        </div>
        <div className="flex flex-1 items-center justify-center bg-secondary py-ds-sm pl-ds-xs pr-ds-sm [clip-path:polygon(0_14%,100%_0,100%_100%,0_86%)]" data-oid="d5cc970d3c" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <span className="font-display text-[28px] leading-none text-secondary-foreground" data-oid="f68445e2ce" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">DE LA AMISTAD</span>
        </div>
      </div>
      <Suits className="absolute bottom-0 left-1/2 -translate-x-1/2" />
    </div>
  )
}
