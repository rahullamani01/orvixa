import { useEffect, useRef, useState } from 'react'

// Project an inclined torus. Paint the rear facets first so the near rim occludes them.
function point(u: number, v: number) {
  const radius = 110 + 43 * Math.cos(v)
  const x = radius * Math.cos(u)
  const y = radius * Math.sin(u)
  const z = 43 * Math.sin(v)
  const projectedY = .54 * y - .84 * z
  return {
    xy: `${(210 + .89 * x + .45 * projectedY).toFixed(2)},${(151 - .45 * x + .89 * projectedY).toFixed(2)}`,
    depth: .84 * y + .54 * z,
  }
}

const facets = Array.from({ length: 64 * 16 }, (_, i) => {
  const u = Math.floor(i / 16) * Math.PI / 32
  const v = (i % 16) * Math.PI / 8
  const corners = [point(u,v), point(u + Math.PI/32,v), point(u + Math.PI/32,v + Math.PI/8), point(u,v + Math.PI/8)]
  const light = (1 + Math.cos(u + 2) * Math.cos(v) + Math.sin(v) * .6) / 2.4
  return { points: corners.map(p => p.xy).join(' '), depth: corners.reduce((sum,p) => sum+p.depth,0), light }
}).sort((a,b) => a.depth-b.depth)

export default function Orbit() {
  const ref = useRef<HTMLElement>(null)
  const [moving, setMoving] = useState(false)
  useEffect(() => {
    let visible = false
    const update = () => setMoving(visible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    observer.observe(ref.current!)
    document.addEventListener('visibilitychange', update)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update) }
  }, [])
  return <figure ref={ref} className="artifact" aria-label="Dusty rose wireframe study of a torus">
    <svg viewBox="0 0 420 300" aria-hidden="true">
      <g stroke="var(--muted)" opacity=".45" fill="none" strokeWidth=".65">
        <path d="M16 151H404 M210 14V285" strokeDasharray="2 6"/>
        <path d="M13 39h10m-5-5v10m378 216h10m-5-5v10"/>
        <ellipse cx="210" cy="151" rx="188" ry="90" transform="rotate(-24 210 151)" strokeDasharray="3 6"/>
      </g>
      <g className="torus" style={{animationPlayState:moving?'running':'paused'}}>
        {facets.map(f => <polygon key={f.points} points={f.points}
          fill={`hsl(355 12% ${12 + f.light * 32}%)`}
          stroke={`hsl(355 27% ${29 + f.light * 49}%)`} strokeWidth=".76"/>)}
      </g>
    </svg>
    <figcaption className="label"><b>Fig. 01</b> / Orbital study</figcaption>
  </figure>
}
