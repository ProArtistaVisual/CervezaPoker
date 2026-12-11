export type EventTag = "Amigos nuevos" | "Degustación" | "Música en vivo" | "Networking" | "Deporte" | "Juegos"

export interface PokerEvent {
  id: string
  name: string
  venue: string
  zone: string
  start: number
  end: number
  review: string
  tags: EventTag[]
  capacity: number
  taken: number
  mapQuery: string
  address: string
  details: string[]
  program: { at: number; label: string }[]
  includes: string[]
}

const H = 3_600_000
const M = 60_000

function at(dayOffset: number, hour: number, minute = 0) {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + dayOffset)
  d.setHours(hour, minute)
  return d.getTime()
}

/** Sample Bogotá agenda, anchored to the current time so there is always a live and upcoming event. */
export function buildAgenda(now = Date.now()): PokerEvent[] {
  const liveStart = Math.floor((now - 50 * M) / (15 * M)) * 15 * M
  const soonStart = Math.ceil((now + 2 * H + 20 * M) / (15 * M)) * 15 * M
  return [
    {
      id: "tejo-amigos",
      name: "Tejo & Amigos Poker",
      venue: "Tejódromo El Parche",
      zone: "Teusaquillo",
      start: liveStart,
      end: liveStart + 4 * H,
      review:
        "Torneo relámpago de tejo por parejas armadas al azar: llegas solo o con tu combo y sales con amigos nuevos. Cada mecha que explote te regala un código Poker doble.",
      tags: ["Amigos nuevos", "Juegos", "Degustación"],
      capacity: 120,
      taken: 97,
      mapQuery: "Teusaquillo, Bogotá, Colombia",
      address: "Teusaquillo, cerca al Park Way · dirección exacta al confirmar",
      details: [
        "El tejo es el deporte nacional y la excusa perfecta para romper el hielo. Al llegar te asignamos pareja al azar con alguien que no conoces, y juntos juegan rondas cortas de 10 minutos contra otros equipos.",
        "Entre ronda y ronda hay zona Poker con barra fría, picadas y un muro para registrar tus tapas al instante. Cada mecha que explote durante el torneo te da un código Poker que vale doble.",
        "La pareja campeona se lleva el Kit del parche y una ronda para todo su nuevo combo.",
      ],
      program: [
        { at: 0, label: "Llegada y sorteo de parejas" },
        { at: 45, label: "Arranca el torneo relámpago" },
        { at: 150, label: "Semifinales con DJ en vivo" },
        { at: 210, label: "Final y premiación" },
      ],
      includes: ["Primera Poker de bienvenida", "Mechas y tejos incluidos", "Códigos de puntos dobles"],
    },
    {
      id: "rooftop-amistad",
      name: "Rooftop de la Amistad",
      venue: "Terraza Poker Zona G",
      zone: "Chapinero",
      start: soonStart,
      end: soonStart + 4 * H,
      review:
        "Atardecer con DJ set, Poker bien fría y una dinámica de “brindis cruzado” para conocer emprendedores, creadores y nuevos panas de la ciudad. Trae tarjeta o tu Instagram.",
      tags: ["Networking", "Música en vivo", "Amigos nuevos"],
      capacity: 180,
      taken: 132,
      mapQuery: "Zona G, Chapinero, Bogotá, Colombia",
      address: "Zona G, Chapinero · dirección exacta al confirmar",
      details: [
        "Una terraza con vista a los cerros, Poker bien fría y un DJ set que acompaña el atardecer bogotano. Pensado para emprendedores, creadores de contenido y cualquiera que quiera ampliar su círculo.",
        "La dinámica del “brindis cruzado” te reta a brindar con cinco personas nuevas: cada brindis se marca en tu manilla y al completarla recibes un código bono de 100 pts.",
        "Habrá un muro de contactos para dejar tu Instagram o tarjeta y seguir el parche después del evento.",
      ],
      program: [
        { at: 0, label: "Apertura de puertas y bienvenida" },
        { at: 30, label: "Brindis cruzado: conoce a 5 personas" },
        { at: 90, label: "DJ set al atardecer" },
        { at: 180, label: "Sorteo entre los inscritos" },
      ],
      includes: ["Manilla de brindis cruzado", "Degustación Poker", "Muro de contactos"],
    },
    {
      id: "picadito",
      name: "Picadito Poker 5v5",
      venue: "Canchas sintéticas Simón Bolívar",
      zone: "Teusaquillo",
      start: at(1, 17, 30),
      end: at(1, 21, 0),
      review:
        "Fútbol 5 mixto con equipos sorteados en la entrada. Al pitazo final, tercer tiempo con Poker y premios para la jugada más amistosa de la noche.",
      tags: ["Deporte", "Amigos nuevos"],
      capacity: 80,
      taken: 41,
      mapQuery: "Parque Metropolitano Simón Bolívar, Bogotá, Colombia",
      address: "Parque Simón Bolívar, Cl. 63 con Cra. 60",
      details: [
        "Fútbol 5 mixto para todos los niveles. Los equipos se sortean en la entrada, así que sin importar con quién llegues vas a jugar con gente nueva.",
        "Partidos de 12 minutos en formato todos contra todos, con árbitro y canchas sintéticas iluminadas.",
        "Al pitazo final viene el tercer tiempo con Poker, música y premio a la jugada más amistosa de la noche.",
      ],
      program: [
        { at: 0, label: "Registro y sorteo de equipos" },
        { at: 30, label: "Fase de grupos" },
        { at: 150, label: "Final y tercer tiempo Poker" },
      ],
      includes: ["Peto y balón", "Hidratación y Poker al final", "Premio a la jugada más amistosa"],
    },
    {
      id: "ruta-usaquen",
      name: "Ruta Poker por Usaquén",
      venue: "Plaza de Usaquén",
      zone: "Usaquén",
      start: at(2, 15, 0),
      end: at(2, 20, 0),
      review:
        "Recorrido a pie por cinco bares aliados con un pasaporte de sellos. Cada parada es un reto en grupo; completa la ruta y llévate el kit del parche.",
      tags: ["Amigos nuevos", "Degustación", "Juegos"],
      capacity: 150,
      taken: 88,
      mapQuery: "Plaza de Usaquén, Bogotá, Colombia",
      address: "Plaza de Usaquén, Cra. 6A con Cl. 119",
      details: [
        "Un recorrido a pie por cinco bares aliados del barrio con un pasaporte de sellos Poker. Sales en grupos de seis personas armados al llegar.",
        "En cada parada hay un reto en equipo: trivia bogotana, rana, cartas o el clásico “brindis en ronda”. Cada reto superado sella tu pasaporte.",
        "Completa los cinco sellos y canjea tu pasaporte por el Kit del parche en el punto final.",
      ],
      program: [
        { at: 0, label: "Entrega de pasaportes en la plaza" },
        { at: 30, label: "Parada 1 y 2" },
        { at: 150, label: "Parada 3, 4 y 5" },
        { at: 270, label: "Canje de kits" },
      ],
      includes: ["Pasaporte de sellos", "Una Poker por parada", "Kit del parche al completar"],
    },
    {
      id: "karaoke",
      name: "Karaoke del Combo",
      venue: "Bar La Tapa Dorada",
      zone: "Chapinero Alto",
      start: at(4, 20, 0),
      end: at(5, 1, 0),
      review:
        "Duetos obligatorios con alguien que no conoces. El público vota y la mejor pareja gana una hielera Poker 24 para su próxima reunión.",
      tags: ["Música en vivo", "Amigos nuevos"],
      capacity: 90,
      taken: 23,
      mapQuery: "Chapinero Alto, Bogotá, Colombia",
      address: "Chapinero Alto · dirección exacta al confirmar",
      details: [
        "Noche de karaoke donde los duetos son obligatorios: te emparejamos con alguien que no conoces y eligen juntos la canción.",
        "El público vota con tapas Poker en urnas por cada pareja. Nadie canta mal si lo hace con un amigo nuevo.",
        "La pareja ganadora se lleva una hielera Poker 24 para su próxima reunión.",
      ],
      program: [
        { at: 0, label: "Sorteo de duetos" },
        { at: 60, label: "Ronda de clasificación" },
        { at: 210, label: "Gran final y votación" },
      ],
      includes: ["Cancionero ilimitado", "Tapas para votar", "Hielera Poker 24 para ganadores"],
    },
    {
      id: "parque-93",
      name: "Poker Fest Parque 93",
      venue: "Parque de la 93",
      zone: "Chicó",
      start: at(6, 14, 0),
      end: at(6, 21, 0),
      review:
        "Festival al aire libre con bandas bogotanas, food trucks y zona de registro de tapas con puntos triples. El punto de encuentro para llevar a toda la familia de amigos.",
      tags: ["Música en vivo", "Networking", "Degustación"],
      capacity: 600,
      taken: 214,
      mapQuery: "Parque de la 93, Bogotá, Colombia",
      address: "Parque de la 93, Cl. 93A con Cra. 13",
      details: [
        "Un festival al aire libre con bandas bogotanas, food trucks y zonas para sentarse en grupo y conocer gente.",
        "La carpa Poker tiene registro de tapas con puntos triples durante todo el día, juegos de mesa gigantes y fotomatón del parche.",
        "Habrá un espacio de networking para marcas y negocios aliados que quieran sumarse a la familia Poker.",
      ],
      program: [
        { at: 0, label: "Apertura y food trucks" },
        { at: 90, label: "Primera banda en tarima" },
        { at: 240, label: "Networking de aliados" },
        { at: 360, label: "Cierre con banda invitada" },
      ],
      includes: ["Entrada libre con inscripción", "Puntos triples por tapa", "Fotomatón del parche"],
    },
  ]
}

