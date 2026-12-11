import { useEffect, useState } from "react"

const KEY = "poker-sound-enabled"
const EVENT = "poker-sound-change"

export function isSoundEnabled() {
  try {
    return localStorage.getItem(KEY) !== "0"
  } catch {
    return true
  }
}

export function setSoundEnabled(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "1" : "0")
  } catch {
    /* storage optional */
  }
  window.dispatchEvent(new Event(EVENT))
}

export function useSoundEnabled() {
  const [on, setOn] = useState(isSoundEnabled)
  useEffect(() => {
    const sync = () => setOn(isSoundEnabled())
    window.addEventListener(EVENT, sync)
    window.addEventListener("storage", sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener("storage", sync)
    }
  }, [])
  return [on, setSoundEnabled] as const
}

let ctx: AudioContext | null = null

const VKEY = "poker-vibration-enabled"
const VEVENT = "poker-vibration-change"

export function isVibrationEnabled() {
  try {
    return localStorage.getItem(VKEY) !== "0"
  } catch {
    return true
  }
}

export function setVibrationEnabled(on: boolean) {
  try {
    localStorage.setItem(VKEY, on ? "1" : "0")
  } catch {
    /* storage optional */
  }
  window.dispatchEvent(new Event(VEVENT))
}

export function useVibrationEnabled() {
  const [on, setOn] = useState(isVibrationEnabled)
  useEffect(() => {
    const sync = () => setOn(isVibrationEnabled())
    window.addEventListener(VEVENT, sync)
    window.addEventListener("storage", sync)
    return () => {
      window.removeEventListener(VEVENT, sync)
      window.removeEventListener("storage", sync)
    }
  }, [])
  return [on, setVibrationEnabled] as const
}

/** Soft double pulse, only when enabled and supported by the browser. */
export function vibrateSuccess() {
  if (!isVibrationEnabled()) return
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return
  try {
    navigator.vibrate([18, 40, 28])
  } catch {
    /* vibration optional */
  }
}

/** Short, soft two-note "cap pop" chime synthesized with Web Audio (no files). */
export function playSuccessSound() {
  if (!isSoundEnabled()) return
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    ctx ??= new AC()
    if (ctx.state === "suspended") void ctx.resume()
    const now = ctx.currentTime
    const master = ctx.createGain()
    master.gain.value = 0.16
    master.connect(ctx.destination)

    const notes: [number, number][] = [
      [784, 0],
      [1175, 0.09],
    ]
    for (const [freq, at] of notes) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = "sine"
      osc.frequency.setValueAtTime(freq, now + at)
      gain.gain.setValueAtTime(0.0001, now + at)
      gain.gain.exponentialRampToValueAtTime(1, now + at + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + at + 0.32)
      osc.connect(gain).connect(master)
      osc.start(now + at)
      osc.stop(now + at + 0.35)
    }
  } catch {
    /* audio optional */
  }
}
