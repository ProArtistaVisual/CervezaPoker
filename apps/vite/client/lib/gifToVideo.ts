import { useEffect, useState } from "react"

const CACHE_NAME = "poker-film-video-v1"
const MIME_CANDIDATES = [
  "video/mp4;codecs=avc1.42E01E",
  "video/mp4",
  "video/webm;codecs=vp9",
  "video/webm;codecs=vp8",
  "video/webm",
]
const MAX_WIDTH = 960
const BITRATE = 1_400_000

const memo = new Map<string, Promise<string | null>>()

function pickMime(): string | null {
  if (typeof MediaRecorder === "undefined") return null
  return MIME_CANDIDATES.find((m) => MediaRecorder.isTypeSupported(m)) ?? null
}

async function readCache(key: string): Promise<string | null> {
  if (typeof caches === "undefined") return null
  try {
    const cache = await caches.open(CACHE_NAME)
    const hit = await cache.match(key)
    if (!hit) return null
    const blob = await hit.blob()
    if (!blob.size) return null
    const probe = document.createElement("video")
    if (!probe.canPlayType(blob.type.split(";")[0])) return null
    return URL.createObjectURL(blob)
  } catch {
    return null
  }
}

async function writeCache(key: string, blob: Blob) {
  if (typeof caches === "undefined") return
  try {
    const cache = await caches.open(CACHE_NAME)
    await cache.put(key, new Response(blob, { headers: { "Content-Type": blob.type } }))
  } catch {
    /* cache is optional */
  }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Decodes an animated GIF frame-by-frame and re-encodes one loop as a compressed MP4/WebM. */
async function transcode(src: string): Promise<string | null> {
  const key = new URL(src, window.location.href).toString() + "#video"
  const cached = await readCache(key)
  if (cached) return cached

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Decoder = (window as any).ImageDecoder
  const mime = pickMime()
  if (!Decoder || !mime) return null

  const res = await fetch(src)
  if (!res.ok) return null
  const data = await res.arrayBuffer()
  if (!(await Decoder.isTypeSupported("image/gif"))) return null

  const decoder = new Decoder({ data, type: "image/gif" })
  await decoder.tracks.ready
  const frameCount: number = decoder.tracks.selectedTrack.frameCount
  if (!frameCount || frameCount < 2) return null

  const first = await decoder.decode({ frameIndex: 0 })
  const ratio = Math.min(1, MAX_WIDTH / first.image.displayWidth)
  const canvas = document.createElement("canvas")
  canvas.width = Math.round((first.image.displayWidth * ratio) / 2) * 2
  canvas.height = Math.round((first.image.displayHeight * ratio) / 2) * 2
  const ctx = canvas.getContext("2d")
  if (!ctx) return null
  first.image.close()

  const stream = canvas.captureStream(30)
  const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: BITRATE })
  const chunks: BlobPart[] = []
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data)
  const done = new Promise<void>((r) => (recorder.onstop = () => r()))
  recorder.start()

  for (let i = 0; i < frameCount; i++) {
    const { image } = await decoder.decode({ frameIndex: i })
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    const ms = Math.max(20, (image.duration ?? 100_000) / 1000)
    image.close()
    await wait(ms)
  }
  recorder.stop()
  await done
  decoder.close()
  stream.getTracks().forEach((t) => t.stop())

  const blob = new Blob(chunks, { type: mime.split(";")[0] })
  if (!blob.size) return null
  await writeCache(key, blob)
  return URL.createObjectURL(blob)
}

/** Returns a looping video URL for the GIF once ready (cached after the first visit), else null. */
export function useGifAsVideo(src: string, enabled: boolean) {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!enabled) return
    let alive = true
    if (!memo.has(src)) memo.set(src, transcode(src).catch(() => null))
    memo.get(src)!.then((u) => alive && setUrl(u))
    return () => {
      alive = false
    }
  }, [src, enabled])
  return url
}
