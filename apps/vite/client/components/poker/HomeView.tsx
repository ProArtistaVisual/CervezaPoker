import { useEffect } from "react"
import Lenis from "lenis"
import { DiaAmigos } from "./DiaAmigos"
import { EventsSection } from "./EventsSection"
import { FilmSection } from "./FilmSection"
import { GrandPrizeTeaser } from "./GrandPrizeTeaser"
import { HeroParallax } from "./HeroParallax"
import { HowItWorks } from "./HowItWorks"
import { LegalFooter } from "./LegalFooter"
import { ScrollMarquee } from "./ScrollMarquee"

export function HomeView({ total, onRegister, onPrizes }: { total: number; onRegister: () => void; onPrizes: () => void }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.08,
      touchMultiplier: 1.2,
      prevent: (node: HTMLElement) => node.closest("[role='dialog']") !== null,
    })
    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return (
    <div data-oid="df262d12ff" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <HeroParallax total={total} onRegister={onRegister} onPrizes={onPrizes} />
      <div className="px-ds-lg" data-oid="5563efdca4">
        <FilmSection />
        <ScrollMarquee />
        <HowItWorks />
        <EventsSection />
        <DiaAmigos />
        <GrandPrizeTeaser onPrizes={onPrizes} />
        <LegalFooter />
      </div>
    </div>
  )
}
