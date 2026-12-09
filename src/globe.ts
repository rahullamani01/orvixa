// A dotted earth sampled from a bundled 1.67 degree land mask (Natural Earth
// 1:110m, public domain). The globe keeps the original 560x300 canvas and the
// same perspective, so the hero composition and sphere size stay unchanged.

const MASK_W = 216
const MASK_H = 108
const LAND_MASK = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//Af//AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////8AAAAAAAAAAfAAAAAAAAAAAAAAAOP///////8AA/gAAAAAAf4AAAAAAAAAAAAA4OP///////8AA/4AAAAAAf8AAAAAAAAAAAAA////8/////gAA/4AAD8AAf/4AH4AAAAAAAAP////w/////gAAf4AAP8AH//4AH4AAAAAAAAP////4B////gAAAAAA//5/////H8AAAgB/AAP/////gf///AAAAPgA/H/////////ADgH/////////4P///AAAD/8A/////////////8P/////////8H///AAAP//////////////////////////f+H///8AA///////////////////////////f+H/+H8AB////////////////////////////+H/wH8AP/////////////////gP/////////8D/gD8AP/////////////////gP///////H/+B+AAAAP/////////////////AP//////+A//AeAAAfP////////////////wAD/A/////4//gAAAAfP/////////////4/4AAD/AH///////4AAAB/j/////////////4P4AADwAD///////8AAAB///////////////4PwAAAAAB///////8AAAB///////////////4PgAAAAAA///////+AAAB///////////////8HAAAAAAAf//////+AAAAP//////////////8AAAAAAAAf//////+AAAAH//////////////8AAAAAAAAP//////gAAAAH//////////////4AAAAAAAAP//////gAAAA///////////////4AAAAAAAAP/////8AAAAA//////////////94AAAAAAAAP/////gAAAAB/7////////////x4AAAAAAAAP/////AAAAAB/j////////////jwAAAAAAAAH////8AAAAAB//9///////////nwAAAAAAAAH////8AAAAAA//8//////////3/wAAAAAAAAD////8AAAAAB//94P////////3/gAAAAAAAAB////wAAAAAB/////////////x+AAAAAAAAAAf///gAAAAAB/////////////xwAAAAAAAAAAf///gAAAAAH/////////////wAAAAAAAAAAAP//ngAAAAAP/////////////wAAAAAAAAAAAP/4HgAAAAAP/////////////wAAAAAAAAAAAD/4PgAAAAAf/////////////wAAAAAAAAAAAD/5/8AAAAAf///////n/////wAAAAAAAcAAAAf7//gAAAAf///////h////9wAAAAAAAcAAAAP/4/gAAAAf///////B/+//hwAAAAAAAcAAAAP/8HgAAAAf///////Af8f/hwAAAAAAAAAAAAD/+AAAAAAf//////8Af4P/B4AAAAAAAAAAAAAH+AAAAAAf//////wAfgD/h4AAAAAAAAAAAAAD+PwAAAAf//////wAPgD/h4AAAAAAAAAAAAAAf//gAAAf//////wAPwD/g+AAAAAAAAAAAAAAP//wAAAP//////wAHwD/A+AAAAAAAAAAAAAAH//8AAAH//////gAHwD+H+AAAAAAAAAAAAAAD///AAAH//////gABwH4f+AAAAAAAAAAAAAAA///gAAB/v////AAAAH4/AAAAAAAAAAAAAAAB///gAAAAD////AAAAH7//AAAAAAAAAAAAAAB///4AAAAD///+AAAAD7//4AAAAAAAAAAAAAB///8AAAAD///4AAAAD////gAAAAAAAAAAAAD////wAAAD///wAAAAB//4/8AAAAAAAAAAAAD////8AAAB///gAAAAA//4f/wAAAAAAAAAAAD////8AAAA///gAAAAAf44P/wAAAAAAAAAAAD////8AAAA///gAAAAAH4AD/wAAAAAAAAAAAB////8AAAAf//gAAAAAH4AD/gAAAAAAAAAAAA////8AAAAf//jgAAAAAAB+/gAAAAAAAAAAAA////4AAAA///jgAAAAAAH+4AAAAAAAAAAAAAf///wAAAA///vgAAAAAAP+8AAAAAAAAAAAAAf///wAAAA////gAAAAAA//+AAAAAAAAAAAAAP///wAAAA////gAAAAAA//+AAAAAAAAAAAAAD///gAAAA///fgAAAAAH///AAAAAAAAAAAAAB///gAAAAf/8fAAAAAAf///gAAAAAAAAAAAAB///gAAAAf/8fAAAAAAf///wAAAAAAAAAAAAB///AAAAAP/8fAAAAAAf///4AAAAAAAAAAAAD//4AAAAAP/8eAAAAAAf///4AAAAAAAAAAAAD//wAAAAAP/4AAAAAAAf///4AAAAAAAAAAAAD//wAAAAAP/4AAAAAAAf///4AAAAAAAAAAAAD//gAAAAAH/wAAAAAAAP///4AAAAAAAAAAAAD//gAAAAAD/gAAAAAAAP///4AAAAAAAAAAAAH//AAAAAAD/AAAAAAAAP8f/wAcAAAAAAAAAAH/+AAAAAADwAAAAAAAAPgP/wAeAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAB/gAeAAAAAAAAAAH/4AAAAAAAAAAAAAAAAAAB/gA+AAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAPAA+AAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAPAD+AAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAPAH4AAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAP8AAAAAAAAAAAADgAAAAAAAAHgAAAAAAAAAAP8AAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAA/wAAAAAAAAAD/8A//////+AAAAAAAAAAAAAD+AAAAAAAAAf///j///////+AAAAAAAAAAAAD/AAAAAAP///////////////+AAAAAAAAAAAD/AAAAH//////////////////gAAAAAA+D////AAAAP//////////////////gAAAf////////AAAB///////////////////gAA//////////AAD///////////////////+AAH/////////4B+f///////////////////4AAH/////////vn+f///////////////////4AAHn/////////v/////////////////////8AfwH////////////////////////////////4////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////'

