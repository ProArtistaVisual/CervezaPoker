import type { EntryKind } from "./caps"

/**
 * Builds Lottie (Bodymovin) confetti animations at runtime, colored from the
 * app's design tokens, so each registration type gets its own celebration.
 */

type RGBA = [number, number, number, number]

const W = 430
const H = 932
const FR = 60
const OP = 90

function tokenColor(name: string, fallback: string): RGBA {
  const raw = typeof document !== "undefined" ? getComputedStyle(document.documentElement).getPropertyValue(name).trim() : ""
  const ctx = typeof document !== "undefined" ? document.createElement("canvas").getContext("2d") : null
  let hex = fallback
  if (ctx && raw) {
    for (const candidate of [raw, `hsl(${raw})`]) {
      ctx.fillStyle = "#000001"
      ctx.fillStyle = candidate
      if (ctx.fillStyle !== "#000001") {
        hex = ctx.fillStyle
        break
      }
    }
  }
  const m = hex.replace("#", "")
  return [parseInt(m.slice(0, 2), 16) / 255, parseInt(m.slice(2, 4), 16) / 255, parseInt(m.slice(4, 6), 16) / 255, 1]
}

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const EASE_OUT = { i: { x: 0.2, y: 1 }, o: { x: 0.3, y: 0 } }
const EASE_IN = { i: { x: 0.7, y: 1 }, o: { x: 0.5, y: 0 } }
const LIN = { i: { x: [0.5], y: [0.5] }, o: { x: [0.5], y: [0.5] } }

type Shape = "rect" | "strip" | "dot" | "cap"

interface Piece {
  ox: number
  oy: number
  angle: number
  speed: number
  delay: number
  color: RGBA
  shape: Shape
  size: number
  spin: number
  drift: number
}

function shapeItems(p: Piece, ring: RGBA) {
  const fill = { ty: "fl", c: { a: 0, k: p.color }, o: { a: 0, k: 100 }, r: 1, nm: "Fill" }
  const tr = {
    ty: "tr",
    p: { a: 0, k: [0, 0] },
    a: { a: 0, k: [0, 0] },
    s: { a: 0, k: [100, 100] },
    r: { a: 0, k: 0 },
    o: { a: 0, k: 100 },
    sk: { a: 0, k: 0 },
    sa: { a: 0, k: 0 },
    nm: "Transform",
  }
  if (p.shape === "dot") {
    return [{ ty: "el", d: 1, s: { a: 0, k: [p.size, p.size] }, p: { a: 0, k: [0, 0] }, nm: "Dot" }, fill, tr]
  }
  if (p.shape === "cap") {
    return [
      { ty: "el", d: 1, s: { a: 0, k: [p.size * 1.6, p.size * 1.6] }, p: { a: 0, k: [0, 0] }, nm: "Cap" },
      { ty: "st", c: { a: 0, k: ring }, o: { a: 0, k: 100 }, w: { a: 0, k: 2.5 }, lc: 2, lj: 2, nm: "Ring" },
      fill,
      tr,
    ]
  }
  const dims = p.shape === "strip" ? [p.size * 0.45, p.size * 1.9] : [p.size, p.size * 0.65]
  return [{ ty: "rc", d: 1, s: { a: 0, k: dims }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 1.5 }, nm: "Paper" }, fill, tr]
}

