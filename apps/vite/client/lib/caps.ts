import { useCallback, useEffect, useMemo, useState } from "react"

export type EntryKind = "tapa" | "lata" | "sixpack" | "bono"

export type Entry = {
  id: string
  code: string
  kind: EntryKind
  points: number
  date: string
}

export const KIND_POINTS: Record<EntryKind, number> = {
  tapa: 10,
  lata: 15,
  sixpack: 60,
  bono: 100,
}

export const KIND_LABEL: Record<EntryKind, string> = {
  tapa: "Tapa de botella",
  lata: "Lata Poker",
  sixpack: "Six pack",
  bono: "Bono amistad",
}

export type Prize = {
  id: string
  name: string
  detail: string
  points: number
}

export const PRIZES: Prize[] = [
  { id: "vaso", name: "Vaso escarchado Poker", detail: "Edición Es Producto de la Amistad", points: 300 },
  { id: "kit", name: "Kit del parche", detail: "Gorra + camiseta + destapador", points: 800 },
  { id: "hielera", name: "Hielera Poker 24", detail: "Para que nunca falte la fría", points: 1500 },
  { id: "parlante", name: "Parlante del combo", detail: "Bluetooth, 20 h de batería", points: 3000 },
  { id: "viaje", name: "Viaje a la Costa x4", detail: "Tú y tres panas, todo pago", points: 6000 },
]

export const DRAW_DATE = new Date("2026-12-31T20:00:00-05:00")

const KEY = "poker-tapas-v1"

const SEED: Entry[] = [
  { id: "s1", code: "PK7H2Q9LMA", kind: "sixpack", points: 60, date: "2026-12-09T21:14:00" },
  { id: "s2", code: "PK4R8T1ZCB", kind: "tapa", points: 10, date: "2026-12-08T19:40:00" },
  { id: "s3", code: "PL2W6Y3NXE", kind: "lata", points: 15, date: "2026-12-06T22:05:00" },
  { id: "s4", code: "PK9D5F0JUR", kind: "tapa", points: 10, date: "2026-12-05T20:31:00" },
  { id: "s5", code: "PL1S7K4GHT", kind: "lata", points: 15, date: "2026-11-29T18:12:00" },
  { id: "s6", code: "PK3V8B2QWO", kind: "sixpack", points: 60, date: "2026-11-22T23:48:00" },
  { id: "s7", code: "PK0M6C9TYE", kind: "tapa", points: 10, date: "2026-11-15T17:26:00" },
  { id: "s8", code: "AMISTAD026", kind: "bono", points: 1000, date: "2026-03-12T12:00:00" },
]

export type AddResult = { ok: true; entry: Entry } | { ok: false; error: string }

export function normalizeCode(raw: string) {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10)
}

export function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789"
  let out = "PK"
  for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}

export function useCapsStore() {
  const [entries, setEntries] = useState<Entry[]>(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) return JSON.parse(raw) as Entry[]
    } catch {
      /* ignore */
    }
    return SEED
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries))
    } catch {
      /* ignore */
    }
  }, [entries])

  const total = useMemo(() => entries.reduce((sum, e) => sum + e.points, 0), [entries])

  const add = useCallback(
    (rawCode: string, kind: EntryKind): AddResult => {
      const code = normalizeCode(rawCode)
      if (code.length < 8) return { ok: false, error: "El código debe tener entre 8 y 10 caracteres." }
      if (entries.some((e) => e.code === code)) return { ok: false, error: "Este código ya fue registrado, parce." }
      const entry: Entry = {
        id: `${Date.now()}`,
        code,
        kind,
        points: KIND_POINTS[kind],
        date: new Date().toISOString(),
      }
      setEntries((prev) => [entry, ...prev])
      return { ok: true, entry }
    },
    [entries],
  )

  const remove = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  return { entries, total, add, remove }
}

export function nextPrize(total: number) {
  return PRIZES.find((p) => p.points > total) ?? null
}

export function useCountdown(target: Date) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = Math.max(0, target.getTime() - now)
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export type Tab = "inicio" | "premios" | "registrar" | "historial" | "perfil"