const mask = Uint8Array.from(atob(LAND_MASK), char => char.charCodeAt(0))
const R = 119
const CAMERA = 340
const TAU = Math.PI * 2

type Dot = { x: number; y: number; z: number; tone: number; hot: boolean }
type Projected = { x: number; y: number; depth: number; scale: number }
type Ring = { radius: number; tiltX: number; tiltZ: number; speed: number; offset: number; tone: string }

const noise = (...values: number[]) => {
  let h = 2166136261
  for (const value of values) {
    h = Math.imul(h ^ value, 16777619)
    h ^= h >>> 13
    h = Math.imul(h, 0x5bd1e995)
    h ^= h >>> 15
  }
  return (h >>> 0) / 4294967296
}

const isLand = (lat: number, lon: number) => {
  const x = Math.min(MASK_W - 1, Math.max(0, Math.floor(((lon + 180) / 360) * MASK_W)))
  const y = Math.min(MASK_H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * MASK_H)))
  const index = y * MASK_W + x
  return (mask[index >> 3] & (1 << (7 - (index & 7)))) !== 0
}

// A latitude/longitude dot grid (2 degrees) keeps continent edges legible while
// staying sparse enough to feel printed. Only the points that fall on land are
// kept; the row offset avoids a visible seam.
const landDots: Dot[] = []
const STEP = 2.5
let seed = 0
for (let lat = -89; lat <= 89; lat += STEP) {
  const latRad = (lat * Math.PI) / 180
  const ring = Math.cos(latRad)
  const count = Math.max(1, Math.round((360 * ring) / STEP))
  for (let j = 0; j < count; j++) {
    const lon = -180 + ((j + 0.5) * 360) / count
    if (!isLand(lat, lon)) continue
    const lonRad = (lon * Math.PI) / 180
    seed += 1
    landDots.push({
      x: Math.cos(lonRad) * ring,
      y: Math.sin(latRad),
      z: Math.sin(lonRad) * ring,
      tone: noise(seed),
      hot: noise(seed, 9) > 0.982,
    })
  }
}

const projector = (yaw: number, tilt: number) => {
  const c = Math.cos(yaw)
  const s = Math.sin(yaw)
  const a = Math.cos(tilt)
  const b = Math.sin(tilt)
  return (x: number, y: number, z: number): Projected => {
    const x1 = x * c - z * s
    const z1 = x * s + z * c
    const y1 = y * a - z1 * b
    const depth = z1 * a + y * b
    const scale = 310 / Math.max(40, CAMERA - depth)
    return {
      x: 280 + (x1 * 0.98 + y1 * 0.2) * scale,
      y: 150 - (y1 * 0.98 - x1 * 0.2) * scale,
      depth,
      scale,
    }
  }
}

const rings: Ring[] = [
  { radius: 1.17, tiltX: 0.36, tiltZ: 0.14, speed: 0.09, offset: 0.2, tone: '#8e4053' },
  { radius: 1.3, tiltX: 1.16, tiltZ: -0.48, speed: -0.07, offset: 2.1, tone: '#b06a76' },
  { radius: 1.07, tiltX: 0.72, tiltZ: 0.58, speed: 0.12, offset: 4.2, tone: '#8e4053' },
]

const ringPoint = (ring: Ring, theta: number, time: number) => {
  const r = R * ring.radius
  const spin = ring.offset + time * ring.speed
  const cs = Math.cos(spin)
  const ss = Math.sin(spin)
  let x = Math.cos(theta) * r
  let y = 0
  let z = Math.sin(theta) * r
  const x1 = x * cs - z * ss
  z = x * ss + z * cs
  x = x1
  const cz = Math.cos(ring.tiltZ)
  const sz = Math.sin(ring.tiltZ)
  const x2 = x * cz - y * sz
  y = x * sz + y * cz
  x = x2
  const cx = Math.cos(ring.tiltX)
  const sx = Math.sin(ring.tiltX)
  const y2 = y * cx - z * sx
  z = y * sx + z * cx
  y = y2
  return { x, y, z }
}