function layer(p: Piece, index: number, ring: RGBA) {
  const t0 = p.delay
  const tPeak = t0 + 22
  const dx = Math.cos(p.angle) * p.speed
  const dy = Math.sin(p.angle) * p.speed
  const peak = [p.ox + dx, p.oy + dy, 0]
  const end = [peak[0] + p.drift, peak[1] + 520 + p.speed * 0.4, 0]
  const flips: unknown[] = []
  for (let t = t0, k = 0; t <= OP; t += 10, k++) {
    flips.push({ t, s: [100, k % 2 ? -40 : 100, 100], ...LIN })
  }

  return {
    ddd: 0,
    ind: index + 1,
    ty: 4,
    nm: `confetti-${index}`,
    sr: 1,
    ks: {
      o: {
        a: 1,
        k: [
          { t: 0, s: [0], h: 1 },
          { t: t0, s: [100], ...LIN },
          { t: OP - 22, s: [100], ...LIN },
          { t: OP, s: [0] },
        ],
      },
      r: { a: 1, k: [{ t: t0, s: [0], ...LIN }, { t: OP, s: [p.spin] }] },
      p: {
        a: 1,
        k: [
          { t: t0, s: [p.ox, p.oy, 0], ...EASE_OUT },
          { t: tPeak, s: peak, ...EASE_IN },
          { t: OP, s: end },
        ],
      },
      a: { a: 0, k: [0, 0, 0] },
      s: { a: 1, k: flips },
    },
    ao: 0,
    shapes: [{ ty: "gr", nm: "Piece", it: shapeItems(p, ring) }],
    ip: 0,
    op: OP,
    st: 0,
    bm: 0,
  }
}

function burst(
  rand: () => number,
  count: number,
  origin: [number, number],
  palette: RGBA[],
  shapes: Shape[],
  angleRange: [number, number],
  speedRange: [number, number],
  delayBase = 0,
): Piece[] {
  return Array.from({ length: count }, () => ({
    ox: origin[0] + (rand() - 0.5) * 20,
    oy: origin[1] + (rand() - 0.5) * 20,
    angle: angleRange[0] + rand() * (angleRange[1] - angleRange[0]),
    speed: speedRange[0] + rand() * (speedRange[1] - speedRange[0]),
    delay: delayBase + Math.round(rand() * 5),
    color: palette[Math.floor(rand() * palette.length)],
    shape: shapes[Math.floor(rand() * shapes.length)],
    size: 9 + rand() * 9,
    spin: (rand() - 0.5) * 1440,
    drift: (rand() - 0.5) * 160,
  }))
}

const cache = new Map<EntryKind, object>()

export function confettiFor(kind: EntryKind): object {
  const hit = cache.get(kind)
  if (hit) return hit

  const gold = tokenColor("--primary", "#ffc20e")
  const red = tokenColor("--secondary", "#e4003a")
  const wine = tokenColor("--accent", "#b0002a")
  const cream = tokenColor("--foreground", "#fff6e5")
  const ring = tokenColor("--background", "#140a0a")
  const center: [number, number] = [W / 2, 380]
  const up: [number, number] = [-Math.PI, 0]
  const all: [number, number] = [-Math.PI, Math.PI]

  let pieces: Piece[]
  if (kind === "tapa") {
    const rand = seeded(11)
    pieces = [
      ...burst(rand, 46, center, [gold, gold, gold, red, cream], ["rect", "strip", "dot"], all, [140, 300]),
      ...burst(rand, 8, center, [gold], ["cap"], up, [180, 280], 4),
    ]
  } else if (kind === "lata") {
    const rand = seeded(29)
    pieces = [
      ...burst(rand, 46, center, [red, red, wine, gold, cream], ["strip", "rect", "dot"], all, [150, 310]),
      ...burst(rand, 8, center, [red], ["cap"], up, [180, 280], 4),
    ]
  } else {
    const rand = seeded(47)
    const shapes: Shape[] = ["rect", "strip", "dot", "cap"]
    const palette = [gold, gold, red, wine, cream]
    pieces = [
      ...burst(rand, 34, [0, H - 120], palette, shapes, [-1.35, -0.85], [520, 760]),
      ...burst(rand, 34, [W, H - 120], palette, shapes, [-Math.PI + 0.85, -Math.PI + 1.35], [520, 760]),
      ...burst(rand, 30, center, palette, shapes, all, [160, 320], 10),
    ]
  }

  const data = {
    v: "5.7.4",
    fr: FR,
    ip: 0,
    op: OP,
    w: W,
    h: H,
    nm: `poker-confetti-${kind}`,
    ddd: 0,
    assets: [],
    layers: pieces.map((p, i) => layer(p, i, ring)),
  }
  cache.set(kind, data)
  return data
}
