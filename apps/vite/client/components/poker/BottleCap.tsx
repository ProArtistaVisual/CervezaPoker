import { cn } from "@vibe/ui"

const TEETH = 21
const CROWN = Array.from({ length: TEETH * 2 }, (_, i) => {
  const r = i % 2 === 0 ? 50 : 44
  const a = (i / (TEETH * 2)) * Math.PI * 2
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`
}).join(" ")

export function BottleCap({ className, variant = "gold" }: { className?: string; variant?: "gold" | "red" }) {
  const gold = variant === "gold"
  return (
    <svg viewBox="-2 -2 104 104" className={cn("drop-shadow-[0_12px_18px_rgba(0,0,0,0.55)]", className)} aria-hidden="true" data-oid="27bc325eee" data-oid-component-root="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <polygon points={CROWN} className={gold ? "fill-primary" : "fill-secondary"} />
      <circle cx="50" cy="50" r="39" className={gold ? "fill-secondary" : "fill-primary"} />
      <circle cx="50" cy="50" r="33" fill="none" strokeWidth="2.5" className={gold ? "stroke-primary" : "stroke-secondary"} />
      <path
        d="M50 66 C40 59 35 54 35 47.5 C35 43 38.5 40 42.5 40 C45.5 40 48 41.6 50 44 C52 41.6 54.5 40 57.5 40 C61.5 40 65 43 65 47.5 C65 54 60 59 50 66 Z"
        className={gold ? "fill-primary" : "fill-secondary"}
      />
      <ellipse cx="36" cy="30" rx="14" ry="6" transform="rotate(-30 36 30)" className="fill-foreground" opacity="0.28" />
    </svg>
  )
}