const drawRing = (
  ctx: CanvasRenderingContext2D,
  ring: Ring,
  time: number,
  project: ReturnType<typeof projector>,
  front: boolean
) => {
  const steps = 108
  let previous = ringPoint(ring, 0, time)
  let projected = project(previous.x, previous.y, previous.z)
  for (let i = 1; i <= steps; i++) {
    const point = ringPoint(ring, (i / steps) * TAU, time)
    const next = project(point.x, point.y, point.z)
    const isFront = (projected.depth + next.depth) / 2 >= 0
    if (isFront === front) {
      const depth = Math.max(0, (projected.depth + next.depth) / 2 / (R * ring.radius))
      ctx.globalAlpha = front ? 0.1 + depth * 0.22 : 0.025 + depth * 0.035
      ctx.strokeStyle = ring.tone
      ctx.lineWidth = front ? 1.1 : 0.8
      ctx.beginPath()
      ctx.moveTo(projected.x, projected.y)
      ctx.lineTo(next.x, next.y)
      ctx.stroke()
    }
    previous = point
    projected = next
  }
  ctx.globalAlpha = 1
}

const drawPulse = (
  ctx: CanvasRenderingContext2D,
  ring: Ring,
  time: number,
  project: ReturnType<typeof projector>
) => {
  const head = time * (0.42 + ring.speed * 1.8) + ring.offset * 2.6
  for (let i = 0; i < 15; i++) {
    const point = ringPoint(ring, head - i * 0.045, time)
    const projected = project(point.x, point.y, point.z)
    if (projected.depth <= 0) continue
    const fade = 1 - i / 15
    ctx.globalAlpha = fade * 0.78
    ctx.fillStyle = ring.tone
    const size = i === 0 ? 3 : 1.8
    ctx.fillRect(projected.x - size / 2, projected.y - size / 2, size, size)
  }
  ctx.globalAlpha = 1
}

export function drawGlobe(
  ctx: CanvasRenderingContext2D,
  time: number,
  lens: { x: number; y: number }
) {
  ctx.clearRect(0, 0, 560, 300)
  const yaw = time * 0.16 + (lens.x - 280) / 410
  const tilt = 0.12 + (lens.y - 150) / 500
  const project = projector(yaw, tilt)

  const halo = ctx.createRadialGradient(280, 150, 96, 280, 150, 136)
  halo.addColorStop(0, 'rgba(142,64,83,0)')
  halo.addColorStop(0.74, 'rgba(142,64,83,0.045)')
  halo.addColorStop(1, 'rgba(142,64,83,0.14)')
  ctx.fillStyle = halo
  ctx.beginPath()
  ctx.arc(280, 150, 136, 0, TAU)
  ctx.fill()

  const disc = ctx.createRadialGradient(248, 116, 10, 280, 150, 122)
  disc.addColorStop(0, 'rgba(32,28,25,0.012)')
  disc.addColorStop(0.66, 'rgba(32,28,25,0.036)')
  disc.addColorStop(1, 'rgba(32,28,25,0.095)')
  ctx.fillStyle = disc
  ctx.beginPath()
  ctx.arc(280, 150, 118.5, 0, TAU)
  ctx.fill()

  ctx.strokeStyle = 'rgba(53,35,39,0.2)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(280, 150, 118.5, 0, TAU)
  ctx.stroke()

  for (const ring of rings) drawRing(ctx, ring, time, project, false)

  for (const dot of landDots) {
    const p = project(dot.x * R, dot.y * R, dot.z * R)
    if (p.x < -10 || p.x > 570 || p.y < -10 || p.y > 310) continue
    const front = p.depth / R
    const light = Math.max(0.62, Math.min(1.08, 0.9 - dot.x * 0.14 - dot.y * 0.1))
    const alpha = front > 0 ? Math.min(0.96, 0.56 + front * 0.38) : 0.02 + (front + 1) * 0.025
    ctx.globalAlpha = alpha * light
    ctx.fillStyle = dot.hot ? '#8e4053' : '#2d2420'
    const size = Math.max(1.15, Math.min(3, Math.round(p.scale * (dot.hot ? 1.6 : 1.3) * (0.86 + dot.tone * 0.45))))
    ctx.fillRect(Math.round(p.x), Math.round(p.y), size, size)
  }

  for (const ring of rings) {
    drawRing(ctx, ring, time, project, true)
    drawPulse(ctx, ring, time, project)
  }
  ctx.globalAlpha = 1
}
