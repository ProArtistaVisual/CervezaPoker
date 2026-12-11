import { cn } from "@vibe/ui"

export function PokerLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-ds-sm", className)} data-oid="575128caf4" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-classname-dynamic="true">
      <svg viewBox="0 0 40 46" className="h-9 w-8" aria-hidden="true" data-oid="c4b567a80c">
        <path d="M20 1 L38 7 V22 C38 34 30 41 20 45 C10 41 2 34 2 22 V7 Z" className="fill-primary" />
        <path d="M20 5 L34 9.6 V22 C34 31.5 27.8 37.4 20 40.6 C12.2 37.4 6 31.5 6 22 V9.6 Z" className="fill-secondary" />
        <path
          d="M20 31 C14 26.8 11 23.6 11 19.8 C11 17.2 13 15.4 15.4 15.4 C17.2 15.4 18.8 16.4 20 17.8 C21.2 16.4 22.8 15.4 24.6 15.4 C27 15.4 29 17.2 29 19.8 C29 23.6 26 26.8 20 31 Z"
          className="fill-primary"
        />
      </svg>
      <span className="font-display text-[30px] leading-none tracking-[0.02em] text-secondary drop-shadow-[0_2px_0_hsl(44.8_100%_52.7%)]" data-oid="065dbfb2ed">POKER</span>
    </div>
  )
}
