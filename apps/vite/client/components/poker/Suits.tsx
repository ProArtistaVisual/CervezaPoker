import { Club, Diamond, Heart, Spade } from "lucide-react"
import { cn } from "@vibe/ui"

export function Suits({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-[3px]", className)} aria-hidden="true" data-oid="ff19af06ea" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <Diamond className="size-3.5 fill-secondary text-secondary" data-oid="ad1bacacb0" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <Club className="size-3.5 fill-foreground text-foreground" data-oid="24c7366810" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <Heart className="size-3.5 fill-secondary text-secondary" data-oid="cf481c2d6b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      <Spade className="size-3.5 fill-foreground text-foreground" data-oid="4e3ed5293f" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
    </div>
  )
}