export type EventStatus = "live" | "today" | "upcoming" | "ended"

export function statusOf(e: PokerEvent, now: number): EventStatus {
  if (now >= e.end) return "ended"
  if (now >= e.start) return "live"
  const d = new Date(now)
  const s = new Date(e.start)
  return d.toDateString() === s.toDateString() ? "today" : "upcoming"
}

export function countdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  if (h >= 24) return `${Math.floor(h / 24)} d ${h % 24} h`
  if (h > 0) return `${h} h ${String(m).padStart(2, "0")} min`
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

const timeFmt = new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit" })
const dayFmt = new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "short" })

export function timeRange(e: PokerEvent) {
  return `${timeFmt.format(e.start)} – ${timeFmt.format(e.end)}`
}

export function dayLabel(ts: number, now: number) {
  const a = new Date(now)
  a.setHours(0, 0, 0, 0)
  const b = new Date(ts)
  b.setHours(0, 0, 0, 0)
  const diff = Math.round((b.getTime() - a.getTime()) / 86_400_000)
  if (diff === 0) return "Hoy"
  if (diff === 1) return "Mañana"
  return dayFmt.format(ts)
}

export function clock(now: number) {
  return timeFmt.format(now)
}

export function programTime(e: PokerEvent, minutes: number) {
  return timeFmt.format(e.start + minutes * 60_000)
}

export function mapsLink(e: PokerEvent) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mapQuery)}`
}

export function mapsEmbed(e: PokerEvent) {
  return `https://www.google.com/maps?q=${encodeURIComponent(e.mapQuery)}&z=15&output=embed`
}

export interface Lead {
  eventId: string
  name: string
  phone: string
  optIn: boolean
  createdAt: string
}

const LEADS_KEY = "poker-event-leads"

export function loadLeads(): Lead[] {
  try {
    return JSON.parse(localStorage.getItem(LEADS_KEY) ?? "[]") as Lead[]
  } catch {
    return []
  }
}

export function saveLead(lead: Lead) {
  const all = [...loadLeads().filter((l) => l.eventId !== lead.eventId), lead]
  try {
    localStorage.setItem(LEADS_KEY, JSON.stringify(all))
  } catch {
    /* storage optional */
  }
  return all
}
