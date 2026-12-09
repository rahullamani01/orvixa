import { useEffect, useId, useRef, useState } from 'react'
import { drawGlobe } from './globe'

// Three sheets sampled in a square-pixel halftone. A local lens pulls the weave
// toward the pointer; away from the lens each sheet retains its own rhythm.
function drawField(ctx: CanvasRenderingContext2D, time: number, lens: {x:number;y:number}) {
  const width = 560, height = 300
  ctx.fillStyle = '#191716'
  ctx.fillRect(0, 0, width, height)
  ctx.fillStyle = '#403735'
  for (let x=16; x<width; x+=24) {
    for (let y=18; y<height; y+=24) ctx.fillRect(x,y,1,1)
  }
  const colors = ['#b39786', '#ddb0b5', '#f4ebda']
  for (let sheet=0; sheet<3; sheet++) {
    ctx.fillStyle = colors[sheet]
    for (let column=0; column<82; column++) {
      const u = column/81
      const envelope = Math.sin(Math.PI*u)
      const phase = u*7 + sheet*2.09 + time*.45
      const ridge = 150 + Math.sin(phase)*60*envelope - (u-.5)*70
      for (let row=-6; row<=6; row++) {
        const x = 20+u*520 + row*1.1*Math.sin(phase)
        const y = ridge + row*(1.4 + 3.7*envelope*Math.cos(phase+.5))
        const dx=lens.x-x, dy=lens.y-y
        const pull=.40*Math.exp(-(dx*dx+dy*dy)/6200)
        const size=1.3 + envelope*(1.1+.55*Math.cos(phase))
        ctx.globalAlpha=.36+.56*(1-Math.abs(row)/8)
        ctx.fillRect(Math.round(x+dx*pull),Math.round(y+dy*pull),size,size)
      }
    }
  }
  ctx.globalAlpha=1
}

export default function Lab({globe,hero=false}: {globe:boolean;hero?:boolean}) {
  const canvas=useRef<HTMLCanvasElement>(null)
  const target=useRef({x:280,y:150})
  const redraw=useRef<()=>void>(()=>{})
  const phase=useRef(0)
  const [paused,setPaused]=useState(false)
  const hint=useId()
  useEffect(()=>{
    const el=canvas.current!
    const ctx=el.getContext('2d')
    if (!ctx) return
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    const lens={...target.current}
    let visible=false, frame=0, last=0
    function paint(now:number) {
      frame=0
      if (!visible || document.hidden) return
      const animated=!paused && !reduced.matches
      const dt=last?Math.min((now-last)/1000,.06):0
      last=now
      const blend=animated?1-Math.exp(-dt*10):1
      lens.x+=(target.current.x-lens.x)*blend
      lens.y+=(target.current.y-lens.y)*blend
      if (animated) phase.current+=dt
      if (globe) drawGlobe(ctx!,phase.current,lens)
      else drawField(ctx!,phase.current,lens)
      if (animated) frame=requestAnimationFrame(paint)
    }
    function sync() {
      cancelAnimationFrame(frame)
      last=0
      paint(performance.now())
    }
    function resize() {
      const ratio=Math.min(devicePixelRatio,2)
      el.width=Math.max(1,Math.round(el.clientWidth*ratio))
      el.height=Math.max(1,Math.round(el.clientHeight*ratio))
      ctx!.setTransform(el.width/560,0,0,el.height/300,0,0)
      sync()
    }
    const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
    const sizing=new ResizeObserver(resize)
    visibility.observe(el); sizing.observe(el)
    redraw.current=()=>{if(!frame) sync()}
    reduced.addEventListener('change',sync)
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      cancelAnimationFrame(frame);visibility.disconnect();sizing.disconnect()
      reduced.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
    }
  },[paused,globe])
  return <figure className={hero?'artifact globe-study':globe?'sphere-stage':'lab-panel'}>
    {!hero && <div className="strip label"><span>ORVIXA Labs / {globe?'002':'001'}</span><span>{globe?'Dotted globe':'Pixel loom'}</span></div>}
    <canvas ref={canvas} className="loom" tabIndex={0} role="img" aria-label={globe?'Rotating dotted globe with orbital routes. Move the pointer or use arrow keys to tilt it.':'Interwoven ribbons of cream and faded pink pixels'} aria-describedby={globe?undefined:hint}
      onPointerMove={e=>{
        const box=e.currentTarget.getBoundingClientRect()
        target.current={x:(e.clientX-box.left)*560/box.width,y:(e.clientY-box.top)*300/box.height}
        redraw.current()
      }}
      onPointerDown={e=>{
        const box=e.currentTarget.getBoundingClientRect()
        target.current={x:(e.clientX-box.left)*560/box.width,y:(e.clientY-box.top)*300/box.height}
        redraw.current()
      }}
      onKeyDown={e=>{
        const steps:Record<string,[number,number]>={ArrowLeft:[-36,0],ArrowRight:[36,0],ArrowUp:[0,-24],ArrowDown:[0,24]}
        const step=steps[e.key]
        if(!step)return
        e.preventDefault()
        target.current.x=Math.max(0,Math.min(560,target.current.x+step[0]))
        target.current.y=Math.max(0,Math.min(300,target.current.y+step[1]))
        redraw.current()
      }}/>
    {!globe && <div className="lab-actions"><figcaption id={hint}>Move, tap or use arrow keys to bend the weave.</figcaption>
      <button className="loom-pause" onClick={()=>setPaused(!paused)}>{paused?'Resume motion':'Pause motion'}</button>
    </div>}
  </figure>
}
